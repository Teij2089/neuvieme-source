"""Le repérage : une annonce est-elle une bonne affaire, et avec quel risque ?"""

from __future__ import annotations

import re
import statistics
from dataclasses import dataclass, field

from . import titres
from .base import EN_LIGNE, Base
from .outils import HEURE, JOUR, arrondi, duree, normaliser, pluriel
from .prix import Prix, Reference, Vitesse
from .titres import LOT, OCCASION, SET

# Verdicts possibles, du plus loin au plus près d'une alerte
SANS_REFERENCE = "sans_reference"
PRIX_NORMAL = "prix_normal"
PERTE = "perte"
SCORE_BAS = "score_bas"
AFFAIRE = "affaire"
AVERTISSEMENT = "avertissement"
ALERTES = {AFFAIRE, AVERTISSEMENT}

ECART_MAXIMAL = 0.60          # à −60 %, la note de prix est au plus haut
VENTE_RAPIDE, VENTE_LENTE = 3, 45     # en jours : note au plus haut, note à zéro
NOTES_ETAT = {
    "neuf avec etiquette": 1.0,
    "neuf sans etiquette": 0.9,
    "tres bon etat": 0.75,
    "bon etat": 0.5,
    "satisfaisant": 0.2,
}
NOTE_ETAT_INCONNU = 0.4
BAISSE_POUR_REALERTER = 0.90  # une annonce déjà signalée revient si son prix baisse de 10 %


def atteint(ecart: float, seuil: float) -> bool:
    """« 20 % sous le prix » atteint-il un seuil de 20 ? (0,8 ne tombe pas juste en binaire.)"""
    return ecart * 100 >= seuil - 1e-9


# --- Marge nette ---------------------------------------------------------------

@dataclass(frozen=True)
class Marge:
    """Tout ce que coûte l'opération, face au prix de revente conseillé."""
    prix: int
    frais_vinted: int
    port: int
    frais_revente: int
    revente: int

    @property
    def mise(self) -> int:
        """Ce qui sort de la poche au moment de l'achat."""
        return self.prix + self.frais_vinted + self.port

    @property
    def cout_total(self) -> int:
        return self.mise + self.frais_revente

    @property
    def gain(self) -> int:
        return self.revente - self.cout_total

    @property
    def rendement(self) -> float:
        return self.gain / self.mise if self.mise else 0.0


def calculer_marge(prix: int, revente: int, frais, prix_total: int | None = None,
                   en_lot: bool = False, nb_reventes: int = 1) -> Marge:
    """Marge nette. Le total affiché par Vinted, s'il est connu, remplace l'estimation."""
    if prix_total is not None and prix_total >= prix:
        frais_vinted = prix_total - prix
    else:
        frais_vinted = arrondi(frais.frais_vinted_fixe + prix * frais.frais_vinted_pourcent / 100)
    return Marge(
        prix=prix, frais_vinted=frais_vinted,
        port=frais.port_moyen_lot if en_lot else frais.port_moyen,
        frais_revente=arrondi(frais.revente_fixe * nb_reventes + revente * frais.revente_pourcent / 100),
        revente=revente)


# --- Signaux de risque ------------------------------------------------------------

@dataclass(frozen=True)
class Signal:
    code: str
    points: int               # retirés du score
    texte: str
    grave: bool = False       # drapeau rouge : l'alerte devient un avertissement


_REFUSE_HORS_VINTED = re.compile(
    r"\b(?:pas|ni|jamais|aucun|sans)\s+(?:de |d'|par |via |sur )?(?:whats ?app|telegram|paypal|virements?|(?:en )?(?:de)?hors (?:de )?vinted)\b")
_HORS_VINTED = re.compile(
    r"\bwhats ?app\b|\btelegram\b|\bpaypal\b|\bvirements?\b|\bwestern union\b|\btranscash\b|\bmandat cash\b"
    r"|\b(?:hors|en dehors)(?: de)? (?:vinted|(?:la |l')?(?:plateforme|appli(?:cation)?))\b"
    r"|(?<!\d)0[67](?:[ .-]?\d{2}){4}(?!\d)|\b[\w.+-]{2,40}@[\w-]{2,40}\.\w{2,}\b")


def signaux_vendeur(vendeur, arnaque, maintenant: float) -> list[Signal]:
    """Ce que le profil public du vendeur a d'inquiétant."""
    nb_avis = vendeur["nb_avis"] if vendeur else None
    inscrit_le = vendeur["inscrit_le"] if vendeur else None
    note = vendeur["note"] if vendeur else None
    if nb_avis is None:
        return [Signal("vendeur_non_verifie", 5, "avis du vendeur non visibles : à regarder vous-même avant d'acheter")]
    age = maintenant - inscrit_le if inscrit_le else None
    recent = age is not None and age < arnaque.vendeur_recent_jours * JOUR
    if nb_avis == 0:
        if recent:
            return [Signal("vendeur_recent_sans_avis", 40, f"compte créé il y a {duree(age)}, sans aucun avis", True)]
        if age is None:
            return [Signal("vendeur_sans_avis", 25, "vendeur sans aucun avis (ancienneté du compte non affichée)",
                           bool(arnaque.sans_avis_suffit))]
        return [Signal("vendeur_sans_avis", 10, f"vendeur sans avis, mais inscrit depuis {duree(age)}")]
    if note is not None and nb_avis >= 3 and note < 4:
        return [Signal("mauvaise_note", 15, f"vendeur mal noté : {note:.1f}/5".replace(".", ","))]
    return []


def signaux_annonce(annonce, numeros: list[str], ecart: float, arnaque, maintenant: float,
                    connus: frozenset[str] = frozenset(), valeur_sure: bool = True) -> list[Signal]:
    """Prix trop beau et incohérences entre le titre, l'état et la description."""
    signaux = []
    description = annonce["description"] or ""
    texte = f"{annonce['titre']} {description}"
    if valeur_sure and atteint(ecart, arnaque.prix_suspect):
        signaux.append(Signal("prix_anormal", 30, f"prix anormalement bas : {ecart * 100:.0f} % sous le prix habituel", True))
    if _HORS_VINTED.search(_REFUSE_HORS_VINTED.sub(" ", normaliser(texte))):
        signaux.append(Signal("hors_vinted", 50, "le texte invite à échanger ou à payer hors de Vinted", True))
    dit_neuf = normaliser(annonce["etat"]).startswith("neuf")
    if dit_neuf and (annonce["incomplet"] or titres.est_abime(texte)):
        signaux.append(Signal("etat_contredit", 25, "annoncé neuf, mais le texte parle de pièces manquantes ou abîmées", True))
    elif annonce["incomplet"]:
        signaux.append(Signal("incomplet", 25, "le vendeur signale un contenu incomplet"))
    elif titres.est_abime(texte):
        signaux.append(Signal("abime", 15, "le texte parle de pièces abîmées ou jaunies"))
    if annonce["nature"] == SET and description:
        cites = titres.analyser_description(description, connus).numeros
        if len(cites) == 1 and cites[0] not in numeros:
            signaux.append(Signal("numeros_differents", 25,
                                  f"le titre parle du set {numeros[0]}, la description du set {cites[0]}", True))
    if annonce["publiee_le"] and maintenant - annonce["publiee_le"] > 45 * JOUR:
        signaux.append(Signal("vieille_annonce", 10,
                              f"en ligne depuis {duree(maintenant - annonce['publiee_le'])} malgré ce prix : pourquoi ?"))
    return signaux


# --- Valeur d'un lot ---------------------------------------------------------------

@dataclass(frozen=True)
class Estimation:
    """Valeur d'un lot si chaque élément était revendu séparément."""
    valeur: int
    detail: tuple[tuple[str, int | None], ...]      # (élément, valeur ou None si inconnue)
    sure: bool                                      # fondée sur des sets identifiés
    nb_reventes: int


def estimer_lot(annonce, numeros: list[str], prix: Prix, reglages) -> Estimation | None:
    famille = annonce["famille"] or OCCASION
    detail: list[tuple[str, int | None]] = []
    for numero in numeros:
        reference = prix.reference(numero, famille, sauf=annonce["id"])
        detail.append((f"set {numero}", reference.prix if reference else None))
    connus = [valeur for _, valeur in detail if valeur is not None]
    if connus:
        return Estimation(sum(connus), tuple(detail), len(connus) == len(detail), len(connus))
    # Sans set identifié : au poids, sinon au nombre de pièces, plus les figurines.
    if annonce["poids_g"]:
        detail.append((f"{annonce['poids_g'] / 1000:g} kg de vrac".replace(".", ","),
                       arrondi(annonce["poids_g"] * reglages.prix_kilo / 1000)))
    elif annonce["nb_pieces"]:
        detail.append((f"{annonce['nb_pieces']} pièces", arrondi(annonce["nb_pieces"] * reglages.prix_100_pieces / 100)))
    if annonce["nb_figurines"]:
        detail.append((pluriel(annonce["nb_figurines"], "figurine"), annonce["nb_figurines"] * reglages.prix_figurine))
    valeur = sum(v for _, v in detail if v is not None)
    return Estimation(valeur, tuple(detail), False, 1) if valeur > 0 else None


# --- Évaluation --------------------------------------------------------------------

@dataclass
class Evaluation:
    annonce: object                       # ligne de la table annonces
    numeros: list[str]
    verdict: str
    vendeur: object = None
    reference: Reference | None = None    # pour un set
    estimation: Estimation | None = None  # pour un lot
    vitesse: Vitesse | None = None
    ecart: float = 0.0
    points: dict[str, float] = field(default_factory=dict)
    signaux: list[Signal] = field(default_factory=list)
    score_brut: int = 0
    score: int = 0
    marge: Marge | None = None

    @property
    def en_lot(self) -> bool:
        return self.annonce["nature"] == LOT

    @property
    def drapeaux_rouges(self) -> list[Signal]:
        return [s for s in self.signaux if s.grave]

    @property
    def valeur(self) -> int | None:
        """Prix de revente conseillé."""
        return self.marge.revente if self.marge else None


def note_ecart(ecart: float) -> float:
    return min(1.0, max(0.0, ecart / ECART_MAXIMAL))


def _echelle_vitesse(jours: float) -> float:
    return min(1.0, max(0.0, (VENTE_LENTE - jours) / (VENTE_LENTE - VENTE_RAPIDE)))


def note_vitesse(vitesse: Vitesse | None) -> float:
    """1 : part en trois jours ; 0 : reste plus d'un mois et demi ; 0,5 : on ne sait pas."""
    if vitesse is None:
        return 0.5
    if vitesse.jours is not None:
        return _echelle_vitesse(vitesse.jours)
    if vitesse.au_moins is not None:
        return min(0.5, _echelle_vitesse(vitesse.au_moins))
    return 0.5


def note_etat(etat: str | None) -> float:
    return NOTES_ETAT.get(normaliser(etat), NOTE_ETAT_INCONNU)


class Evaluateur:
    def __init__(self, base: Base, configuration, maintenant: float):
        self.base, self.cfg, self.maintenant = base, configuration, maintenant
        self.prix = Prix(base, configuration.reperage, maintenant)
        self._ignores = {normaliser(p) for p in configuration.reperage.vendeurs_ignores}

    def fraiches(self) -> list:
        """Annonces nouvelles, ou dont le prix vient de baisser, encore en ligne."""
        limite = int(self.maintenant - self.cfg.reperage.nouveaute_jours * JOUR)
        return self.base.lignes("""
            SELECT * FROM annonces WHERE statut = ? AND reservee = 0 AND nature IN (?, ?)
            AND derniere_vue >= ? AND (premiere_vue >= ? OR baisse_le >= ?)
            ORDER BY COALESCE(publiee_le, premiere_vue) DESC""",
            EN_LIGNE, SET, LOT, int(self.maintenant - 3 * JOUR), limite, limite)

    def rien_de_neuf(self, evaluation: Evaluation) -> bool:
        """Déjà signalée, et rien n'a changé depuis : ni nette baisse de prix, ni danger découvert."""
        annonce = evaluation.annonce
        ancienne = self.base.ligne("""SELECT MIN(prix) AS prix, SUM(genre = 'avertissement') AS averti
                                      FROM alertes WHERE annonce_id = ?""", annonce["id"])
        if ancienne["prix"] is None or annonce["prix"] <= ancienne["prix"] * BAISSE_POUR_REALERTER:
            return False
        return evaluation.verdict != AVERTISSEMENT or bool(ancienne["averti"])

    def evaluer_tout(self) -> list[Evaluation]:
        """Évalue ce qui est nouveau et pas encore signalé."""
        evaluations = []
        for annonce in self.fraiches():
            vendeur = self.base.vendeur(annonce["vendeur_id"])
            if vendeur and normaliser(vendeur["pseudo"]) in self._ignores:
                continue
            evaluation = self.evaluer(annonce, vendeur)
            if not self.rien_de_neuf(evaluation):
                evaluations.append(evaluation)
        return evaluations

    def evaluer(self, annonce, vendeur=None) -> Evaluation:
        numeros = self.base.numeros(annonce["id"])
        evaluation = Evaluation(annonce, numeros, SANS_REFERENCE, vendeur or self.base.vendeur(annonce["vendeur_id"]))
        if evaluation.en_lot:
            estimation = estimer_lot(annonce, numeros, self.prix, self.cfg.lots)
            if estimation is None:
                return evaluation
            evaluation.estimation, revente, seuil = estimation, estimation.valeur, self.cfg.lots.seuil_lot
            nb_reventes = estimation.nb_reventes
        else:
            # Un état non précisé est traité comme de l'occasion : c'est le plus prudent.
            reference = self.prix.reference(numeros[0], annonce["famille"] or OCCASION, sauf=annonce["id"])
            if reference is None:
                return evaluation
            evaluation.reference, revente, seuil = reference, reference.prix, self.cfg.reperage.seuil_affaire
            nb_reventes = 1
        evaluation.ecart = 1 - annonce["prix"] / revente
        evaluation.marge = calculer_marge(annonce["prix"], revente, self.cfg.frais, annonce["prix_total"],
                                          evaluation.en_lot, nb_reventes)
        if not atteint(evaluation.ecart, seuil):
            evaluation.verdict = PRIX_NORMAL
            return evaluation
        self._noter(evaluation)
        evaluation.verdict = self._juger(evaluation)
        return evaluation

    def _noter(self, evaluation: Evaluation) -> None:
        poids, annonce = self.cfg.score, evaluation.annonce
        evaluation.vitesse = self._vitesse(evaluation)
        total = poids.poids_ecart + poids.poids_vitesse + poids.poids_etat
        evaluation.points = {
            "prix": 100 * poids.poids_ecart / total * note_ecart(evaluation.ecart),
            "vitesse": 100 * poids.poids_vitesse / total * note_vitesse(evaluation.vitesse),
            "état": 100 * poids.poids_etat / total * note_etat(annonce["etat"]),
        }
        valeur_sure = evaluation.estimation is None or evaluation.estimation.sure
        signaux = signaux_annonce(annonce, evaluation.numeros, evaluation.ecart, self.cfg.arnaque,
                                  self.maintenant, self.base.connus, valeur_sure)
        signaux += signaux_vendeur(evaluation.vendeur, self.cfg.arnaque, self.maintenant)
        if not valeur_sure:
            signaux.append(Signal("estimation_large", 10, "contenu mal connu : la valeur du lot est approximative"))
        evaluation.signaux = sorted(signaux, key=lambda s: (not s.grave, -s.points))
        evaluation.score_brut = arrondi(sum(evaluation.points.values()))
        evaluation.score = max(0, evaluation.score_brut - sum(s.points for s in signaux))

    def _vitesse(self, evaluation: Evaluation) -> Vitesse:
        vitesses = [self.prix.vitesse(n) for n in evaluation.numeros]
        if len(vitesses) == 1:
            return vitesses[0]
        connues = [v.jours for v in vitesses if v.jours is not None]
        return Vitesse(statistics.median(connues) if connues else None, None,
                       sum(v.parties for v in vitesses), sum(v.en_ligne for v in vitesses))

    def _juger(self, evaluation: Evaluation) -> str:
        """Seul ce qui dépasse le seuil d'alerte est signalé.

        Les risques font baisser le score. Mais un drapeau rouge ne doit pas
        faire disparaître l'alerte en silence : il la change en avertissement.
        On regarde donc, dans ce cas, le score d'avant les risques.
        """
        seuil = self.cfg.reperage.seuil_alerte
        if evaluation.marge.gain < self.cfg.reperage.gain_net_minimum:
            return PERTE
        if evaluation.drapeaux_rouges:
            return AVERTISSEMENT if evaluation.score_brut >= seuil else SCORE_BAS
        return AFFAIRE if evaluation.score >= seuil else SCORE_BAS

    def merite_une_fiche(self, evaluation: Evaluation) -> bool:
        """Vaut-elle qu'on ouvre sa page pour vérifier le vendeur ?"""
        return (evaluation.annonce["fiche_lue_le"] is None and evaluation.marge is not None
                and evaluation.verdict in ALERTES | {SCORE_BAS}
                and evaluation.score_brut >= self.cfg.reperage.seuil_alerte)

    # --- Vendeur qui brade ------------------------------------------------------------

    def braderies(self) -> list[Braderie]:
        """Vendeurs qui publient beaucoup d'annonces LEGO à bas prix en peu de temps."""
        reglage = self.cfg.vendeur_qui_brade
        depuis = int(self.maintenant - reglage.periode_heures * HEURE)
        trouvees = []
        for ligne in self.base.lignes("""
                SELECT vendeur_id FROM annonces
                WHERE vendeur_id IS NOT NULL AND publiee_le >= ? AND statut = ? AND nature IN (?, ?)
                GROUP BY vendeur_id HAVING COUNT(*) >= ?""", depuis, EN_LIGNE, SET, LOT, reglage.annonces_min):
            vendeur = self.base.vendeur(ligne["vendeur_id"])
            if normaliser(vendeur["pseudo"]) in self._ignores:
                continue
            if self.base.valeur("SELECT 1 FROM alertes WHERE genre = 'vendeur' AND vendeur_id = ? AND cree_le >= ?",
                                vendeur["id"], depuis):
                continue
            annonces = [self.evaluer(a, vendeur) for a in self.base.lignes("""
                SELECT * FROM annonces WHERE vendeur_id = ? AND publiee_le >= ? AND statut = ?
                AND nature IN (?, ?) ORDER BY prix DESC""", vendeur["id"], depuis, EN_LIGNE, SET, LOT)]
            basses = [e for e in annonces if e.marge and atteint(e.ecart, reglage.ecart)]
            if len(basses) >= reglage.annonces_min:
                trouvees.append(Braderie(vendeur, annonces, basses, signaux_vendeur(
                    vendeur, self.cfg.arnaque, self.maintenant)))
        return trouvees


@dataclass
class Braderie:
    vendeur: object
    annonces: list[Evaluation]            # toutes ses annonces LEGO de la période
    basses: list[Evaluation]              # celles qui sont nettement sous le prix habituel
    signaux: list[Signal]

    @property
    def drapeaux_rouges(self) -> list[Signal]:
        return [s for s in self.signaux if s.grave]
