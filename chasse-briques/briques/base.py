"""La base SQLite locale : tout ce que l'outil a vu et retenu."""

from __future__ import annotations

import sqlite3
from dataclasses import dataclass
from pathlib import Path

from . import titres
from .outils import HEURE, JOUR

EN_LIGNE, VENDUE, DISPARUE = "en_ligne", "vendue", "disparue"

SCHEMA = """
CREATE TABLE IF NOT EXISTS vendeurs (
    id          TEXT PRIMARY KEY,           -- numéro Vinted, ou « @pseudo » à défaut
    pseudo      TEXT,
    nb_avis     INTEGER,                    -- vide : non visible (différent de 0)
    note        REAL,                       -- sur 5
    inscrit_le  INTEGER,
    pro         INTEGER
);
CREATE INDEX IF NOT EXISTS vendeurs_pseudo ON vendeurs(pseudo);
CREATE TABLE IF NOT EXISTS annonces (
    id             INTEGER PRIMARY KEY,     -- numéro de l'annonce chez Vinted
    titre          TEXT NOT NULL,
    prix           INTEGER NOT NULL,        -- en centimes, comme tous les montants
    prix_total     INTEGER,                 -- avec les frais Vinted, quand il est affiché
    etat           TEXT,                    -- tel qu'annoncé par le vendeur
    famille        TEXT,                    -- 'neuf', 'occasion' ou vide
    marque         TEXT,
    lien           TEXT NOT NULL,
    vendeur_id     TEXT REFERENCES vendeurs(id),
    nature         TEXT NOT NULL,           -- voir titres.py
    incomplet      INTEGER NOT NULL DEFAULT 0,
    poids_g        INTEGER,
    nb_pieces      INTEGER,
    nb_figurines   INTEGER,
    description    TEXT,
    publiee_le     INTEGER,                 -- date de mise en ligne, quand on la connaît
    premiere_vue   INTEGER NOT NULL,
    derniere_vue   INTEGER NOT NULL,
    baisse_le      INTEGER,                 -- dernière baisse de prix
    statut         TEXT NOT NULL DEFAULT 'en_ligne',
    absente_depuis INTEGER,
    disparue_le    INTEGER,
    fiche_lue_le   INTEGER,
    reservee       INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS annonces_vendeur ON annonces(vendeur_id);
CREATE INDEX IF NOT EXISTS annonces_vues ON annonces(statut, derniere_vue);
CREATE TABLE IF NOT EXISTS annonce_sets (
    annonce_id  INTEGER NOT NULL REFERENCES annonces(id) ON DELETE CASCADE,
    numero      TEXT NOT NULL,
    PRIMARY KEY (annonce_id, numero)
) WITHOUT ROWID;
CREATE INDEX IF NOT EXISTS sets_numero ON annonce_sets(numero);
CREATE TABLE IF NOT EXISTS prix_vus (
    annonce_id  INTEGER NOT NULL REFERENCES annonces(id) ON DELETE CASCADE,
    vu_le       INTEGER NOT NULL,
    prix        INTEGER NOT NULL,
    PRIMARY KEY (annonce_id, vu_le)
) WITHOUT ROWID;
CREATE TABLE IF NOT EXISTS recherches (
    adresse     TEXT PRIMARY KEY,
    texte       TEXT NOT NULL,
    zone        TEXT NOT NULL,
    faite_le    INTEGER                     -- vide : jamais
);
CREATE TABLE IF NOT EXISTS annonce_recherches (
    annonce_id  INTEGER NOT NULL REFERENCES annonces(id) ON DELETE CASCADE,
    adresse     TEXT NOT NULL,
    PRIMARY KEY (annonce_id, adresse)
) WITHOUT ROWID;
CREATE INDEX IF NOT EXISTS recherches_annonces ON annonce_recherches(adresse);
CREATE TABLE IF NOT EXISTS alertes (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    genre       TEXT NOT NULL,              -- 'affaire', 'avertissement', 'lot', 'vendeur', 'arret'
    cree_le     INTEGER NOT NULL,
    annonce_id  INTEGER,
    vendeur_id  TEXT,
    titre       TEXT,
    numeros     TEXT,
    prix        INTEGER,
    reference   INTEGER,                    -- prix de revente conseillé à ce moment-là
    gain        INTEGER,
    score       INTEGER,
    lien        TEXT
);
CREATE INDEX IF NOT EXISTS alertes_annonce ON alertes(annonce_id);
CREATE TABLE IF NOT EXISTS achats (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    annonce_id  INTEGER,
    numero      TEXT,                       -- vide pour un lot
    famille     TEXT,
    libelle     TEXT NOT NULL,
    achete_le   INTEGER NOT NULL,
    prix        INTEGER NOT NULL,
    frais       INTEGER NOT NULL,           -- port + frais Vinted
    mediane     INTEGER,                    -- médiane des annonces au moment de l'achat
    conseille   INTEGER,                    -- prix de revente conseillé au moment de l'achat
    termine     INTEGER NOT NULL DEFAULT 0  -- plus rien à revendre
);
CREATE TABLE IF NOT EXISTS ventes (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    achat_id    INTEGER NOT NULL REFERENCES achats(id) ON DELETE CASCADE,
    numero      TEXT,
    famille     TEXT,
    vendu_le    INTEGER NOT NULL,
    prix        INTEGER NOT NULL,
    frais       INTEGER NOT NULL,
    mediane     INTEGER
);
CREATE TABLE IF NOT EXISTS consultations (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    faite_le    INTEGER NOT NULL,
    adresse     TEXT NOT NULL,
    resultat    TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS consultations_date ON consultations(faite_le);
CREATE TABLE IF NOT EXISTS memoire (        -- petites notes : pause en cours, compteurs…
    cle         TEXT PRIMARY KEY,
    valeur      TEXT NOT NULL
);
"""
VERSION_SCHEMA = 1


@dataclass
class Vendeur:
    id: str | None = None
    pseudo: str | None = None
    nb_avis: int | None = None
    note: float | None = None
    inscrit_le: int | None = None
    pro: bool | None = None

    @property
    def cle(self) -> str | None:
        return self.id or (f"@{self.pseudo}" if self.pseudo else None)


@dataclass
class AnnonceVue:
    """Une annonce telle qu'elle apparaît dans une page de résultats."""
    id: int
    titre: str
    prix: int
    lien: str
    prix_total: int | None = None
    etat: str | None = None
    marque: str | None = None
    vendeur: Vendeur | None = None
    publiee_le: int | None = None


@dataclass
class Fiche:
    """Ce que la page d'une annonce dit en plus."""
    statut: str = EN_LIGNE
    titre: str | None = None
    prix: int | None = None
    etat: str | None = None
    description: str | None = None
    vendeur: Vendeur | None = None
    publiee_le: int | None = None
    reservee: bool = False


@dataclass
class Enregistrement:
    vues: int = 0
    nouvelles: int = 0
    baisses: int = 0
    parties: int = 0
    deborde: bool = False       # une page entière de nouveautés : d'autres ont pu passer entre deux visites


def _deja_passee(date: int | None, maintenant: int) -> int | None:
    """Une annonce ne peut pas avoir été mise en ligne demain : mieux vaut « inconnue »."""
    return date if date and date <= maintenant + HEURE else None


class Base:
    def __init__(self, chemin: Path | str, connus: frozenset[str] = frozenset()):
        if chemin != ":memory:":
            Path(chemin).parent.mkdir(parents=True, exist_ok=True)
        self.connus = connus
        self.cx = sqlite3.connect(str(chemin), timeout=30)
        self.cx.row_factory = sqlite3.Row
        self.cx.execute("PRAGMA foreign_keys = ON")
        self.cx.execute("PRAGMA journal_mode = WAL")
        version = self.cx.execute("PRAGMA user_version").fetchone()[0]
        if version > VERSION_SCHEMA:
            raise RuntimeError(f"La base {chemin} vient d'une version plus récente de l'outil.")
        with self.cx:
            self.cx.executescript(SCHEMA)
            self.cx.execute(f"PRAGMA user_version = {VERSION_SCHEMA}")

    def fermer(self) -> None:
        self.cx.close()

    def lignes(self, requete: str, *valeurs) -> list[sqlite3.Row]:
        return self.cx.execute(requete, valeurs).fetchall()

    def ligne(self, requete: str, *valeurs) -> sqlite3.Row | None:
        return self.cx.execute(requete, valeurs).fetchone()

    def valeur(self, requete: str, *valeurs):
        ligne = self.cx.execute(requete, valeurs).fetchone()
        return ligne[0] if ligne else None

    # --- Petites notes ------------------------------------------------------

    def noter(self, cle: str, valeur) -> None:
        with self.cx:
            if valeur is None:
                self.cx.execute("DELETE FROM memoire WHERE cle = ?", (cle,))
            else:
                self.cx.execute("INSERT OR REPLACE INTO memoire VALUES (?, ?)", (cle, str(valeur)))

    def note(self, cle: str, office=None):
        valeur = self.valeur("SELECT valeur FROM memoire WHERE cle = ?", cle)
        if valeur is None:
            return office
        return type(office)(valeur) if office is not None else valeur

    # --- Enregistrement des annonces ----------------------------------------

    def _enregistrer_vendeur(self, vendeur: Vendeur | None) -> str | None:
        if vendeur is None or vendeur.cle is None:
            return None
        cle = vendeur.cle
        if vendeur.id is None:                        # connu ailleurs avec son numéro ?
            cle = self.valeur("SELECT id FROM vendeurs WHERE pseudo = ? ORDER BY id LIKE '@%' LIMIT 1",
                              vendeur.pseudo) or cle
        # Une information déjà connue n'est jamais effacée par une page moins bavarde.
        self.cx.execute("""
            INSERT INTO vendeurs (id, pseudo, nb_avis, note, inscrit_le, pro) VALUES (?, ?, ?, ?, ?, ?)
            ON CONFLICT(id) DO UPDATE SET
                pseudo = COALESCE(excluded.pseudo, pseudo),
                nb_avis = COALESCE(excluded.nb_avis, nb_avis),
                note = COALESCE(excluded.note, note),
                inscrit_le = COALESCE(excluded.inscrit_le, inscrit_le),
                pro = COALESCE(excluded.pro, pro)""",
            (cle, vendeur.pseudo, vendeur.nb_avis, vendeur.note, vendeur.inscrit_le,
             None if vendeur.pro is None else int(vendeur.pro)))
        if vendeur.id and vendeur.pseudo:
            self._reunir_vendeur(vendeur.id, f"@{vendeur.pseudo}")
        return cle

    def _reunir_vendeur(self, numero: str, provisoire: str) -> None:
        """Un vendeur connu par son seul pseudo reçoit son numéro : c'est la même personne."""
        ancien = self.vendeur(provisoire)
        if ancien is None:
            return
        self.cx.execute("""UPDATE vendeurs SET nb_avis = COALESCE(nb_avis, ?), note = COALESCE(note, ?),
                           inscrit_le = COALESCE(inscrit_le, ?), pro = COALESCE(pro, ?) WHERE id = ?""",
                        (ancien["nb_avis"], ancien["note"], ancien["inscrit_le"], ancien["pro"], numero))
        for table in ("annonces", "alertes"):
            self.cx.execute(f"UPDATE {table} SET vendeur_id = ? WHERE vendeur_id = ?", (numero, provisoire))
        self.cx.execute("DELETE FROM vendeurs WHERE id = ?", (provisoire,))

    def marquer_passage(self, adresse: str, texte: str, zone: str, maintenant: int) -> None:
        with self.cx:
            self.cx.execute("""
                INSERT INTO recherches (adresse, texte, zone, faite_le) VALUES (?, ?, ?, ?)
                ON CONFLICT(adresse) DO UPDATE SET texte = excluded.texte, zone = excluded.zone,
                                                   faite_le = excluded.faite_le""",
                (adresse, texte, zone, maintenant))

    def enregistrer(self, annonces: list[AnnonceVue], adresse: str, texte: str, zone: str, maintenant: int,
                    complete: bool = False, par_date: bool = True) -> Enregistrement:
        """Range une page de résultats, et repère ce qui en a disparu.

        « complete » : la page montre tous les résultats de la recherche.
        « par_date » : elle montre les annonces les plus récentes d'abord.
        """
        compte = Enregistrement()
        passage_precedent = self.valeur("SELECT faite_le FROM recherches WHERE adresse = ?", adresse)
        connues = {l[0] for l in self.lignes("SELECT annonce_id FROM annonce_recherches WHERE adresse = ?", adresse)}
        # Une annonce inconnue placée avant une annonce déjà vue ici est arrivée depuis le
        # passage précédent : on connaît donc à peu près sa date, même si la page n'en dit rien.
        arrivee, derniere_connue = None, -1
        if par_date and passage_precedent is not None and maintenant - passage_precedent <= 2 * JOUR:
            arrivee = (passage_precedent + maintenant) // 2
            derniere_connue = max((rang for rang, a in enumerate(annonces) if a.id in connues), default=-1)
            compte.deborde = derniere_connue < 0 and len(annonces) >= 90
        self.marquer_passage(adresse, texte, zone, maintenant)
        with self.cx:
            for rang, annonce in enumerate(annonces):
                recente = complete or rang < derniere_connue
                self._enregistrer_annonce(annonce, adresse, maintenant, arrivee if recente else None, compte)
            if complete:
                compte.parties = self._reperer_absentes({a.id for a in annonces}, adresse, maintenant)
        return compte

    def _enregistrer_annonce(self, vue: AnnonceVue, adresse: str, maintenant: int,
                             arrivee: int | None, compte: Enregistrement) -> None:
        compte.vues += 1
        vendeur_id = self._enregistrer_vendeur(vue.vendeur)
        publiee_le = _deja_passee(vue.publiee_le, maintenant)
        ancienne = self.ligne("SELECT * FROM annonces WHERE id = ?", vue.id)
        if ancienne is None:
            compte.nouvelles += 1
            analyse = titres.analyser(vue.titre, vue.marque, self.connus)
            if publiee_le is None:
                publiee_le = arrivee
            self.cx.execute("""
                INSERT INTO annonces (id, titre, prix, prix_total, etat, famille, marque, lien, vendeur_id,
                    nature, incomplet, poids_g, nb_pieces, nb_figurines, publiee_le, premiere_vue, derniere_vue)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)""",
                (vue.id, vue.titre, vue.prix, vue.prix_total, vue.etat,
                 titres.famille_etat(vue.etat, vue.titre), vue.marque, vue.lien, vendeur_id,
                 analyse.nature, int(analyse.incomplet), analyse.poids_g, analyse.nb_pieces,
                 analyse.nb_figurines, publiee_le, maintenant, maintenant))
            self._ranger_numeros(vue.id, analyse.numeros)
            self.cx.execute("INSERT INTO prix_vus VALUES (?, ?, ?)", (vue.id, maintenant, vue.prix))
        elif maintenant < ancienne["derniere_vue"]:
            # Une vieille page importée après coup n'apprend rien sur le présent.
            self.cx.execute("UPDATE annonces SET premiere_vue = MIN(premiere_vue, ?) WHERE id = ?", (maintenant, vue.id))
        else:
            baisse_le = ancienne["baisse_le"]
            if vue.prix != ancienne["prix"]:
                self.cx.execute("INSERT OR REPLACE INTO prix_vus VALUES (?, ?, ?)", (vue.id, maintenant, vue.prix))
                if vue.prix < ancienne["prix"]:
                    baisse_le = maintenant
                    compte.baisses += 1
            etat = vue.etat or ancienne["etat"]
            self.cx.execute("""
                UPDATE annonces SET titre = ?, prix = ?, prix_total = ?, etat = ?, famille = ?,
                    marque = COALESCE(?, marque), vendeur_id = COALESCE(?, vendeur_id),
                    publiee_le = COALESCE(publiee_le, ?), derniere_vue = ?, baisse_le = ?,
                    statut = 'en_ligne', absente_depuis = NULL, disparue_le = NULL
                WHERE id = ?""",
                (vue.titre, vue.prix,
                 vue.prix_total or (ancienne["prix_total"] if vue.prix == ancienne["prix"] else None),
                 etat, titres.famille_etat(etat, vue.titre, ancienne["description"]),
                 vue.marque, vendeur_id, publiee_le, maintenant, baisse_le, vue.id))
            if vue.titre != ancienne["titre"]:
                self._reanalyser(vue.id)
        self.cx.execute("INSERT OR IGNORE INTO annonce_recherches VALUES (?, ?)", (vue.id, adresse))

    def _ranger_numeros(self, annonce_id: int, numeros) -> None:
        self.cx.execute("DELETE FROM annonce_sets WHERE annonce_id = ?", (annonce_id,))
        self.cx.executemany("INSERT INTO annonce_sets VALUES (?, ?)", [(annonce_id, n) for n in numeros])

    def _reanalyser(self, annonce_id: int) -> None:
        """Relit titre et description ensemble : une description complète un lot."""
        annonce = self.ligne("SELECT * FROM annonces WHERE id = ?", annonce_id)
        analyse = titres.analyser(annonce["titre"], annonce["marque"], self.connus)
        numeros, incomplet = list(analyse.numeros), analyse.incomplet
        poids, pieces, figurines = analyse.poids_g, analyse.nb_pieces, analyse.nb_figurines
        if annonce["description"]:
            detail = titres.analyser_description(annonce["description"], self.connus)
            incomplet = incomplet or detail.incomplet
            if analyse.nature == titres.LOT:
                numeros += [n for n in detail.numeros if n not in numeros]
                poids, pieces, figurines = (poids or detail.poids_g, pieces or detail.nb_pieces,
                                            figurines or detail.nb_figurines)
        self.cx.execute("""UPDATE annonces SET nature = ?, incomplet = ?, poids_g = ?, nb_pieces = ?,
                           nb_figurines = ?, famille = ? WHERE id = ?""",
                        (analyse.nature, int(incomplet), poids, pieces, figurines,
                         titres.famille_etat(annonce["etat"], annonce["titre"], annonce["description"]), annonce_id))
        self._ranger_numeros(annonce_id, numeros)

    def _reperer_absentes(self, vues: set[int], adresse: str, maintenant: int) -> int:
        """Quand Vinted affiche TOUS les résultats, une annonce absente est partie.

        Il faut deux passages de suite pour conclure : une annonce peut
        manquer une fois sans raison.
        """
        parties = 0
        for annonce in self.lignes("""
                SELECT a.id, a.derniere_vue, a.absente_depuis FROM annonces a
                JOIN annonce_recherches r ON r.annonce_id = a.id
                WHERE r.adresse = ? AND a.statut = 'en_ligne'""", adresse):
            if annonce["id"] in vues:
                continue
            if annonce["absente_depuis"] is None:
                self.cx.execute("UPDATE annonces SET absente_depuis = ? WHERE id = ?", (maintenant, annonce["id"]))
            elif maintenant - annonce["absente_depuis"] >= HEURE:
                self._marquer_partie(annonce["id"], DISPARUE, annonce["derniere_vue"], annonce["absente_depuis"])
                parties += 1
        return parties

    def _marquer_partie(self, annonce_id: int, statut: str, vue_le: int, constat_le: int) -> None:
        # Elle est partie entre les deux dates : on retient le milieu.
        self.cx.execute("UPDATE annonces SET statut = ?, disparue_le = ? WHERE id = ?",
                        (statut, (vue_le + constat_le) // 2, annonce_id))

    def enregistrer_fiche(self, annonce_id: int, fiche: Fiche, maintenant: int) -> None:
        """Range ce que la page de l'annonce a appris (vendeur, date, description…)."""
        with self.cx:
            annonce = self.ligne("SELECT * FROM annonces WHERE id = ?", annonce_id)
            if annonce is None:
                return
            vendeur_id = self._enregistrer_vendeur(fiche.vendeur)
            publiee_le = _deja_passee(fiche.publiee_le, maintenant)
            if maintenant < annonce["derniere_vue"]:
                # Page plus ancienne que notre dernière visite : elle complète, sans rien remplacer.
                self.cx.execute("""
                    UPDATE annonces SET fiche_lue_le = COALESCE(fiche_lue_le, ?), etat = COALESCE(etat, ?),
                        description = COALESCE(description, ?), vendeur_id = COALESCE(vendeur_id, ?),
                        publiee_le = COALESCE(publiee_le, ?) WHERE id = ?""",
                    (maintenant, fiche.etat, fiche.description, vendeur_id, publiee_le, annonce_id))
                self._reanalyser(annonce_id)
                return
            self.cx.execute("""
                UPDATE annonces SET fiche_lue_le = ?, etat = COALESCE(?, etat),
                    description = COALESCE(?, description), vendeur_id = COALESCE(?, vendeur_id),
                    publiee_le = COALESCE(publiee_le, ?), reservee = ? WHERE id = ?""",
                (maintenant, fiche.etat, fiche.description, vendeur_id, publiee_le,
                 int(fiche.reservee), annonce_id))
            if fiche.statut == EN_LIGNE:
                self.cx.execute("""UPDATE annonces SET derniere_vue = ?, statut = 'en_ligne', absente_depuis = NULL,
                                   disparue_le = NULL WHERE id = ?""", (maintenant, annonce_id))
                if fiche.prix and fiche.prix != annonce["prix"]:
                    self.cx.execute("INSERT OR REPLACE INTO prix_vus VALUES (?, ?, ?)",
                                    (annonce_id, maintenant, fiche.prix))
                    self.cx.execute("UPDATE annonces SET prix = ?, prix_total = NULL, baisse_le = ? WHERE id = ?",
                                    (fiche.prix, maintenant if fiche.prix < annonce["prix"] else annonce["baisse_le"],
                                     annonce_id))
            elif annonce["statut"] == EN_LIGNE:
                self._marquer_partie(annonce_id, fiche.statut, annonce["derniere_vue"], maintenant)
            self._reanalyser(annonce_id)

    def fiche_illisible(self, annonce_id: int, maintenant: int) -> None:
        """La page n'a pas été comprise : inutile de la redemander sans cesse."""
        with self.cx:
            self.cx.execute("UPDATE annonces SET fiche_lue_le = ? WHERE id = ?", (maintenant, annonce_id))

    # --- Lectures utiles -----------------------------------------------------

    def annonce(self, annonce_id: int) -> sqlite3.Row | None:
        return self.ligne("SELECT * FROM annonces WHERE id = ?", annonce_id)

    def vendeur(self, vendeur_id: str | None) -> sqlite3.Row | None:
        return self.ligne("SELECT * FROM vendeurs WHERE id = ?", vendeur_id) if vendeur_id else None

    def numeros(self, annonce_id: int) -> list[str]:
        return [l["numero"] for l in
                self.lignes("SELECT numero FROM annonce_sets WHERE annonce_id = ? ORDER BY numero", annonce_id)]

    def purger(self, avant: int) -> int:
        """Oublie les annonces trop anciennes, sauf celles que vous avez achetées."""
        with self.cx:
            retirees = self.cx.execute("""
                DELETE FROM annonces WHERE derniere_vue < ?
                AND id NOT IN (SELECT annonce_id FROM achats WHERE annonce_id IS NOT NULL)""", (avant,)).rowcount
            self.cx.execute("DELETE FROM consultations WHERE faite_le < ?", (avant,))
            self.cx.execute("""DELETE FROM vendeurs WHERE id NOT IN
                               (SELECT vendeur_id FROM annonces WHERE vendeur_id IS NOT NULL)""")
        return retirees
