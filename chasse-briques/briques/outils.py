"""Petites fonctions communes : argent, dates, textes, fichiers.

Partout dans le programme, l'argent est compté en centimes (nombres entiers)
et le temps en secondes depuis 1970, pour que les calculs tombent juste.
"""

from __future__ import annotations

import os
import re
import tempfile
import unicodedata
from datetime import date, datetime, timedelta
from pathlib import Path

HEURE = 3600
JOUR = 24 * HEURE


# --- Argent -----------------------------------------------------------------

def centimes(valeur) -> int | None:
    """Lit un prix écrit par un humain (« 1 234,50 € », « 12.5 ») en centimes."""
    if valeur is None or isinstance(valeur, bool):
        return None
    if isinstance(valeur, (int, float)):
        if valeur != valeur or abs(valeur) > 1e7:
            return None
        return arrondi(valeur * 100)
    trouve = re.search(r"\d[\d\s.,]*", str(valeur))
    if not trouve:
        return None
    nombre = re.sub(r"\s", "", trouve.group()).rstrip(".,")
    entier, decimales = nombre, ""
    coupe = max(nombre.rfind(","), nombre.rfind("."))
    # Un ou deux chiffres après le dernier séparateur : ce sont les centimes.
    # Trois chiffres : c'était un séparateur de milliers.
    if coupe >= 0 and len(nombre) - coupe - 1 in (1, 2):
        entier, decimales = nombre[:coupe], nombre[coupe + 1:]
    entier = re.sub(r"[.,]", "", entier)
    if len(entier) > 7:
        return None
    return int(entier or 0) * 100 + int((decimales + "00")[:2])


def arrondi(valeur: float) -> int:
    """Arrondi habituel : 0,5 monte (Python arrondit au pair le plus proche)."""
    return int(valeur + 0.5) if valeur >= 0 else -int(-valeur + 0.5)


def euros(montant: float, signe: bool = False) -> str:
    """12345 -> « 123,45 € » ; avec signe : « +123,45 € »."""
    montant = arrondi(montant)
    entier, reste = divmod(abs(montant), 100)
    texte = f"{entier:,}".replace(",", " ") + f",{reste:02d} €"
    if montant < 0:
        return "-" + texte
    return "+" + texte if signe else texte


# --- Dates ------------------------------------------------------------------

def date_heure(instant: float) -> str:
    return datetime.fromtimestamp(instant).strftime("%d/%m/%Y à %H:%M")


def jour(instant: float) -> str:
    return datetime.fromtimestamp(instant).strftime("%d/%m/%Y")


def duree(secondes: float) -> str:
    """Durée en mots simples : « 3 heures », « 12 jours »."""
    if secondes < HEURE:
        return "moins d'une heure"
    if secondes < 2 * JOUR:
        heures = int(secondes // HEURE)
        return f"{heures} heure{'s' if heures > 1 else ''}"
    jours = arrondi(secondes / JOUR)
    if jours < 60:
        return f"{jours} jours"
    if jours < 730:
        return f"{arrondi(jours / 30.4)} mois"
    return f"{jours // 365} ans"


def en_jours(jours: float) -> str:
    """Durée exprimée en jours, pour les vitesses de revente."""
    if jours < 1:
        return "moins d'un jour"
    entier = arrondi(jours)
    return f"{entier} jour{'s' if entier > 1 else ''}"


def lire_date(texte: str) -> int:
    """« 26/12/2026 » (ou 2026-12-26) -> instant, à midi ce jour-là."""
    for modele in ("%d/%m/%Y", "%Y-%m-%d", "%d/%m/%y"):
        try:
            lu = datetime.strptime(texte.strip(), modele)
        except ValueError:
            continue
        return int(lu.replace(hour=12).timestamp())
    raise ValueError(f"date illisible : « {texte} » (écrivez-la comme 26/12/2026)")


def semaine_de(instant: float) -> str:
    """Semaine du calendrier : « 2026-S52 »."""
    annee, numero, _ = datetime.fromtimestamp(instant).isocalendar()
    return f"{annee}-S{numero:02d}"


def bornes_semaine(semaine: str) -> tuple[int, int]:
    """« 2026-S52 » -> (lundi 0 h, lundi suivant 0 h)."""
    trouve = re.fullmatch(r"(\d{4})-?S(\d{1,2})", semaine.strip(), re.IGNORECASE)
    if not trouve:
        raise ValueError(f"semaine illisible : « {semaine} » (écrivez-la comme 2026-S52)")
    try:
        lundi = date.fromisocalendar(int(trouve.group(1)), int(trouve.group(2)), 1)
    except ValueError:
        raise ValueError(f"cette semaine n'existe pas : « {semaine} »") from None
    suivant = lundi + timedelta(days=7)
    minuit = datetime.min.time()
    return (int(datetime.combine(lundi, minuit).timestamp()),
            int(datetime.combine(suivant, minuit).timestamp()))


# --- Textes -----------------------------------------------------------------

def normaliser(texte: str | None) -> str:
    """Minuscules, sans accents ni sigles, espaces simples : pour comparer."""
    texte = re.sub(r"[®™©℠]", " ", texte or "")
    texte = unicodedata.normalize("NFKD", texte)
    texte = "".join(c for c in texte if not unicodedata.combining(c)).lower()
    texte = texte.replace("’", "'").replace("œ", "oe").replace("æ", "ae")
    return re.sub(r"\s+", " ", texte).strip()


def texte_sur(texte: str | None, longueur: int = 120) -> str:
    """Rend un texte venu de Vinted inoffensif dans un fichier Markdown.

    Un titre est écrit par un inconnu : il ne doit pouvoir ni casser la mise en
    page, ni glisser un lien dans le fichier d'alertes.
    """
    texte = "".join(c if c.isprintable() else " " for c in texte or "")
    texte = re.sub(r"(?i)\b(?:https?|ftp)\s*:\s*/*\S+|\bwww\.\S+", "(lien retiré)", texte)
    texte = texte.translate(str.maketrans({
        "[": "(", "]": ")", "<": "‹", ">": "›", "`": "'", "|": "/", "*": "·",
        "\\": "/", "_": " ", "#": "n°", "~": "-",
    }))
    texte = re.sub(r"\s+", " ", texte).strip()
    return texte if len(texte) <= longueur else texte[:longueur - 1].rstrip() + "…"


def pseudo_sur(pseudo: str | None) -> str:
    """Pseudo d'un vendeur : on ne garde que ce qu'un pseudo Vinted contient."""
    return re.sub(r"[^\w.\-]", "", pseudo or "")[:40] or "inconnu"


def pluriel(nombre: int, mot: str, au_pluriel: str | None = None) -> str:
    return f"{nombre} {mot if abs(nombre) < 2 else (au_pluriel or mot + 's')}"


# --- Fichiers ---------------------------------------------------------------

def ecrire_fichier(chemin: Path, texte: str) -> None:
    """Écrit d'un bloc : une coupure de courant ne laisse jamais un demi-fichier."""
    chemin.parent.mkdir(parents=True, exist_ok=True)
    descripteur, provisoire = tempfile.mkstemp(dir=chemin.parent, prefix=".", suffix=".tmp")
    try:
        with os.fdopen(descripteur, "w", encoding="utf-8") as sortie:
            sortie.write(texte)
        droits = chemin.stat().st_mode & 0o777 if chemin.exists() else 0o644
        os.chmod(provisoire, droits)
        os.replace(provisoire, chemin)
    except BaseException:
        Path(provisoire).unlink(missing_ok=True)
        raise
