"""Achats et ventes réels, et bilan de la semaine."""

from __future__ import annotations

import unittest
from datetime import datetime

from briques import achats, alertes, bilan
from briques.achats import ErreurSaisie
from briques.base import Vendeur
from briques.outils import JOUR, bornes_semaine
from briques.prix import Prix
from briques.titres import OCCASION

from .atelier import Essai

FIABLE = Vendeur("7", "claire_b", 64, 4.9)


class AchatsEtVentes(Essai):
    def proposer(self, **quoi) -> achats.Proposition:
        return achats.proposer(self.base, self.cfg, self.horloge(), **quoi)

    def vendre(self, achat: int, prix: float, frais: float = 1, **details) -> int:
        return achats.noter_vente(self.base, self.cfg, achat, round(prix * 100), round(frais * 100), int(self.horloge()),
                                  self.horloge(), **details)

    def gain(self, achat: int) -> int:
        return achats.gain_reel(self.base, self.base.ligne("SELECT * FROM achats WHERE id = ?", achat))

    def test_une_annonce_vue_remplit_l_achat_toute_seule(self):
        self.cote(mediane=89)
        p = self.proposer(annonce_id=self.annonce("LEGO 75257 Faucon Millenium", 45, vendeur=FIABLE))
        self.assertEqual((p.numero, p.famille, p.libelle, p.prix), ("75257", "occasion", "LEGO 75257 Faucon Millenium", 4500))
        self.assertEqual((p.frais, p.mediane, p.conseille), (295 + 450, 8900, 8900))

    def test_un_set_achete_ailleurs(self):
        self.cote(mediane=89)
        p = self.proposer(numero="75257")
        self.assertEqual((p.libelle, p.prix, p.conseille), ("LEGO 75257 Faucon Millenium", None, 8900))

    def test_le_gain_reel(self):
        self.cote(mediane=89)
        achat = achats.noter_achat(self.base, self.proposer(annonce_id=self.annonce(prix=45, vendeur=FIABLE)), int(self.horloge()))
        self.assertEqual(self.gain(achat), -5245)                        # 45,00 + 2,95 + 4,50 : pas encore revendu
        self.vendre(achat, 80)
        self.assertEqual(self.gain(achat), 8000 - 100 - 5245)

    def test_un_lot_se_revend_en_plusieurs_fois(self):
        self.cote("75257", 95)
        self.cote("42115", 230, nom="Sian")
        lot = self.annonce("Lot LEGO 75257 + 42115", 160, vendeur=FIABLE)
        achat = achats.noter_achat(self.base, self.proposer(annonce_id=lot), int(self.horloge()))
        self.vendre(achat, 90, numero="75257", reste=True)
        self.assertIn("revendu en partie", achats.liste(self.base)[0])
        self.vendre(achat, 220, numero="42115")
        # 160 + (0,70 + 8,00) + 8,00 = 176,70 de mise ; 90 - 1 + 220 - 1 = 308 encaissés
        self.assertEqual(self.gain(achat), 30800 - 17670)
        self.assertIn("revendu, gain réel +131,30 €", achats.liste(self.base)[0])
        self.assertEqual(achats.liste(self.base, seulement_en_cours=True), [])

    def test_la_vente_ajuste_le_prix_de_reference(self):
        self.cote(mediane=100)
        achat = achats.noter_achat(self.base, self.proposer(annonce_id=self.annonce(prix=45, vendeur=FIABLE)), int(self.horloge()))
        avant = Prix(self.base, self.cfg.reperage, self.horloge()).reference("75257", OCCASION).prix
        self.vendre(achat, 85)
        apres = Prix(self.base, self.cfg.reperage, self.horloge()).reference("75257", OCCASION)
        self.assertLess(apres.prix, avant)
        self.assertEqual(self.base.ligne("SELECT mediane FROM ventes")["mediane"], 10000)
        # Les affaires suivantes sont jugées sur ce nouveau prix, et l'alerte le dit.
        suivante = self.evaluer(self.annonce(prix=50, vendeur=FIABLE))
        self.assertEqual((suivante.reference.mediane, suivante.reference.nb_ventes), (10000, 1))
        self.assertEqual(suivante.marge.revente, suivante.reference.prix)
        self.assertLess(suivante.marge.revente, 10000)
        self.assertIn("ajusté par 1 vente réelle", alertes.rediger_affaire(suivante, self.base, self.horloge()))

    def test_les_erreurs_de_saisie_sont_refusees(self):
        self.cote(mediane=89)
        annonce = self.annonce(prix=45, vendeur=FIABLE)
        achat = achats.noter_achat(self.base, self.proposer(annonce_id=annonce), int(self.horloge()))
        with self.assertRaisesRegex(ErreurSaisie, "déjà dans vos achats"):
            achats.noter_achat(self.base, self.proposer(annonce_id=annonce), int(self.horloge()))
        for details, attendu in ((dict(prix=0), "supérieur à zéro"), (dict(prix=50, frais=-1), "négatifs")):
            with self.assertRaisesRegex(ErreurSaisie, attendu):
                self.vendre(achat, **details)
        with self.assertRaisesRegex(ErreurSaisie, "plus ancienne que l'achat"):
            achats.noter_vente(self.base, self.cfg, achat, 5000, 0, int(self.horloge() - 10 * JOUR), self.horloge())
        with self.assertRaisesRegex(ErreurSaisie, "je ne trouve pas l'achat"):
            self.vendre(999, 50)
        self.vendre(achat, 80)
        with self.assertRaisesRegex(ErreurSaisie, "déjà entièrement revendu"):
            self.vendre(achat, 80)


class BilanDeLaSemaine(Essai):
    REGLAGES = "[zone A]\nsets = 75257, 42115\nmots_cles = lot lego\n"

    def bilan(self, semaine: str = "2026-S10") -> str:
        return bilan.enregistrer(self.base, self.cfg, semaine, int(self.horloge())).read_text(encoding="utf-8")

    def test_ce_qui_a_ete_repere_achete_et_revendu(self):
        self.marche("75257", 89)
        self.marche("42115", 230, nom="Sian")
        affaire = self.site.publier("LEGO 75257 Faucon", 45, vendeur="claire_b")
        self.site.publier("Lot LEGO 75257 et 42115", 160, vendeur="papa_range")
        self.site.publier("LEGO 75257 neuf", 20, vendeur=self.site.vendeur("promo_flash", 0, None, 3))
        self.site.publier("LEGO 75257 avec boîte", 100, vendeur="paul")
        self.tournee()
        self.tournee(1)
        achat = achats.noter_achat(self.base, achats.proposer(self.base, self.cfg, self.horloge(), affaire), int(self.horloge()))
        self.horloge.avancer(2 * JOUR)
        achats.noter_vente(self.base, self.cfg, achat, 8500, 100, int(self.horloge()), self.horloge())
        texte = self.bilan()
        for morceau in ("# Bilan de la semaine 10, du 02/03/2026 au 08/03/2026", "La semaine n'est pas finie.",
                        "- 1 bonne affaire repérée, 1 lot intéressant, 1 avertissement, 0 vendeur qui brade",
                        "## Avertissements", "1 achat noté (52,45 € dépensés), 1 vente notée (85,00 € encaissés)",
                        "**Gain net réel sur les achats entièrement revendus cette semaine : +31,55 €**",
                        "Vos ventes se font à 96 % du prix médian des annonces (1 vente)", "pages consultées"):
            self.assertIn(morceau, texte)
        self.assertRegex(texte, r"\| 03/03 \| 75257 \| \[LEGO 75257 Faucon\]\(https://\S+\) \| 45,00 € \| 89,00 € \| \+35,55 € \| 72 \| oui \|")

    def test_une_annonce_signalee_deux_fois_compte_une_fois(self):
        self.marche(mediane=100)
        numero = self.site.publier("LEGO 75257", 60, vendeur="claire_b")
        self.tournee()
        self.site.annonces[numero].prix = 5000
        self.tournee(25)
        self.assertEqual(self.alertes.count("BONNE AFFAIRE"), 2)
        texte = self.bilan()
        self.assertIn("1 bonne affaire repérée", texte)
        self.assertIn("| 50,00 € |", texte)

    def test_une_semaine_vide(self):
        texte = self.bilan("2026-S02")
        for morceau in ("0 bonne affaire repérée", "Aucune cette semaine.", "Rien de noté cette semaine.", "Aucune vente notée"):
            self.assertIn(morceau, texte)

    def test_chaque_semaine_ne_compte_que_les_siennes(self):
        self.marche(mediane=100)
        affaire = self.site.publier("LEGO 75257", 60, vendeur="claire_b")
        self.tournee()
        achat = achats.noter_achat(self.base, achats.proposer(self.base, self.cfg, self.horloge(), affaire), int(self.horloge()))
        self.horloge.avancer(7 * JOUR)
        achats.noter_vente(self.base, self.cfg, achat, 9500, 100, int(self.horloge()), self.horloge())
        for semaine, attendus in (("2026-S10", ("1 bonne affaire", "1 achat noté", "0 vente notée")),
                                  ("2026-S11", ("0 bonne affaire", "0 achat noté", "1 vente notée"))):
            for attendu in attendus:
                self.assertIn(attendu, self.bilan(semaine))
        debut, fin = (datetime.fromtimestamp(borne) for borne in bornes_semaine("2026-S10"))
        self.assertEqual((debut, fin), (datetime(2026, 3, 2), datetime(2026, 3, 9)))

    def test_les_arrets_y_figurent(self):
        with self.base.cx:
            self.base.cx.execute("INSERT INTO alertes (genre, cree_le, titre) VALUES ('arret', ?, 'accès refusé (code 403)')",
                                 (int(self.horloge()),))
        self.assertIn("- Arrêt le 03/03/2026 à 10:00 : accès refusé (code 403)", self.bilan())


if __name__ == "__main__":
    unittest.main()
