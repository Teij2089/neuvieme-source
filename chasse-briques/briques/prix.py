"""La photo des prix : prix médian, fourchette habituelle, vitesse de revente."""

from __future__ import annotations

import re
import statistics
from collections import Counter
from dataclasses import dataclass
from itertools import groupby

from .base import DISPARUE, EN_LIGNE, VENDUE, Base
from .outils import JOUR, arrondi, normaliser
from .titres import NEUF, OCCASION, SET

DISPERSION_MAX = 3.0         # au-delà, le numéro mélange des choses différentes
DEPARTS_MIN = 3              # annonces parties nécessaires pour parler de vitesse
VENTES_MIN_CORRECTION = 5    # ventes réelles nécessaires pour corriger tous les prix
AN = 365 * JOUR


@dataclass(frozen=True)
class Reference:
    """Prix de référence d'un set, dans un état donné."""
    prix: int                # après ajustement par vos ventes réelles
    mediane: int             # médiane brute des annonces
    bas: int                 # fourchette habituelle : la moitié centrale des annonces
    haut: int
    nb: int                  # annonces comparées
    famille: str | None      # 'neuf', 'occasion', ou None si tous les états sont mêlés
    nb_ventes: int = 0       # vos ventes réelles prises en compte
    correction: float = 1.0  # correction générale apprise de vos ventes


@dataclass(frozen=True)
class Vitesse:
    jours: float | None      # la moitié des annonces partent en moins de tant de jours
    au_moins: float | None   # quand on sait seulement que c'est plus long que cela
    parties: int
    en_ligne: int


def quartiles(prix: list[int]) -> tuple[int, int, int]:
    """(bas, médiane, haut) : la moitié des annonces se trouvent entre bas et haut."""
    if len(prix) == 1:
        return prix[0], prix[0], prix[0]
    bas, milieu, haut = statistics.quantiles(sorted(prix), n=4, method="inclusive")
    return arrondi(bas), arrondi(milieu), arrondi(haut)


def mediane_de_survie(durees: list[tuple[float, bool]]) -> float | None:
    """Au bout de combien de jours la moitié des annonces sont-elles parties ?

    Chaque durée est (jours, partie ?). Ne compter que les annonces parties
    ferait croire que tout se vend vite : celles qui restent en ligne comptent
    aussi, pour le temps où on les a vues (méthode de Kaplan-Meier).
    """
    restantes, survie = len(durees), 1.0
    for jours, groupe in groupby(sorted(durees), key=lambda d: d[0]):
        issues = [partie for _, partie in groupe]
        survie *= 1 - sum(issues) / restantes
        if survie <= 0.5:
            return jours
        restantes -= len(issues)
    return None


class Prix:
    """Calcule les prix à partir de la base ; garde en mémoire ce qui a servi."""

    def __init__(self, base: Base, reperage, maintenant: float):
        self.base, self.reperage, self.maintenant = base, reperage, int(maintenant)
        self._observations: dict[str, list] = {}
        self._ventes: dict[str, list] = {}
        self._vitesses: dict[str, Vitesse] = {}
        self._correction: float | None = None

    # --- Prix de référence ------------------------------------------------------

    def observations(self, numero: str) -> list:
        """Annonces comparables : ce set, complet, vu récemment."""
        if numero not in self._observations:
            self._observations[numero] = self.base.lignes("""
                SELECT a.id, a.prix, a.famille, a.vendeur_id FROM annonces a
                JOIN annonce_sets s ON s.annonce_id = a.id
                WHERE s.numero = ? AND a.nature = ? AND a.incomplet = 0 AND a.derniere_vue >= ?
                ORDER BY a.derniere_vue DESC, a.id DESC""",
                numero, SET, self.maintenant - self.reperage.fenetre_prix_jours * JOUR)
        return self._observations[numero]

    def comparables(self, numero: str, sauf: int | None = None) -> list:
        """Une voix par vendeur, et aucune pour celui que l'on juge.

        Sans cela, quelqu'un qui publie dix fois le même set à bas prix, ou qui
        le republie chaque semaine, ferait à lui seul le prix « habituel ».
        """
        annonces = self.observations(numero)
        juge = next((a["vendeur_id"] for a in annonces if a["id"] == sauf), None)
        retenues = {}
        for a in annonces:
            if a["id"] != sauf and (juge is None or a["vendeur_id"] != juge):
                retenues.setdefault((a["vendeur_id"] or a["id"], a["famille"] == NEUF), a)
        return list(retenues.values())

    def ventes(self, numero: str) -> list:
        if numero not in self._ventes:
            self._ventes[numero] = self.base.lignes(
                "SELECT prix, famille FROM ventes WHERE numero = ? AND vendu_le >= ?", numero, self.maintenant - AN)
        return self._ventes[numero]

    def reference(self, numero: str, famille: str | None, sauf: int | None = None) -> Reference | None:
        """Prix de référence, ou None si l'on n'en sait pas assez.

        Une occasion n'est comparée qu'à des occasions : la comparer à des
        sets neufs ferait voir des affaires partout. Un set neuf peut, faute de
        mieux, être comparé à tous les états : la référence n'en est que plus basse.
        """
        annonces = self.comparables(numero, sauf)
        ventes = self.ventes(numero)
        choix = [famille]
        if famille == NEUF:
            choix.append(None)
        for retenue in choix:
            if retenue == OCCASION:
                prix = [o["prix"] for o in annonces if o["famille"] != NEUF]
                reels = [v["prix"] for v in ventes if v["famille"] != NEUF]
            elif retenue == NEUF:
                prix = [o["prix"] for o in annonces if o["famille"] == NEUF]
                reels = [v["prix"] for v in ventes if v["famille"] == NEUF]
            else:
                prix = [o["prix"] for o in annonces]
                reels = [v["prix"] for v in ventes]
            # Une vente réelle vaut plusieurs annonces : c'est un prix payé, pas demandé.
            echantillon = prix + reels * self.reperage.poids_vente_reelle
            if len(echantillon) < self.reperage.annonces_min:
                continue
            bas, milieu, haut = quartiles(echantillon)
            if bas <= 0 or haut / bas > DISPERSION_MAX:
                continue
            mediane = quartiles(prix)[1] if prix else milieu
            correction = 1.0 if reels else self.correction()
            return Reference(arrondi(milieu * correction), mediane, bas, haut, len(prix), retenue,
                             len(reels), correction)
        return None

    def correction(self) -> float:
        """Vendez-vous, en général, au prix médian des annonces ?

        Si vos ventes se font à 90 % des prix affichés, tous les prix conseillés
        baissent peu à peu. La correction avance lentement et reste bornée.
        """
        if self._correction is None:
            rapports = [v["prix"] / v["mediane"] for v in self.base.lignes(
                "SELECT prix, mediane FROM ventes WHERE mediane > 0 AND vendu_le >= ?", self.maintenant - AN)]
            nombre = len(rapports)
            if nombre < VENTES_MIN_CORRECTION:
                self._correction = 1.0
            else:
                moyenne = (statistics.median(rapports) * nombre + VENTES_MIN_CORRECTION) / (
                    nombre + VENTES_MIN_CORRECTION)
                self._correction = min(1.2, max(0.7, moyenne))
        return self._correction

    # --- Vitesse de revente --------------------------------------------------------

    def vitesse(self, numero: str) -> Vitesse:
        if numero not in self._vitesses:
            self._vitesses[numero] = self._calculer_vitesse(numero)
        return self._vitesses[numero]

    def _calculer_vitesse(self, numero: str) -> Vitesse:
        annonces = self.base.lignes("""
            SELECT a.id, a.vendeur_id, a.publiee_le, a.premiere_vue, a.derniere_vue, a.statut, a.disparue_le
            FROM annonces a JOIN annonce_sets s ON s.annonce_id = a.id
            WHERE s.numero = ? AND a.nature = ? AND a.premiere_vue >= ?""",
            numero, SET, self.maintenant - AN)
        # Déjà vendue la première fois qu'on l'a vue : on ignore combien de temps elle est restée.
        annonces = [a for a in annonces if a["statut"] == EN_LIGNE or a["disparue_le"] > a["premiere_vue"]]
        durees = []
        for annonce in annonces:
            debut = annonce["premiere_vue"]
            # Repérée peu après sa mise en ligne : on compte depuis le vrai début.
            if annonce["publiee_le"] and 0 <= debut - annonce["publiee_le"] <= 3 * JOUR:
                debut = annonce["publiee_le"]
            partie = annonce["statut"] in (VENDUE, DISPARUE) and not self._republiee(annonce, annonces)
            fin = annonce["disparue_le"] if annonce["statut"] != EN_LIGNE else annonce["derniere_vue"]
            durees.append((max(0.0, (fin - debut) / JOUR), partie))
        parties = sum(1 for _, partie in durees if partie)
        en_ligne = sum(1 for a in annonces if a["statut"] == EN_LIGNE)
        if parties < DEPARTS_MIN:
            return Vitesse(None, None, parties, en_ligne)
        jours = mediane_de_survie(durees)
        au_moins = max(d for d, _ in durees) if jours is None else None
        return Vitesse(jours, au_moins, parties, en_ligne)

    @staticmethod
    def _republiee(annonce, annonces) -> bool:
        """Un vendeur qui retire et remet le même set ne l'a pas vendu."""
        return annonce["vendeur_id"] is not None and any(
            autre["id"] != annonce["id"] and autre["vendeur_id"] == annonce["vendeur_id"]
            and abs(autre["premiere_vue"] - annonce["disparue_le"]) <= 3 * JOUR
            and autre["premiere_vue"] > annonce["premiere_vue"]
            for autre in annonces)


# --- Nom d'un set, d'après les titres des vendeurs -------------------------------------

_MOTS_VIDES = set("""
a ai an au aux avec bas be bon bonne boite boites box brick bricks briques c ce ces cette ci collector collection
comme complet complete completo construction construit contre d dans de des description deux du e elle en ensemble
est et etat excellent exclusif figurine figurines fille garcon il inclus incluse incomplet
instructions jamais jouet l la le lego legos les leur lot mais manque marque minifig
minifigs minifigure minifigures minifigurine minifigurines misb monte montee n ne neuf neuve new non notice notices
nouveau nuovo o occasion occaz on ou ouvert par parfait pas pc pcs piece pieces plus pour quasi
que qui rare ref reference retire s sa sans scelle scellee sealed serie ses set sets si son sous sur t tbe the
tout toute toutes tres un une us usato used vend vendre vends version vf vintage x
""".split())


_LIAISONS = {"a", "au", "aux", "d", "dans", "de", "des", "du", "et", "l", "la", "le", "les", "of", "sur", "the"}
_MOT = re.compile(r"[^\W_]+(?:['’\-][^\W_]+)*")


def nom_probable(base: Base, numero: str) -> str:
    """« Star Wars AT-AT UCS » : les mots que la plupart des vendeurs emploient."""
    titres = [l["titre"] for l in base.lignes("""
        SELECT a.titre FROM annonces a JOIN annonce_sets s ON s.annonce_id = a.id
        WHERE s.numero = ? AND a.nature = ? ORDER BY a.derniere_vue DESC LIMIT 80""", numero, SET)]
    formes: dict[str, Counter] = {}
    suites = []                                        # les mots de chaque titre, dans l'ordre
    for titre in titres:
        suite = []
        for mot in _MOT.findall(titre):
            cle = normaliser(mot)
            if cle not in suite:
                suite.append(cle)
                if cle not in _MOTS_VIDES and not re.fullmatch(r"\d+(?:-\d+)?", cle):
                    formes.setdefault(cle, Counter())[mot] += 1
        suites.append(suite)
    minimum = max(2, 0.4 * len(titres)) if len(titres) > 1 else 1
    retenus = {cle for cle, ecritures in formes.items() if sum(ecritures.values()) >= minimum}
    # Dans l'ordre d'un vrai titre : le plus courant parmi ceux qui en disent le plus.
    ordres = Counter(tuple(_garder(suite, retenus)) for suite in suites)
    ordre = max(ordres, key=lambda o: (sum(cle in retenus for cle in o), ordres[o], o), default=())
    return " ".join(_belle_forme(formes[cle]) if cle in retenus else cle for cle in ordre[:8])


def _garder(suite: list[str], retenus: set[str]) -> list[str]:
    """Les mots retenus, et les mots de liaison placés entre deux d'entre eux."""
    gardes: list[str] = []
    liaisons: list[str] = []
    for cle in suite:
        if cle in retenus:
            gardes += (liaisons if gardes else []) + [cle]
            liaisons = []
        elif cle in _LIAISONS:
            liaisons.append(cle)
        else:
            liaisons = []
    return gardes


def _belle_forme(formes: Counter) -> str:
    """Entre « star », « Star » et « STAR », garde la mieux écrite."""
    def criee(mot: str) -> bool:                    # « NINJAGO », mais pas « UCS » ni « AT-AT »
        return mot.isupper() and mot.isalpha() and len(mot) > 4

    mot = max(formes, key=lambda f: (formes[f] * (1.5 if f[:1].isupper() and not criee(f) else 1), f))
    elision = re.match(r"(?i)([ld]['’])(\w.*)", mot)     # « l'Arbre »
    if elision:
        return elision.group(1).lower() + elision.group(2)[:1].upper() + elision.group(2)[1:]
    return mot[:1].upper() + mot[1:].lower() if mot.islower() or criee(mot) else mot
