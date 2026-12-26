"""La revente préparée : un brouillon d'annonce pour chaque bonne affaire.

Le brouillon n'invente rien. Ce que le vendeur a annoncé est repris comme « à
vérifier », et ce qu'on ignore reste entre crochets, à compléter une fois le
colis ouvert. Il ne recopie ni le texte ni les photos du vendeur.
"""

from __future__ import annotations

from pathlib import Path

from .affaires import Evaluation
from .base import Base
from .outils import arrondi, ecrire_fichier, euros, normaliser, pluriel
from .prix import Reference, nom_probable
from .titres import NEUF, mentions

ETATS_REVENTE = {
    "neuf avec etiquette": "neuf",
    "neuf sans etiquette": "neuf",
    "tres bon etat": "très bon état",
    "bon etat": "bon état",
    "satisfaisant": "état satisfaisant",
}


THEMES = ("star wars", "harry potter", "speed champions", "jurassic world", "indiana jones", "super mario",
          "creator", "technic", "icons", "ideas", "architecture", "ninjago", "marvel", "batman", "disney",
          "minecraft", "friends", "city", "classic", "duplo", "bionicle", "chima", "castle", "pirates", "art")


def prix_affiche(conseille: int, marge_negociation: float) -> int:
    """Prix de mise en ligne : un peu au-dessus de l'objectif, arrondi à l'euro."""
    return arrondi(conseille * (1 + marge_negociation / 100) / 100) * 100


def prix_plancher(mise: int, frais) -> int:
    """En dessous de ce prix de vente, l'opération fait perdre de l'argent."""
    return arrondi((mise + frais.revente_fixe) / (1 - frais.revente_pourcent / 100))


def _dire_base(reference: Reference) -> str:
    """D'où vient le prix conseillé."""
    return (f"prix médian de {pluriel(reference.nb, 'annonce')}"
            + (", tous états confondus" if reference.famille is None else "")
            + (" et de vos ventes" if reference.nb_ventes else ""))


def _hashtags(numero: str | None, nom: str, neuf: bool) -> list[str]:
    propre = f" {normaliser(nom)} "
    theme = next((t for t in THEMES if f" {t} " in propre), None)
    propres = (["#lego"] + ([f"#lego{numero}"] if numero else [])
               + (["#lego" + theme.replace(" ", "")] if theme else []))
    langues = (
        ("🇫🇷 FR", 10, ["#legofrance", "#legoneuf" if neuf else "#legooccasion", "#briques", "#jouet", "#construction",
                        "#collectionlego", "#cadeau", "#vintedfrance", "#fanlego", "#setlego"]),
        ("🇬🇧 EN", 10, ["#legoset", "#sealedlego" if neuf else "#usedlego", "#bricks", "#toys", "#afol",
                        "#legocollector", "#legofan", "#vintedfinds", "#gift", "#buildingtoys"]),
        ("🇪🇸 ES", 10, ["#juguetes", "#construccion", "#legoespana", "#coleccionlego", "#bloques", "#regalo",
                        "#vintedespana", "#ofertavinted", "#fanlego", "#setlego"]),
        ("🇮🇹 IT", 5, ["#mattoncini", "#collezionelego", "#giocattoli", "#costruzioni"]),
        ("🇩🇪 DE", 5, ["#klemmbausteine", "#legosammler", "#spielzeug", "#bausteine"]),
    )
    return [f"{langue} : " + " ".join((propres + suite)[:nombre]) for langue, nombre, suite in langues]


def _brouillon_set(numero: str, nom: str, etat: str | None, texte_vendeur: str, conseille: int,
                   plancher: int | None, base_prix: str, frais) -> str:
    dit = mentions(texte_vendeur)
    etat_revente = ETATS_REVENTE.get(normaliser(etat), "[état à préciser]")
    neuf = etat_revente == "neuf"
    if neuf and dit["scelle"]:
        etat_revente = "neuf, boîte scellée"

    def presence(cle: str, oui: str, non: str) -> str:
        if dit[cle] is None:
            return "[à compléter]"
        return f"{oui if dit[cle] else non} [annoncé par le vendeur, à vérifier]"

    a_confirmer = "" if etat_revente.startswith("[") else " [à confirmer colis ouvert]"
    phrases = [f"Set LEGO {numero}{' ' + nom if nom else ''}, {etat_revente}{a_confirmer}."]
    if neuf:
        phrases.append(f"Boîte : {presence('boite', 'présente', 'absente')}. Sachets : [fermés ? à vérifier].")
    else:
        phrases.append(f"Contenu : {presence('complet', 'complet', 'incomplet')}. "
                       f"Boîte : {presence('boite', 'présente', 'absente')}. "
                       f"Notice : {presence('notice', 'présente', 'absente')}. Figurines : [toutes présentes ?].")
        phrases.append("Défauts : [aucun / pièces jaunies, manquantes ou abîmées, à montrer en photo].")
    phrases.append("Envoi soigné et rapide, bien protégé dans un carton. D'autres photos sur demande.")
    lignes = [
        f"## Titre\n\nLEGO {numero}{' ' + nom if nom else ''} / {etat_revente}",
        "## Description\n\n" + "\n".join(phrases),
        "## Hashtags\n\n" + "\n".join(_hashtags(numero, nom, neuf)),
        "## Prix conseillé\n\n"
        f"- Objectif : **{euros(conseille)}** ({base_prix})\n"
        f"- À afficher : {euros(prix_affiche(conseille, frais.marge_negociation))}, "
        f"pour garder {frais.marge_negociation:g} % de négociation"
        + (f"\n- Plancher : {euros(plancher)} ; en dessous, vous perdez de l'argent" if plancher else ""),
    ]
    return "\n\n".join(lignes)


def _brouillon_vrac(evaluation: Evaluation, frais) -> str:
    annonce, valeur = evaluation.annonce, evaluation.marge.revente
    contenu = ", ".join(nom for nom, prix in evaluation.estimation.detail if prix is not None)
    return "\n\n".join([
        f"## Titre\n\nLot LEGO {contenu} / [état à préciser]",
        "## Description\n\n"
        f"Lot de LEGO : {contenu} [à recompter et à repeser].\n"
        "Pièces d'origine LEGO, triées et nettoyées [à faire]. Contenu : [thèmes, figurines, pièces rares].\n"
        "Défauts : [pièces jaunies ou abîmées, à montrer en photo].\n"
        "Envoi soigné et rapide. D'autres photos sur demande.",
        "## Hashtags\n\n" + "\n".join(_hashtags(None, "vrac lego", annonce["famille"] == NEUF)),
        "## Prix conseillé\n\n"
        f"- Objectif : **{euros(valeur)}** (estimation au poids ou au nombre : à affiner une fois le lot trié)\n"
        f"- À afficher : {euros(prix_affiche(valeur, frais.marge_negociation))}\n"
        f"- Plancher : {euros(prix_plancher(evaluation.marge.mise, frais))} ; en dessous, vous perdez de l'argent",
    ])


def rediger(evaluation: Evaluation, base: Base, frais) -> str:
    """Le brouillon complet, prêt à relire et à copier dans Vinted."""
    annonce = evaluation.annonce
    texte_vendeur = f"{annonce['titre']} {annonce['description'] or ''}"
    if evaluation.reference:
        numero = evaluation.numeros[0]
        reference = evaluation.reference
        corps = [_brouillon_set(
            numero, nom_probable(base, numero), annonce["etat"], texte_vendeur, reference.prix,
            prix_plancher(evaluation.marge.mise, frais), _dire_base(reference), frais)]
        objet = f"LEGO {numero}"
    elif any(nom.startswith("set ") and valeur for nom, valeur in evaluation.estimation.detail):
        # Un lot de sets se revend set par set. Le titre du lot ne dit rien de sûr de chacun.
        corps = []
        for nom, valeur in evaluation.estimation.detail:
            if valeur is not None:
                numero = nom.split()[-1]
                corps.append(f"# Set {numero}\n\n" + _brouillon_set(
                    numero, nom_probable(base, numero), annonce["etat"], "", valeur, None,
                    "prix médian des annonces", frais))
        objet = "un lot de sets"
    else:
        corps = [_brouillon_vrac(evaluation, frais)]
        objet = "un lot en vrac"
    entete = (f"# Brouillon de revente : {objet}\n\n"
              f"Annonce d'origine : {annonce['lien']}\n\n"
              "À relire et à compléter une fois le colis reçu : tout ce qui est entre crochets.\n"
              "Prenez vos propres photos ; ne reprenez pas celles du vendeur.")
    return "\n\n".join([entete, *corps]) + "\n"


def rediger_set(numero: str, neuf: bool, reference: Reference, mise: int | None, base: Base, frais) -> str:
    """Brouillon pour un set que vous avez déjà, sans annonce d'origine."""
    corps = _brouillon_set(
        numero, nom_probable(base, numero), "neuf sans etiquette" if neuf else None, "", reference.prix,
        prix_plancher(mise, frais) if mise is not None else None, _dire_base(reference), frais)
    return (f"# Brouillon de revente : LEGO {numero}\n\n"
            f"À relire et à compléter : tout ce qui est entre crochets.\n\n{corps}\n")


def enregistrer(evaluation: Evaluation, base: Base, frais, dossier: Path) -> Path:
    numeros = "-".join(evaluation.numeros[:3]) or "vrac"
    chemin = dossier / "brouillons" / f"{numeros}_{evaluation.annonce['id']}.md"
    ecrire_fichier(chemin, rediger(evaluation, base, frais))
    return chemin
