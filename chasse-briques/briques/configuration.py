"""Lecture de configuration.ini : réglages et zones de chasse.

Le fichier est écrit à la main. Une faute de frappe ne doit donc ni planter le
programme, ni passer inaperçue : elle est signalée, avec le nom probable du
réglage voulu.
"""

from __future__ import annotations

import configparser
import difflib
import re
import urllib.parse
from dataclasses import dataclass, field
from pathlib import Path
from types import SimpleNamespace

from .outils import centimes, normaliser

RACINE = "https://www.vinted.fr"
JEUX_DE_CONSTRUCTION = 1767     # catégorie Vinted où se trouvent les LEGO


class ErreurConfiguration(Exception):
    """Le fichier est absent ou inutilisable ; le message dit quoi faire."""


# Réglage -> (genre, valeur d'office, minimum, maximum).
# Les bornes de [rythme] sont un plancher de lenteur : le fichier peut demander
# d'aller plus doucement, jamais plus vite.
REGLAGES = {
    "rythme": {
        "pause_min": ("nombre", 30, 15, 3600),
        "pause_max": ("nombre", 90, 15, 7200),
        "pages_max_par_tournee": ("entier", 10, 1, 20),
        "pages_max_par_jour": ("entier", 150, 1, 300),
        "entre_tournees_min": ("nombre", 45, 20, 1440),
        "entre_tournees_max": ("nombre", 90, 20, 2880),
        "pause_apres_blocage_heures": ("nombre", 24, 12, 720),
        "revoir_themes_heures": ("nombre", 3, 0.5, 720),
        "revoir_sets_heures": ("nombre", 24, 1, 720),
        "lire_fiches": ("ouinon", True, None, None),
        "categorie": ("entier", JEUX_DE_CONSTRUCTION, 0, 10**9),
    },
    "reperage": {
        "seuil_affaire": ("pourcent", 30, 5, 95),
        "seuil_alerte": ("nombre", 50, 0, 100),
        "gain_net_minimum": ("euros", 0, 0, 10**7),
        "annonces_min": ("entier", 5, 2, 100),
        "fenetre_prix_jours": ("entier", 90, 7, 730),
        "nouveaute_jours": ("nombre", 7, 1, 90),
        "poids_vente_reelle": ("entier", 5, 1, 50),
        "vendeurs_ignores": ("liste", [], None, None),
    },
    "score": {
        "poids_ecart": ("nombre", 50, 0, 100),
        "poids_vitesse": ("nombre", 25, 0, 100),
        "poids_etat": ("nombre", 25, 0, 100),
    },
    "frais": {
        "frais_vinted_fixe": ("euros", 70, 0, 10**5),
        "frais_vinted_pourcent": ("pourcent", 5, 0, 50),
        "port_moyen": ("euros", 450, 0, 10**5),
        "port_moyen_lot": ("euros", 800, 0, 10**5),
        "revente_fixe": ("euros", 100, 0, 10**5),
        "revente_pourcent": ("pourcent", 0, 0, 90),
        "marge_negociation": ("pourcent", 10, 0, 50),
    },
    "arnaque": {
        "vendeur_recent_jours": ("nombre", 30, 1, 365),
        "sans_avis_suffit": ("ouinon", True, None, None),
        "prix_suspect": ("pourcent", 65, 30, 99),
    },
    "lots": {
        "seuil_lot": ("pourcent", 30, 5, 95),
        "prix_figurine": ("euros", 200, 0, 10**5),
        "prix_kilo": ("euros", 1200, 0, 10**5),
        "prix_100_pieces": ("euros", 300, 0, 10**5),
    },
    "vendeur_qui_brade": {
        "annonces_min": ("entier", 4, 2, 50),
        "periode_heures": ("nombre", 48, 1, 336),
        "ecart": ("pourcent", 20, 5, 90),
    },
    "fichiers": {
        "dossier": ("texte", "donnees", None, None),
        "conservation_jours": ("entier", 365, 90, 3650),
    },
}

CLES_ZONE = {"active", "mots_cles", "themes", "sets", "adresses", "prix_min", "prix_max", "revoir_heures"}


@dataclass(frozen=True)
class Recherche:
    """Une page de résultats Vinted à consulter de temps en temps."""
    adresse: str
    texte: str
    zone: str
    genre: str                    # 'set', 'texte' ou 'reference'
    revoir: float                 # délai souhaité entre deux passages, en secondes
    numero: str | None = None


@dataclass
class Configuration:
    rythme: SimpleNamespace
    reperage: SimpleNamespace
    score: SimpleNamespace
    frais: SimpleNamespace
    arnaque: SimpleNamespace
    lots: SimpleNamespace
    vendeur_qui_brade: SimpleNamespace
    fichiers: SimpleNamespace
    recherches: list[Recherche] = field(default_factory=list)
    zones: list[str] = field(default_factory=list)
    remarques: list[str] = field(default_factory=list)
    dossier: Path = Path("donnees")

    @property
    def sets_suivis(self) -> frozenset[str]:
        return frozenset(r.numero for r in self.recherches if r.numero)


# --- Lecture des valeurs -----------------------------------------------------

def _lire_nombre(texte: str) -> float:
    propre = texte.replace("−", "-").replace(",", ".")
    propre = re.sub(r"[%€\s]", "", propre)
    return float(propre)


def _lire_liste(texte: str) -> list[str]:
    return [m.strip() for m in re.split(r"[,\n]", texte) if m.strip()]


def _lire_oui_non(texte: str) -> bool:
    mot = normaliser(texte)
    if mot in {"oui", "o", "vrai", "1", "yes", "true", "on"}:
        return True
    if mot in {"non", "n", "faux", "0", "no", "false", "off"}:
        return False
    raise ValueError


def _lire_valeur(genre: str, texte: str):
    if genre == "ouinon":
        return _lire_oui_non(texte)
    if genre == "liste":
        return _lire_liste(texte)
    if genre == "texte":
        return texte.strip()
    if genre == "euros":
        if texte.strip().startswith(("-", "−")):
            raise ValueError
        lu = centimes(texte)
        if lu is None:
            raise ValueError
        return lu
    nombre = _lire_nombre(texte)
    if genre == "pourcent":
        return abs(nombre)              # « -30 % » et « 30 » veulent dire la même chose
    if genre == "entier":
        if nombre != int(nombre):
            raise ValueError
        return int(nombre)
    return nombre


ATTENDU = {
    "nombre": "un nombre", "entier": "un nombre entier", "pourcent": "un pourcentage, par exemple 30",
    "euros": "un montant en euros, par exemple 4,50", "ouinon": "oui ou non",
    "liste": "une liste séparée par des virgules", "texte": "un texte",
}


def _proche(mot: str, possibles) -> str:
    trouve = difflib.get_close_matches(mot, list(possibles), n=1, cutoff=0.6)
    return f" Vouliez-vous écrire « {trouve[0]} » ?" if trouve else ""


# --- Adresses de recherche ----------------------------------------------------

def adresse_recherche(texte: str, categorie: int = JEUX_DE_CONSTRUCTION,
                      prix_min: int | None = None, prix_max: int | None = None) -> str:
    """Adresse publique de la recherche, les annonces les plus récentes d'abord."""
    parametres = [("search_text", texte)]
    if categorie:
        parametres.append(("catalog[]", str(categorie)))
    if prix_min is not None:
        parametres.append(("price_from", f"{prix_min / 100:g}"))
    if prix_max is not None:
        parametres.append(("price_to", f"{prix_max / 100:g}"))
    if prix_min is not None or prix_max is not None:
        parametres.append(("currency", "EUR"))
    parametres.append(("order", "newest_first"))
    return f"{RACINE}/catalog?{urllib.parse.urlencode(parametres)}"


def adresse_collee(texte: str) -> str | None:
    """Nettoie une adresse copiée du navigateur ; None si ce n'est pas une recherche Vinted."""
    try:
        morceaux = urllib.parse.urlsplit(texte.strip())
    except ValueError:
        return None
    if morceaux.scheme != "https" or morceaux.hostname not in {"www.vinted.fr", "vinted.fr"} or morceaux.port:
        return None
    if not re.fullmatch(r"/catalog(?:/[\w-]+)?/?", morceaux.path):
        return None
    ignores = {"page", "time", "order", "search_id", "referrer"}
    parametres = [(c, v) for c, v in urllib.parse.parse_qsl(morceaux.query) if c not in ignores]
    parametres.append(("order", "newest_first"))
    return f"{RACINE}{morceaux.path.rstrip('/')}?{urllib.parse.urlencode(parametres)}"


# --- Lecture du fichier --------------------------------------------------------

def lire(chemin: Path) -> Configuration:
    if not chemin.exists():
        exemple = chemin.parent / "configuration.exemple.ini"
        conseil = (f"\nPour la créer :  cp {exemple} {chemin}" if exemple.exists() else "")
        raise ErreurConfiguration(f"Je ne trouve pas la configuration : {chemin}{conseil}")
    fichier = configparser.ConfigParser(interpolation=None, inline_comment_prefixes=("#", ";"),
                                        empty_lines_in_values=False)
    # « Mots-clés », « mots clés » et « mots_cles » désignent le même réglage.
    fichier.optionxform = lambda nom: re.sub(r"[\s-]+", "_", normaliser(nom))
    try:
        fichier.read_string(chemin.read_text(encoding="utf-8-sig"), source=chemin.name)
    except UnicodeDecodeError:
        raise ErreurConfiguration(f"{chemin.name} n'est pas enregistré en UTF-8 : "
                                  "enregistrez-le de nouveau avec cet encodage.") from None
    except configparser.DuplicateSectionError as e:
        raise ErreurConfiguration(f"{chemin.name}, ligne {e.lineno} : "
                                  f"la partie [{e.section}] est écrite deux fois.") from None
    except configparser.DuplicateOptionError as e:
        raise ErreurConfiguration(f"{chemin.name}, ligne {e.lineno} : « {e.option} » "
                                  f"est écrit deux fois dans [{e.section}].") from None
    except configparser.MissingSectionHeaderError as e:
        raise ErreurConfiguration(f"{chemin.name}, ligne {e.lineno} : il manque un titre de partie, "
                                  "comme [rythme], avant cette ligne.") from None
    except configparser.ParsingError as e:
        lignes = ", ".join(str(numero) for numero, _ in e.errors)
        raise ErreurConfiguration(f"{chemin.name}, ligne {lignes} : je ne comprends pas cette ligne. "
                                  "Un réglage s'écrit « nom = valeur ».") from None

    remarques: list[str] = []
    parties = {nom: SimpleNamespace(**{c: _copie(v[1]) for c, v in reglages.items()})
               for nom, reglages in REGLAGES.items()}
    zones: list[tuple[str, configparser.SectionProxy]] = []
    for section in fichier.sections():
        nom = normaliser(section).replace(" ", "_")
        if nom.startswith("zone"):
            zones.append((re.sub(r"(?i)^zone\s*:?\s*", "", section).strip() or section, fichier[section]))
        elif nom in REGLAGES:
            _lire_partie(nom, fichier[section], parties[nom], remarques)
        else:
            remarques.append(f"Partie [{section}] inconnue, ignorée." + _proche(nom, REGLAGES))

    _accorder(parties, remarques)
    configuration = Configuration(**parties, remarques=remarques)
    dossier = Path(parties["fichiers"].dossier or "donnees").expanduser()
    configuration.dossier = dossier if dossier.is_absolute() else chemin.parent / dossier
    for nom, section in zones:
        _lire_zone(nom, section, configuration)
    if not configuration.recherches:
        raise ErreurConfiguration(f"{chemin.name} : aucune zone de chasse active. "
                                  "Ajoutez une partie [zone …] avec des sets, des thèmes ou des mots-clés.")
    return configuration


def _copie(valeur):
    return list(valeur) if isinstance(valeur, list) else valeur


def _lire_partie(nom: str, section, valeurs: SimpleNamespace, remarques: list[str]) -> None:
    for cle, texte in section.items():
        if cle not in REGLAGES[nom]:
            remarques.append(f"[{nom}] « {cle} » : réglage inconnu, ignoré." + _proche(cle, REGLAGES[nom]))
            continue
        genre, office, mini, maxi = REGLAGES[nom][cle]
        if not texte.strip() and genre != "liste":
            continue
        try:
            valeur = _lire_valeur(genre, texte)
        except (ValueError, OverflowError):
            remarques.append(f"[{nom}] {cle} = {texte} : il faut {ATTENDU[genre]}. "
                             "La valeur d'office est utilisée.")
            continue
        if mini is not None and not mini <= valeur <= maxi:
            borne = min(max(valeur, mini), maxi)
            pourquoi = " (l'outil reste volontairement lent)" if nom == "rythme" else ""
            remarques.append(f"[{nom}] {cle} = {texte} : hors limites, {_montrer(genre, borne)} utilisé{pourquoi}.")
            valeur = borne
        setattr(valeurs, cle, valeur)


def _montrer(genre: str, valeur) -> str:
    return f"{valeur / 100:g} €" if genre == "euros" else f"{valeur:g}"


def _accorder(parties: dict[str, SimpleNamespace], remarques: list[str]) -> None:
    rythme, score = parties["rythme"], parties["score"]
    for petit, grand in (("pause_min", "pause_max"), ("entre_tournees_min", "entre_tournees_max")):
        if getattr(rythme, petit) > getattr(rythme, grand):
            remarques.append(f"[rythme] {petit} est plus grand que {grand} : je les échange.")
            a, b = getattr(rythme, petit), getattr(rythme, grand)
            setattr(rythme, petit, b)
            setattr(rythme, grand, a)
    if score.poids_ecart + score.poids_vitesse + score.poids_etat <= 0:
        remarques.append("[score] les trois poids sont à zéro : valeurs d'office utilisées.")
        score.poids_ecart, score.poids_vitesse, score.poids_etat = 50, 25, 25


def _lire_zone(nom: str, section, configuration: Configuration) -> None:
    remarques = configuration.remarques
    for cle in section:
        if cle not in CLES_ZONE:
            remarques.append(f"[zone {nom}] « {cle} » : réglage inconnu, ignoré." + _proche(cle, CLES_ZONE))
    try:
        if not _lire_oui_non(section.get("active", "oui") or "oui"):
            return
    except ValueError:
        remarques.append(f"[zone {nom}] active : il faut oui ou non. La zone reste active.")

    def montant(cle: str) -> int | None:
        texte = section.get(cle, "").strip()
        lu = centimes(texte) if texte else None
        if texte and lu is None:
            remarques.append(f"[zone {nom}] {cle} = {texte} : montant illisible, ignoré.")
        return lu

    rythme = configuration.rythme
    prix_min, prix_max = montant("prix_min"), montant("prix_max")
    revoir = None
    if section.get("revoir_heures", "").strip():
        try:
            revoir = max(0.5, _lire_nombre(section["revoir_heures"])) * 3600
        except ValueError:
            remarques.append(f"[zone {nom}] revoir_heures : il faut un nombre d'heures.")
    deja = {r.adresse for r in configuration.recherches}
    avant = len(configuration.recherches)

    def ajouter(adresse: str, texte: str, genre: str, numero: str | None = None) -> None:
        if adresse in deja:
            return
        deja.add(adresse)
        delai = rythme.revoir_sets_heures if genre == "set" else rythme.revoir_themes_heures
        configuration.recherches.append(
            Recherche(adresse, texte, nom, genre, revoir or delai * 3600, numero))

    for mot in _lire_liste(section.get("mots_cles", "")):
        texte = mot if "lego" in normaliser(mot) else f"lego {mot}"
        ajouter(adresse_recherche(texte, rythme.categorie, prix_min, prix_max), texte, "texte")
    for theme in _lire_liste(section.get("themes", "")):
        texte = theme if "lego" in normaliser(theme) else f"lego {theme}"
        ajouter(adresse_recherche(texte, rythme.categorie, prix_min, prix_max), texte, "texte")
    for ecrit in _lire_liste(section.get("sets", "")):
        trouve = re.match(r"\D{0,6}(\d{3,7})(?:-\d{1,2})?(?!\d)", ecrit)
        if not trouve:
            remarques.append(f"[zone {nom}] sets : « {ecrit} » n'est pas un numéro de set, ignoré.")
            continue
        numero = trouve.group(1)
        texte = f"lego {numero}"
        ajouter(adresse_recherche(texte, rythme.categorie, prix_min, prix_max), texte, "set", numero)
    for collee in section.get("adresses", "").split():
        adresse = adresse_collee(collee)
        if adresse is None:
            remarques.append(f"[zone {nom}] adresses : « {collee} » n'est pas une recherche "
                             f"{RACINE}/catalog…, ignorée.")
            continue
        parametres = dict(urllib.parse.parse_qsl(urllib.parse.urlsplit(adresse).query))
        ajouter(adresse, parametres.get("search_text") or "adresse collée", "texte")
    if len(configuration.recherches) > avant:
        configuration.zones.append(nom)
    else:
        remarques.append(f"[zone {nom}] aucune recherche à faire : zone vide ou déjà couverte par une autre.")


def recherche_reference(numero: str, categorie: int = JEUX_DE_CONSTRUCTION) -> Recherche:
    """Recherche ponctuelle, pour connaître le prix d'un set croisé dans un thème."""
    texte = f"lego {numero}"
    return Recherche(adresse_recherche(texte, categorie), texte, "prix de référence", "reference",
                     7 * 24 * 3600, numero)
