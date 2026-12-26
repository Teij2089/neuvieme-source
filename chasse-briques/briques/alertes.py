"""Rédaction des alertes, et tenue du fichier alertes.md."""

from __future__ import annotations

from pathlib import Path

from .affaires import AVERTISSEMENT, Braderie, Evaluation, Marge
from .base import Base
from .outils import (HEURE, date_heure, duree, ecrire_fichier, en_jours, euros, pluriel, pseudo_sur, texte_sur)
from .prix import Reference, Vitesse, nom_probable
from .titres import NEUF, OCCASION

TITRE_FICHIER = "# Alertes LEGO"
ENTETE = TITRE_FICHIER + """

Les plus récentes sont en haut. Les prix et les gains sont des estimations : vérifiez
l'annonce et le vendeur avant d'acheter. Vous pouvez annoter, renommer ou effacer ce
fichier, l'outil en recommence un.

"""
LARGEUR = 42


def _ligne(nom: str, montant: str) -> str:
    return f"{nom:<{LARGEUR}}{montant:>12}"


def ticket(marge: Marge, en_lot: bool = False) -> str:
    """Le calcul de la marge, posé comme un ticket de caisse."""
    return "\n".join([
        "```",
        _ligne("Prix demandé", euros(marge.prix)),
        _ligne("+ Frais Vinted (payés par l'acheteur)", euros(marge.frais_vinted)),
        _ligne("+ Frais de port moyens", euros(marge.port)),
        _ligne("+ Frais de revente estimés", euros(marge.frais_revente)),
        _ligne("= Coût total", euros(marge.cout_total)),
        _ligne("Valeur à la pièce estimée" if en_lot else "Prix de revente conseillé", euros(marge.revente)),
        _ligne("GAIN NET ESTIMÉ", euros(marge.gain, signe=True)) + f"   ({marge.rendement * 100:.0f} % de la mise)",
        "```",
    ])


def _dire_reference(reference: Reference) -> str:
    etat = {NEUF: " de sets neufs", OCCASION: " d'occasion"}.get(reference.famille, ", tous états confondus")
    texte = (f"{euros(reference.prix)}, prix médian de {pluriel(reference.nb, 'annonce')}{etat} "
             f"(fourchette habituelle : {euros(reference.bas)} à {euros(reference.haut)})")
    if reference.nb_ventes:
        texte += f", ajusté par {pluriel(reference.nb_ventes, 'vente réelle', 'ventes réelles')}"
    elif abs(reference.correction - 1) >= 0.005:
        texte += f", corrigé de {(reference.correction - 1) * 100:+.0f} % d'après vos ventes réelles"
    return texte


def dire_vitesse(vitesse: Vitesse | None) -> str:
    if vitesse is None or (vitesse.jours is None and vitesse.au_moins is None):
        parties = vitesse.parties if vitesse else 0
        return f"pas encore assez de recul ({pluriel(parties, 'annonce partie', 'annonces parties')})"
    recul = f"{pluriel(vitesse.parties, 'annonce partie', 'annonces parties')}, {vitesse.en_ligne} encore en ligne"
    if vitesse.jours is not None:
        return f"la moitié des annonces partent en {en_jours(vitesse.jours)} environ ({recul})"
    return f"plus de {en_jours(vitesse.au_moins)} ({recul})"


def _dire_vendeur(vendeur, maintenant: float) -> str:
    if vendeur is None:
        return "non visible"
    morceaux = [f"`{pseudo_sur(vendeur['pseudo'])}`"]
    if vendeur["nb_avis"] is None:
        morceaux.append("avis non visibles")
    else:
        morceaux.append("aucun avis" if vendeur["nb_avis"] == 0 else f"{vendeur['nb_avis']} avis")
    if vendeur["note"] is not None:
        morceaux.append(f"note {vendeur['note']:.1f}/5".replace(".", ","))
    if vendeur["inscrit_le"]:
        morceaux.append(f"inscrit depuis {duree(maintenant - vendeur['inscrit_le'])}")
    if vendeur["pro"]:
        morceaux.append("professionnel")
    return ", ".join(morceaux)


def _dire_mise_en_ligne(annonce, maintenant: float) -> str:
    if annonce["publiee_le"]:
        ecoule = maintenant - annonce["publiee_le"]
        if ecoule < HEURE:
            return "à l'instant" if ecoule < HEURE / 4 else "il y a moins d'une heure"
        return f"il y a {duree(ecoule)} environ"
    return f"date non visible, repérée le {date_heure(annonce['premiere_vue'])}"


def _dire_score(evaluation: Evaluation) -> str:
    morceaux = [f"{nom} {points:.0f}" for nom, points in evaluation.points.items()]
    retrait = sum(s.points for s in evaluation.signaux)
    return ", ".join(morceaux) + (f", risques −{retrait}" if retrait else "")


def _lien(annonce) -> str:
    return f"[{texte_sur(annonce['titre'])}]({annonce['lien']})"


def _nom_set(base: Base, numero: str) -> str:
    return texte_sur(f"LEGO {numero} {nom_probable(base, numero)}", 70)


def rediger_affaire(evaluation: Evaluation, base: Base, maintenant: float, brouillon: str | None = None,
                    baisse_depuis: int | None = None) -> str:
    """Bonne affaire, lot, ou avertissement si un drapeau rouge est levé."""
    annonce, marge = evaluation.annonce, evaluation.marge
    avertissement = evaluation.verdict == AVERTISSEMENT
    if evaluation.en_lot:
        genre, objet = "LOT INTÉRESSANT", "lot de LEGO"
    else:
        genre, objet = "BONNE AFFAIRE", _nom_set(base, evaluation.numeros[0])
    if avertissement:
        genre = "⚠ AVERTISSEMENT, risque d'arnaque"
    lignes = [f"## {date_heure(maintenant)} · {genre} · {objet} à {euros(annonce['prix'])}", ""]
    if avertissement:
        lignes += ["**Drapeau rouge :** " + " ; ".join(s.texte for s in evaluation.drapeaux_rouges) + ".",
                   "N'achetez pas sans avoir vérifié le vendeur, les photos et la description.", ""]
    lignes += [
        f"**Annonce :** {_lien(annonce)}", "",
        f"**Gain net estimé : {euros(marge.gain, signe=True)}{', si l’annonce est honnête' if avertissement else ''}**"
        f" · {evaluation.ecart * 100:.0f} % sous {'la valeur à la pièce' if evaluation.en_lot else 'le prix habituel'}"
        f" · score {evaluation.score}/100", "",
        ticket(marge, evaluation.en_lot), ""]
    if evaluation.en_lot:
        lignes.append("- Valeur à la pièce : " + " ; ".join(
            f"{nom} {euros(valeur) if valeur is not None else '(prix inconnu, compté 0)'}"
            for nom, valeur in evaluation.estimation.detail))
        if not evaluation.estimation.sure:
            lignes.append("- Estimation approximative : le contenu exact du lot n'est pas connu")
    else:
        lignes.append(f"- Prix habituel : {_dire_reference(evaluation.reference)}")
    lignes += [
        f"- Vitesse de revente : {dire_vitesse(evaluation.vitesse) if evaluation.numeros else 'inconnue pour du vrac'}",
        f"- État annoncé : {(annonce['etat'] or 'non précisé').lower()}",
        f"- Vendeur : {_dire_vendeur(evaluation.vendeur, maintenant)}",
        f"- Mise en ligne : {_dire_mise_en_ligne(annonce, maintenant)}"]
    if baisse_depuis:
        lignes.append(f"- Prix baissé : {euros(baisse_depuis)} auparavant")
    autres = [s.texte for s in evaluation.signaux if not s.grave]
    if autres:
        lignes.append("- À vérifier : " + " ; ".join(autres))
    lignes.append(f"- Détail du score : {_dire_score(evaluation)}")
    if brouillon:
        lignes.append(f"- Brouillon de revente : `{brouillon}`")
    if not avertissement:
        lignes.append(f"- Si vous l'achetez : `python3 chasse.py achat {annonce['id']}`")
    return "\n".join(lignes) + "\n"


def rediger_braderie(braderie: Braderie, maintenant: float, periode_heures: float) -> str:
    pseudo = pseudo_sur(braderie.vendeur["pseudo"])
    genre = "⚠ AVERTISSEMENT, vendeur qui brade" if braderie.drapeaux_rouges else "VENDEUR QUI BRADE"
    basses = {id(e) for e in braderie.basses}
    total = sum(e.annonce["prix"] for e in braderie.basses)
    valeur = sum(e.marge.revente for e in braderie.basses)
    periode = f"{periode_heures:g} heures"
    lignes = [f"## {date_heure(maintenant)} · {genre} · {pseudo}", ""]
    if braderie.drapeaux_rouges:
        lignes += ["**Drapeau rouge :** " + " ; ".join(s.texte for s in braderie.drapeaux_rouges) + ".",
                   "Beaucoup d'annonces à bas prix d'un coup, c'est aussi la méthode des arnaqueurs.", ""]
    combien = "toutes" if len(basses) == len(braderie.annonces) else f"dont {len(basses)}"
    lignes += [
        f"{pluriel(len(braderie.annonces), 'annonce')} LEGO en moins de {periode}, {combien} "
        f"nettement sous le prix habituel : {euros(total)} demandés pour {euros(valeur)} de valeur estimée.", "",
        f"- Vendeur : {_dire_vendeur(braderie.vendeur, maintenant)}"]
    if str(braderie.vendeur["id"]).isdigit():
        lignes.append(f"- Son profil : https://www.vinted.fr/member/{braderie.vendeur['id']}")
    lignes += ["- Plusieurs articles du même vendeur partent en un seul colis : un seul port à payer", ""]
    for evaluation in sorted(braderie.annonces, key=lambda e: -e.ecart):
        annonce = evaluation.annonce
        if evaluation.marge is None:
            detail = "prix habituel inconnu"
        else:
            detail = f"habituel {euros(evaluation.marge.revente)}, {-evaluation.ecart * 100:+.0f} %"
        marque = "**bas prix** · " if id(evaluation) in basses else ""
        lignes.append(f"- {marque}{euros(annonce['prix'])} ({detail}) · {_lien(annonce)}")
    return "\n".join(lignes) + "\n"


def rediger_arret(raison: str, maintenant: float, reprise: str) -> str:
    return (f"## {date_heure(maintenant)} · SURVEILLANCE ARRÊTÉE\n\n"
            f"{raison[:1].upper()}{raison[1:]}. L'outil n'insiste pas. {reprise}\n")


def ajouter(chemin: Path, blocs: list[str]) -> None:
    """Ajoute des alertes en haut du fichier, sans toucher à ce qui s'y trouve déjà."""
    if not blocs:
        return
    ancien = chemin.read_text(encoding="utf-8", errors="replace") if chemin.exists() else ""
    if ancien.startswith(ENTETE):
        ancien = ancien[len(ENTETE):]
    elif ancien.startswith(TITRE_FICHIER):              # en-tête modifié à la main : on le garde
        debut = ancien.find("\n## ")
        debut = len(ancien) if debut < 0 else debut + 1
        entete, ancien = ancien[:debut], ancien[debut:]
        ecrire_fichier(chemin, entete + "\n---\n\n".join([*blocs, ancien] if ancien.strip() else blocs))
        return
    ecrire_fichier(chemin, ENTETE + "\n---\n\n".join([*blocs, ancien] if ancien.strip() else blocs))
