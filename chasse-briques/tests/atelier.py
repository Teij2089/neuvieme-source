"""Un atelier d'essai : dossier temporaire, faux Vinted, horloge simulée."""

from __future__ import annotations

import random
import shutil
import tempfile
import unittest
from datetime import datetime
from pathlib import Path

from briques import configuration, journal
from briques.affaires import Evaluateur, Evaluation
from briques.base import AnnonceVue, Base, Fiche, Vendeur
from briques.faux_vinted import FauxVinted, Horloge
from briques.outils import JOUR
from briques.tournee import Compte, Tournee
from briques.vinted import Vinted

DEPART = datetime(2026, 3, 3, 10, 0).timestamp()      # un mardi, à 10 h


class Essai(unittest.TestCase):
    """Chaque essai repart d'un dossier vide et d'un site vide."""

    REGLAGES = "[zone Essai]\nsets = 75257\n"

    def setUp(self) -> None:
        self.dossier = Path(tempfile.mkdtemp(prefix="briques-"))
        self.addCleanup(shutil.rmtree, self.dossier, ignore_errors=True)
        self.horloge = Horloge(DEPART)
        self.site = FauxVinted(self.horloge)
        self.base = None
        self.regler(self.REGLAGES)

    def regler(self, texte: str) -> None:
        """Écrit la configuration, et repart d'une base vide."""
        (self.dossier / "configuration.ini").write_text(texte, encoding="utf-8")
        self.cfg = configuration.lire(self.dossier / "configuration.ini")
        if self.base:
            self.base.fermer()
        self.base = Base(":memory:", self.cfg.sets_suivis)
        self.addCleanup(self.base.fermer)

    # --- Sans réseau : des annonces directement dans la base ------------------------

    _suivant = 990_000_100_000

    def annonce(self, titre: str = "LEGO 75257 Faucon Millenium", prix: float = 89, etat: str | None = "Très bon état",
                vendeur: Vendeur | None = None, prix_total: int | None = None, age_jours: float = 0,
                publiee: bool = True, **fiche) -> int:
        """Ajoute une annonce ; avec description=…, sa page est réputée lue."""
        Essai._suivant += 1
        numero, maintenant = Essai._suivant, int(self.horloge())
        vue = AnnonceVue(numero, titre, round(prix * 100), f"https://www.vinted.fr/items/{numero}-x", prix_total, etat,
                         "LEGO", vendeur or Vendeur(str(numero), f"vendeur_{numero}", 40, 4.9),
                         int(maintenant - age_jours * JOUR) if publiee else None)
        self.base.enregistrer([vue], "essai", "essai", "essai", maintenant)
        if fiche:
            self.base.enregistrer_fiche(numero, Fiche(**fiche), maintenant)
        return numero

    def cote(self, numero: str = "75257", mediane: float = 89, nombre: int = 9, etat: str = "Très bon état",
             nom: str = "Faucon Millenium") -> None:
        """Des annonces ordinaires, réparties autour du prix médian voulu."""
        for rang in range(nombre):
            ecart = (rang - (nombre - 1) / 2) / max(nombre - 1, 1)          # de −0,5 à +0,5
            self.annonce(f"LEGO {numero} {nom}", round(mediane * (1 + ecart * 0.2), 2), etat,
                         Vendeur(str(1000 + rang), f"vendeur{rang}", 30 + rang, 4.8), age_jours=10)

    def evaluer(self, annonce: int) -> Evaluation:
        return Evaluateur(self.base, self.cfg, self.horloge()).evaluer(self.base.annonce(annonce))

    # --- Avec le faux Vinted ------------------------------------------------------------

    def marche(self, numero: str = "75257", mediane: float = 89, nombre: int = 9, nom: str = "Faucon Millenium",
               etat: str = "Très bon état") -> list[int]:
        """Peuple le faux site d'annonces ordinaires pour un set."""
        annonces = []
        for rang in range(nombre):
            ecart = (rang - (nombre - 1) / 2) / max(nombre - 1, 1)
            annonces.append(self.site.publier(f"LEGO {numero} {nom}", round(mediane * (1 + ecart * 0.2), 2), etat,
                                              f"vendeur{numero}_{rang}", age_jours=10 + rang))
        return annonces

    def visiteur(self) -> Vinted:
        return Vinted(self.base, self.cfg.rythme, self.site, self.horloge, self.horloge.dormir, random.Random(4))

    def tournee(self, apres_heures: float = 0) -> Compte:
        self.horloge.avancer(apres_heures * 3600)
        log = journal.ouvrir(self.cfg.dossier, ecran=False, horloge=self.horloge)
        try:
            return Tournee(self.base, self.cfg, log, self.visiteur(), self.horloge).faire()
        finally:
            journal.fermer(log)

    def lire(self, nom: str) -> str:
        chemin = self.cfg.dossier / nom
        return chemin.read_text(encoding="utf-8") if chemin.exists() else ""

    @property
    def alertes(self) -> str:
        return self.lire("alertes.md")

    @property
    def journal(self) -> str:
        return self.lire("journal.log")

    def pages_demandees(self) -> list[str]:
        """Ce qui a été demandé au site, robots.txt mis à part."""
        return [adresse for _, adresse in self.site.demandes if "robots" not in adresse]
