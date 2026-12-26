"""Une tournée : consulter quelques pages, ranger, repérer, alerter.

L'ordre compte. Les alertes sont écrites avant les tâches de fond, pour
qu'un blocage en cours de route ne fasse perdre aucune affaire déjà vue.
"""

from __future__ import annotations

import fcntl
import logging
import math
import time
from contextlib import contextmanager
from dataclasses import dataclass
from pathlib import Path

from . import alertes, bilan, brouillons
from .affaires import ALERTES, AVERTISSEMENT, SANS_REFERENCE, Evaluateur, Evaluation
from .base import DISPARUE, EN_LIGNE, VENDUE, AnnonceVue, Base, Enregistrement, Fiche
from .configuration import Configuration, Recherche, recherche_reference
from .outils import (HEURE, JOUR, bornes_semaine, date_heure, ecrire_fichier, euros, pluriel, pseudo_sur,
                     semaine_de, texte_sur)
from .pages import (PageBloquee, PageInattendue, PageRecherche, adresse_page, lien_annonce, lire_fiche,
                    lire_recherche)
from .titres import SET
from .vinted import AccesBloque, ErreurReseau, LimiteAtteinte, Vinted

# Comment une tournée se termine (c'est aussi le code de sortie du programme)
TERMINEE, INCIDENT, ARRETEE = 0, 1, 3

PART_RECHERCHES = 0.6             # le reste des pages sert à vérifier les affaires trouvées
REFERENCES_MAX = 2                # par tournée : recherches pour connaître le prix d'un set croisé
LOTS_MAX = 2                      # par tournée : lots dont il faut lire la description
SUIVIS_MAX = 2                    # par tournée : annonces perdues de vue, pour la vitesse de revente
PRIX_UTILE = 1000                 # en dessous de 10 €, les frais mangent le gain : inutile de chercher
ATTENTE_FICHE = 6 * HEURE         # une affaire attend au plus ce temps que son vendeur soit vérifié
PERDUE_DE_VUE = 3 * JOUR
COUPURES_MAX = 2                  # pannes de réseau de suite avant d'abandonner la tournée
INCOMPRISES_MAX = 4               # pages incomprises de suite avant d'abandonner la tournée
INCOMPRISES_ARRET = 8             # et avant de tout arrêter un jour entier
BLOCAGES_ARRET = 3                # blocages de suite avant d'attendre une décision humaine
PAGES_GARDEES = 10
STATUTS = {EN_LIGNE: "en ligne", VENDUE: "vendue", DISPARUE: "retirée"}


class DejaEnCours(Exception):
    """Une autre tournée travaille déjà sur les mêmes fichiers."""


class _FinDesVisites(Exception):
    """Plus aucune page ne doit être demandée pendant cette tournée."""


@contextmanager
def verrou(dossier: Path, nom: str = ".verrou", attendre: bool = False):
    """Une seule tournée à la fois. Le verrou tombe tout seul si le programme s'arrête."""
    dossier.mkdir(parents=True, exist_ok=True)
    with open(dossier / nom, "w") as fichier:
        try:
            fcntl.flock(fichier, fcntl.LOCK_EX if attendre else fcntl.LOCK_EX | fcntl.LOCK_NB)
        except BlockingIOError:
            raise DejaEnCours from None
        yield


def arret_en_cours(base: Base, maintenant: float) -> str | None:
    """Pourquoi l'outil ne doit pas consulter Vinted en ce moment, ou None."""
    raison = base.note("arret_raison", "")
    if base.note("arret_ferme"):
        return f"arrêtée ({raison}). Pour la relancer : python3 chasse.py reprendre"
    fin = base.note("pause_jusqua", 0)
    if maintenant < fin:
        return f"en pause jusqu'au {date_heure(fin)} ({raison})"
    return None


@dataclass
class Compte:
    """Ce qu'une tournée a fait."""
    issue: int = TERMINEE
    pages: int = 0
    vues: int = 0
    nouvelles: int = 0
    parties: int = 0
    affaires: int = 0
    lots: int = 0
    avertissements: int = 0
    vendeurs: int = 0
    en_attente: int = 0

    @property
    def alertes(self) -> int:
        return self.affaires + self.lots + self.avertissements + self.vendeurs

    def ajouter(self, enregistre: Enregistrement) -> None:
        self.vues += enregistre.vues
        self.nouvelles += enregistre.nouvelles
        self.parties += enregistre.parties

    def dire_alertes(self) -> str:
        return ", ".join(pluriel(nombre, un, plusieurs) for nombre, un, plusieurs in (
            (self.affaires, "bonne affaire", "bonnes affaires"), (self.lots, "lot intéressant", "lots intéressants"),
            (self.vendeurs, "vendeur qui brade", "vendeurs qui bradent"),
            (self.avertissements, "avertissement", "avertissements")) if nombre) or "aucune alerte"

    def __str__(self) -> str:
        pages = f"{pluriel(self.pages, 'page consultée', 'pages consultées')}, " if self.pages else ""
        texte = (f"{pages}{pluriel(self.vues, 'annonce vue', 'annonces vues')} dont {pluriel(self.nouvelles, 'nouvelle')} ; "
                 + (f"{pluriel(self.parties, 'annonce partie', 'annonces parties')} ; " if self.parties else "")
                 + self.dire_alertes())
        if self.en_attente:
            texte += (f" ; {pluriel(self.en_attente, 'annonce prometteuse', 'annonces prometteuses')} "
                      "en attente, le temps de vérifier le vendeur")
        return texte


class Tournee:
    def __init__(self, base: Base, configuration: Configuration, journal: logging.Logger,
                 vinted: Vinted | None = None, horloge=time.time):
        self.base, self.cfg, self.journal, self.horloge = base, configuration, journal, horloge
        self.vinted = vinted                    # None : aucune page à demander (importation)
        self.compte = Compte()
        self.visites_finies = vinted is None
        self._coupures = self._incomprises = 0

    @property
    def fichier_alertes(self) -> Path:
        return self.cfg.dossier / "alertes.md"

    # --- Déroulement ------------------------------------------------------------------

    def faire(self) -> Compte:
        arret = arret_en_cours(self.base, self.horloge())
        if arret:
            self.journal.warning("Aucune page demandée : la surveillance est %s", arret)
            self.compte.issue = ARRETEE
            return self.compte
        if self.vinted.pages_restantes() == 0:
            self.journal.info("Limite de %d pages en 24 heures atteinte : la suite plus tard.",
                              self.cfg.rythme.pages_max_par_jour)
            self.visites_finies = True
        self._tant_que_permis(self._chercher, self._verifier, self._chercher_references, self._verifier,
                              self._lire_les_lots, self._verifier)
        self._alerter()
        self._tant_que_permis(self._suivre)
        self._entretenir()
        self.compte.pages = self.vinted.pages
        self.base.noter("derniere_tournee", int(self.horloge()))
        if self.compte.pages or self.compte.alertes:
            self.journal.info("Tournée %s : %s", "interrompue" if self.compte.issue else "finie", self.compte)
        elif not self.visites_finies:
            self.journal.info("Rien à consulter pour l'instant. Prochaine recherche : le %s.",
                              date_heure(self.prochaine_recherche()))
        return self.compte

    def essayer(self) -> tuple[PageRecherche | None, Fiche | None, dict[str, str]]:
        """Une recherche et une annonce, pour contrôler que les pages se lisent bien.

        Rend aussi le texte des pages : mal lues, elles méritent une copie.
        """
        page, fiche, textes = None, None, {}
        try:
            page = self._consulter(self.cfg.recherches[0])
            if page:
                textes["recherche"] = self.vinted.derniere_page
            if page and page.annonces:
                fiche = self._lire_fiche(self.base.annonce(page.annonces[0].id))
            if fiche:
                textes["annonce"] = self.vinted.derniere_page
        except _FinDesVisites:
            pass
        return page, fiche, textes

    def _tant_que_permis(self, *etapes) -> None:
        for etape in etapes:
            if self.visites_finies:
                return
            try:
                etape()
            except _FinDesVisites:
                self.visites_finies = True

    # --- Demander une page, et réagir à ce qui peut arriver --------------------------------

    def _visiter(self, demande, quoi: str):
        """Rend la page lue, ou None si elle est inexploitable."""
        try:
            page = demande()
        except LimiteAtteinte:
            raise _FinDesVisites from None
        except AccesBloque as e:
            self._bloquer(str(e))
            raise _FinDesVisites from None
        except ErreurReseau as e:
            self._coupures += 1
            self.journal.warning("%s : pas de réponse exploitable (%s)", quoi, e)
            if self._coupures >= COUPURES_MAX:
                self.journal.warning("Le réseau ou Vinted ne répond pas : la tournée s'arrête là, "
                                     "la prochaine réessaiera.")
                self.compte.issue = INCIDENT
                raise _FinDesVisites from None
            return None
        except PageInattendue as e:
            self._page_incomprise(e, quoi)
            return None
        self._coupures = self._incomprises = 0
        for note in ("blocages_de_suite", "pages_incomprises"):
            self.base.noter(note, None)
        return page

    def _bloquer(self, raison: str) -> None:
        """Vinted refuse : tout s'arrête, et c'est écrit noir sur blanc."""
        nombre = self.base.note("blocages_de_suite", 0) + 1
        self.base.noter("blocages_de_suite", nombre)
        if nombre >= BLOCAGES_ARRET:
            self.base.noter("arret_ferme", 1)
            self._arreter(raison, f"C'est la {nombre}e fois de suite : la surveillance ne reprendra que si vous le "
                                  "demandez, avec `python3 chasse.py reprendre`.")
        else:
            self._mettre_en_pause(raison)

    def _mettre_en_pause(self, raison: str) -> None:
        fin = int(self.horloge() + self.cfg.rythme.pause_apres_blocage_heures * HEURE)
        self.base.noter("pause_jusqua", fin)
        self._arreter(raison, f"Aucune page ne sera demandée avant le {date_heure(fin)}.")

    def _arreter(self, raison: str, reprise: str) -> None:
        maintenant = int(self.horloge())
        self.base.noter("arret_raison", raison)
        self.journal.error("SURVEILLANCE ARRÊTÉE : %s. %s", raison, reprise.replace("`", ""))
        alertes.ajouter(self.fichier_alertes, [alertes.rediger_arret(raison, maintenant, reprise)])
        with self.base.cx:
            self.base.cx.execute("INSERT INTO alertes (genre, cree_le, titre) VALUES ('arret', ?, ?)",
                                 (maintenant, raison))
        self.compte.issue = ARRETEE

    def _page_incomprise(self, erreur: PageInattendue, quoi: str) -> None:
        self._incomprises += 1
        nombre = self.base.note("pages_incomprises", 0) + 1
        self.base.noter("pages_incomprises", nombre)
        copie = self.garder_page(getattr(erreur, "html", ""), quoi.split()[0].lower())
        self.journal.warning("%s : la page ne ressemble pas à ce qui est attendu (%s). Copie gardée dans %s",
                             quoi, erreur, copie)
        if nombre >= INCOMPRISES_ARRET:
            self._mettre_en_pause(f"{nombre} pages de suite sont incompréhensibles, "
                                  "Vinted a sans doute changé la présentation de son site")
            raise _FinDesVisites
        if self._incomprises >= INCOMPRISES_MAX:
            self.journal.warning("%d pages incomprises de suite : la tournée s'arrête là.", self._incomprises)
            self.compte.issue = INCIDENT
            raise _FinDesVisites

    def garder_page(self, html: str, genre: str) -> Path:
        """Garde la page qui pose problème : elle servira à réparer la lecture."""
        dossier = self.cfg.dossier / "pages_inattendues"
        nom = time.strftime("%Y-%m-%d_%Hh%Mm%S", time.localtime(self.horloge()))
        chemin = dossier / f"{nom}_{genre}.html"
        ecrire_fichier(chemin, html[:3_000_000])
        for ancienne in sorted(dossier.glob("*.html"))[:-PAGES_GARDEES]:
            ancienne.unlink(missing_ok=True)
        return chemin

    # --- Les recherches ---------------------------------------------------------------------

    def recherches_dues(self) -> list[Recherche]:
        """Recherches à refaire, la plus en retard d'abord."""
        return [r for retard, r in self._retards() if retard >= 1]

    def _retards(self) -> list[tuple[float, Recherche]]:
        maintenant = self.horloge()
        passages = {l["adresse"]: l["faite_le"] for l in self.base.lignes("SELECT adresse, faite_le FROM recherches")}
        retards = [(math.inf if passages.get(r.adresse) is None else (maintenant - passages[r.adresse]) / r.revoir, r)
                   for r in self.cfg.recherches]
        return sorted(retards, key=lambda couple: -couple[0])

    def prochaine_recherche(self) -> float:
        """Quand la prochaine recherche sera-t-elle à refaire ?"""
        return self.horloge() + max(0.0, min((1 - retard) * r.revoir for retard, r in self._retards()))

    def _chercher(self) -> None:
        dues = self.recherches_dues()
        part = math.ceil(self.vinted.pages_restantes() * PART_RECHERCHES)
        for rang, recherche in enumerate(dues):
            # Sa part épuisée, une recherche ne prend que les pages dont personne d'autre n'a besoin.
            if rang >= part and self.vinted.pages_restantes() <= len(self._a_verifier()):
                break
            self._consulter(recherche)

    def _consulter(self, recherche: Recherche) -> PageRecherche | None:
        quoi = f"Recherche « {recherche.texte} »"
        page = self._visiter(lambda: self.vinted.rechercher(recherche), quoi)
        maintenant = int(self.horloge())
        if page is None:
            if self._incomprises:                    # comprise ou non, elle a été faite : au tour des autres
                self.base.marquer_passage(recherche.adresse, recherche.texte, recherche.zone, maintenant)
            return None
        enregistre = self.base.enregistrer(page.annonces, recherche.adresse, recherche.texte, recherche.zone,
                                           maintenant, page.complete)
        self.compte.ajouter(enregistre)
        self.journal.info("%s : %s, dont %s%s", quoi, pluriel(enregistre.vues, "annonce"),
                          pluriel(enregistre.nouvelles, "nouvelle"),
                          " (trop de nouveautés pour une seule page : certaines ont pu échapper)" if enregistre.deborde else "")
        self._surveiller_la_lecture(page.annonces, quoi)
        return page

    def _surveiller_la_lecture(self, annonces: list[AnnonceVue], quoi: str) -> None:
        """Une page peut rester lisible en perdant une information utile : on le dit, une fois par jour."""
        if len(annonces) < 8:
            return
        perdues = [nom for nom, champ in (("état", "etat"), ("vendeur", "vendeur"))
                   if all(getattr(a, champ) is None for a in annonces)]
        maintenant = int(self.horloge())
        if perdues and maintenant - self.base.note("lecture_partielle_le", 0) > JOUR:
            self.base.noter("lecture_partielle_le", maintenant)
            self.journal.warning("%s : les annonces n'indiquent plus leur %s. La page a peut-être changé ; "
                                 "l'outil continue avec le reste.", quoi, " ni leur ".join(perdues))

    def _chercher_references(self) -> None:
        """Un set croisé dans un thème, au prix habituel inconnu : on cherche son prix."""
        maintenant = int(self.horloge())
        numeros: dict[str, int] = {}
        for evaluation in self._evaluateur().evaluer_tout():
            annonce = evaluation.annonce
            if evaluation.verdict == SANS_REFERENCE and annonce["nature"] == SET and not annonce["incomplet"]:
                numero = evaluation.numeros[0]
                numeros[numero] = max(numeros.get(numero, 0), annonce["prix"])
        faites = 0
        for numero, prix in sorted(numeros.items(), key=lambda n: -n[1]):
            if faites >= REFERENCES_MAX or prix < PRIX_UTILE:
                break
            recherche = recherche_reference(numero, self.cfg.rythme.categorie)
            derniere = self.base.valeur("SELECT faite_le FROM recherches WHERE adresse = ?", recherche.adresse)
            if derniere is not None and maintenant - derniere < recherche.revoir:
                continue
            self._consulter(recherche)
            faites += 1

    # --- Les fiches d'annonce -----------------------------------------------------------------

    def _evaluateur(self) -> Evaluateur:
        return Evaluateur(self.base, self.cfg, self.horloge())

    def _lire_fiche(self, annonce) -> Fiche | None:
        quoi = f"Annonce {annonce['id']}"
        fiche = self._visiter(lambda: self.vinted.fiche(annonce["id"], annonce["lien"]), quoi)
        maintenant = int(self.horloge())
        if fiche is None:
            if self._incomprises:
                self.base.fiche_illisible(annonce["id"], maintenant)
            return None
        self.base.enregistrer_fiche(annonce["id"], fiche, maintenant)
        vendeur = fiche.vendeur
        avis = "avis non visibles" if vendeur is None or vendeur.nb_avis is None else f"{vendeur.nb_avis} avis"
        self.journal.info("%s : %s, vendeur %s, %s", quoi, STATUTS[fiche.statut],
                          pseudo_sur(vendeur.pseudo if vendeur else None), avis)
        return fiche

    def _a_verifier(self) -> list:
        """Annonces prometteuses dont il faut ouvrir la page : les meilleures d'abord."""
        if not self.cfg.rythme.lire_fiches:
            return []
        evaluateur = self._evaluateur()
        promesses = [e for e in evaluateur.evaluer_tout() if evaluateur.merite_une_fiche(e)]
        promesses.sort(key=lambda e: (-e.score_brut, -e.marge.gain))
        annonces = [e.annonce for e in promesses]
        # Un vendeur qui brade : une seule de ses pages suffit pour lire ses avis.
        for braderie in evaluateur.braderies():
            siennes = [e.annonce for e in braderie.annonces]
            if braderie.vendeur["nb_avis"] is None and all(a["fiche_lue_le"] is None for a in siennes):
                if not {a["id"] for a in siennes} & {a["id"] for a in annonces}:
                    annonces.insert(0, siennes[0])
        return annonces

    def _verifier(self) -> None:
        for annonce in self._a_verifier():
            self._lire_fiche(annonce)

    def _lire_les_lots(self) -> None:
        """Un lot au titre vague (« lot lego ») : sa description dit parfois ce qu'il contient."""
        if not self.cfg.rythme.lire_fiches:
            return
        vagues = [e.annonce for e in self._evaluateur().evaluer_tout()
                  if e.en_lot and e.verdict == SANS_REFERENCE and e.annonce["fiche_lue_le"] is None
                  and e.annonce["prix"] >= PRIX_UTILE]
        for annonce in vagues[:LOTS_MAX]:
            self._lire_fiche(annonce)

    def _suivre(self) -> None:
        """Que deviennent les annonces perdues de vue ? C'est ce qui donne la vitesse de revente."""
        maintenant = self.horloge()
        candidates = self.base.lignes("""
            SELECT a.id, a.lien, s.numero FROM annonces a JOIN annonce_sets s ON s.annonce_id = a.id
            WHERE a.statut = ? AND a.nature = ? AND a.derniere_vue BETWEEN ? AND ?
            ORDER BY a.derniere_vue""",
            EN_LIGNE, SET, int(maintenant - 60 * JOUR), int(maintenant - PERDUE_DE_VUE))
        suivis = self.cfg.sets_suivis
        candidates.sort(key=lambda a: a["numero"] not in suivis)
        for annonce in candidates[:SUIVIS_MAX]:
            self._lire_fiche(annonce)

    # --- Les alertes ----------------------------------------------------------------------------

    def _attend_sa_fiche(self, annonce) -> bool:
        """La page de l'annonce n'a pas pu être lue : la prochaine tournée s'en chargera.

        On n'attend pas si aucune prochaine lecture n'est prévue (blocage,
        importation), ni trop longtemps : l'alerte part alors « non vérifiée ».
        """
        return (self.cfg.rythme.lire_fiches and self.vinted is not None and self.compte.issue != ARRETEE
                and annonce["fiche_lue_le"] is None
                and self.horloge() - max(annonce["premiere_vue"], annonce["baisse_le"] or 0) < ATTENTE_FICHE)

    def _alerter(self) -> None:
        maintenant = int(self.horloge())
        evaluateur = self._evaluateur()
        retenues = []
        for evaluation in evaluateur.evaluer_tout():
            if evaluation.verdict in ALERTES:
                if self._attend_sa_fiche(evaluation.annonce):
                    self.compte.en_attente += 1
                else:
                    retenues.append(evaluation)
        retenues.sort(key=lambda e: (e.verdict == AVERTISSEMENT, -e.score, -e.marge.gain))
        # Un vendeur qui brade passe en tête : son alerte rassemble toutes ses annonces.
        braderies = [b for b in evaluateur.braderies()
                     if b.vendeur["nb_avis"] is not None or not all(self._attend_sa_fiche(e.annonce) for e in b.annonces)]
        blocs, lignes = [], []
        for braderie in braderies:
            blocs.append(alertes.rediger_braderie(braderie, maintenant, self.cfg.vendeur_qui_brade.periode_heures))
            lignes.append(("vendeur", maintenant, None, braderie.vendeur["id"], pseudo_sur(braderie.vendeur["pseudo"]),
                           None, None, None, None, None, None))
        for evaluation in retenues:
            blocs.append(self._bloc(evaluation, maintenant))
            lignes.append(self._ligne(evaluation, maintenant))
        # Le fichier d'abord, la base ensuite : au pire une alerte est répétée, jamais perdue.
        alertes.ajouter(self.fichier_alertes, blocs)
        with self.base.cx:
            self.base.cx.executemany("""
                INSERT INTO alertes (genre, cree_le, annonce_id, vendeur_id, titre, numeros, prix, reference,
                                     gain, score, lien) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)""", lignes)
        self._compter(braderies, retenues)

    def _bloc(self, evaluation: Evaluation, maintenant: int) -> str:
        brouillon = None
        if evaluation.verdict != AVERTISSEMENT:
            chemin = brouillons.enregistrer(evaluation, self.base, self.cfg.frais, self.cfg.dossier)
            brouillon = str(chemin.relative_to(self.cfg.dossier))
        deja = self.base.valeur("SELECT MIN(prix) FROM alertes WHERE annonce_id = ?", evaluation.annonce["id"])
        return alertes.rediger_affaire(evaluation, self.base, maintenant, brouillon, deja)

    @staticmethod
    def _ligne(evaluation: Evaluation, maintenant: int) -> tuple:
        annonce, marge = evaluation.annonce, evaluation.marge
        genre = ("avertissement" if evaluation.verdict == AVERTISSEMENT else "lot" if evaluation.en_lot else "affaire")
        return (genre, maintenant, annonce["id"], annonce["vendeur_id"], annonce["titre"], ", ".join(evaluation.numeros),
                annonce["prix"], marge.revente, marge.gain, evaluation.score, annonce["lien"])

    def _compter(self, braderies, retenues: list[Evaluation]) -> None:
        for braderie in braderies:
            self.compte.vendeurs += 1
            self.journal.info("ALERTE · vendeur qui brade : %s, %s à bas prix", pseudo_sur(braderie.vendeur["pseudo"]),
                              pluriel(len(braderie.basses), "annonce"))
        for e in retenues:
            quoi = f"{texte_sur(e.annonce['titre'], 60)} à {euros(e.annonce['prix'])}"
            gain = f"gain net estimé {euros(e.marge.gain, signe=True)}, score {e.score}"
            if e.verdict == AVERTISSEMENT:
                self.compte.avertissements += 1
                self.journal.info("AVERTISSEMENT · %s : %s", quoi, " ; ".join(s.texte for s in e.drapeaux_rouges))
            elif e.en_lot:
                self.compte.lots += 1
                self.journal.info("ALERTE · lot : %s, %s", quoi, gain)
            else:
                self.compte.affaires += 1
                self.journal.info("ALERTE · bonne affaire : %s, %s", quoi, gain)

    # --- Entretien --------------------------------------------------------------------------------

    def _entretenir(self) -> None:
        """Le bilan de la semaine passée, et le ménage dans les vieilles annonces."""
        maintenant = int(self.horloge())
        semaine = semaine_de(maintenant - 7 * JOUR)
        debut, fin = bornes_semaine(semaine)
        if self.base.note("dernier_bilan") != semaine and self.base.valeur(
                "SELECT 1 FROM consultations WHERE faite_le >= ? AND faite_le < ?", debut, fin):
            chemin = bilan.enregistrer(self.base, self.cfg, semaine, maintenant)
            self.base.noter("dernier_bilan", semaine)
            self.journal.info("Bilan de la semaine passée : %s", chemin)
        if maintenant - self.base.note("menage_le", 0) > JOUR:
            self.base.noter("menage_le", maintenant)
            retirees = self.base.purger(maintenant - self.cfg.fichiers.conservation_jours * JOUR)
            if retirees:
                self.journal.info("Ménage : %s", pluriel(retirees, "vieille annonce oubliée", "vieilles annonces oubliées"))

    # --- Pages enregistrées à la main ----------------------------------------------------------------

    def importer(self, chemins: list[Path]) -> Compte:
        """Analyse des pages Vinted que vous avez enregistrées depuis votre navigateur."""
        for chemin in chemins:
            quoi = f"Fichier {chemin.name}"
            try:
                # Une page dit ce qui était vrai quand vous l'avez enregistrée, pas maintenant.
                vue_le = int(min(self.horloge(), chemin.stat().st_mtime))
                self._importer_page(chemin.read_text(encoding="utf-8", errors="replace"), quoi, vue_le)
            except OSError as e:
                self.journal.warning("%s : impossible à lire (%s)", quoi, e.strerror)
                self.compte.issue = INCIDENT
            except PageBloquee:
                self.journal.warning("%s : c'est une page de contrôle anti-robot, pas une page d'annonces.", quoi)
                self.compte.issue = INCIDENT
            except PageInattendue as e:
                self.journal.warning("%s : ce n'est pas une page Vinted que je sais lire (%s).", quoi, e)
                self.compte.issue = INCIDENT
        self._alerter()
        self.journal.info("Importation finie : %s", self.compte)
        return self.compte

    def _importer_page(self, html: str, quoi: str, vue_le: int) -> None:
        numero = adresse_page(html)
        if numero:                                    # la page d'une seule annonce
            fiche = lire_fiche(html, numero, vue_le)
            if self.base.annonce(numero) is None:
                if not fiche.titre or not fiche.prix:
                    raise PageInattendue("titre ou prix introuvable")
                vue = AnnonceVue(numero, fiche.titre, fiche.prix, lien_annonce(numero), etat=fiche.etat,
                                 vendeur=fiche.vendeur, publiee_le=fiche.publiee_le)
                self._ranger_importees([vue], vue_le)
            self.base.enregistrer_fiche(numero, fiche, vue_le)
            self.journal.info("%s : page de l'annonce %d", quoi, numero)
            return
        enregistre = self._ranger_importees(lire_recherche(html).annonces, vue_le)
        self.journal.info("%s : %s, dont %s", quoi, pluriel(enregistre.vues, "annonce"),
                          pluriel(enregistre.nouvelles, "nouvelle"))

    def _ranger_importees(self, annonces: list[AnnonceVue], vue_le: int) -> Enregistrement:
        enregistre = self.base.enregistrer(annonces, "importation", "page importée", "importation", vue_le,
                                           par_date=False)
        self.compte.ajouter(enregistre)
        return enregistre
