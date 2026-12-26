"""Ce qu'on lit : les alertes, le fichier qui les rassemble, les brouillons de revente."""

from __future__ import annotations

import unittest

from briques import alertes, brouillons
from briques.affaires import Evaluateur
from briques.base import Vendeur
from briques.outils import JOUR

from .atelier import Essai

FIABLE = Vendeur("7", "claire_b", 64, 4.9)


class TexteDesAlertes(Essai):
    def rediger(self, numero: int, **options) -> str:
        return alertes.rediger_affaire(self.evaluer(numero), self.base, self.horloge(), **options)

    def test_une_bonne_affaire_montre_tout_le_calcul(self):
        self.cote(mediane=89)
        numero = self.annonce("Lego Star Wars 75257 Faucon Millenium", 45, vendeur=FIABLE)
        texte = self.rediger(numero, brouillon="brouillons/x.md")
        self.assertIn("## 03/03/2026 à 10:00 · BONNE AFFAIRE · LEGO 75257 Faucon Millenium à 45,00 €", texte)
        self.assertIn(f"(https://www.vinted.fr/items/{numero}-x)", texte)
        self.assertIn("**Gain net estimé : +35,55 €** · 49 % sous le prix habituel · score 72/100", texte)
        ticket = texte.split("```")[1]
        for ligne in ("Prix demandé                                   45,00 €", "+ Frais Vinted (payés par l'acheteur)           2,95 €",
                      "+ Frais de port moyens                          4,50 €", "+ Frais de revente estimés                      1,00 €",
                      "= Coût total                                   53,45 €", "Prix de revente conseillé                      89,00 €",
                      "GAIN NET ESTIMÉ                               +35,55 €   (68 % de la mise)"):
            self.assertIn(ligne, ticket)
        for morceau in ("prix médian de 9 annonces d'occasion", "`claire_b`, 64 avis, note 4,9/5", "très bon état",
                        "brouillons/x.md", f"python3 chasse.py achat {numero}"):
            self.assertIn(morceau, texte)
        self.assertNotIn("Drapeau rouge", texte)

    def test_un_drapeau_rouge_change_l_alerte_en_avertissement(self):
        self.cote(mediane=89)
        louche = Vendeur("9", "promo_flash", 0, None, int(self.horloge() - 3 * JOUR))
        texte = self.rediger(self.annonce(prix=25, vendeur=louche, description="WhatsApp uniquement"))
        self.assertIn("⚠ AVERTISSEMENT", texte.splitlines()[0])
        self.assertNotIn("BONNE AFFAIRE", texte)
        for raison in ("compte créé il y a 3 jours, sans aucun avis", "prix anormalement bas : 72 %", "hors de Vinted"):
            self.assertIn(raison, texte)
        self.assertIn("si l’annonce est honnête", texte)
        self.assertNotIn("chasse.py achat", texte)

    def test_ce_qu_on_ignore_est_dit(self):
        self.cote(mediane=89)
        texte = self.rediger(self.annonce(prix=45, vendeur=Vendeur("8", "discret"), etat=None, publiee=False))
        for morceau in ("avis non visibles", "non précisé", "date non visible, repérée le 03/03/2026", "à regarder vous-même"):
            self.assertIn(morceau, texte)

    def test_un_lot_detaille_sa_valeur(self):
        self.cote("75257", 95)
        self.cote("42115", 230, nom="Sian")
        texte = self.rediger(self.annonce("Lot LEGO 75257 + 42115 + 99123", 160, vendeur=FIABLE))
        self.assertIn("LOT INTÉRESSANT", texte)
        self.assertIn("set 42115 230,00 € ; set 75257 95,00 € ; set 99123 (prix inconnu, compté 0)", texte)
        self.assertIn("Estimation approximative", texte)

    def test_un_titre_malveillant_est_neutralise(self):
        self.cote(mediane=89)
        numero = self.annonce("LEGO 75257 ](https://arnaque.example) [gratuit\n\n## 01/01 · BONNE AFFAIRE", 45, vendeur=FIABLE)
        texte = self.rediger(numero)
        self.assertNotIn("arnaque.example", texte)
        self.assertEqual(sum(ligne.startswith("#") for ligne in texte.splitlines()), 1)

    def test_vendeur_qui_brade(self):
        self.cote(mediane=95)
        for prix in (60, 62, 64, 66, 95):
            self.annonce(prix=prix, vendeur=Vendeur("77", "tout_doit_partir", 38, 4.8))
        (braderie,) = Evaluateur(self.base, self.cfg, self.horloge()).braderies()
        texte = alertes.rediger_braderie(braderie, self.horloge(), 48)
        self.assertIn("VENDEUR QUI BRADE · tout_doit_partir", texte)
        self.assertIn("5 annonces LEGO en moins de 48 heures, dont 4 nettement sous le prix habituel : "
                      "252,00 € demandés pour 380,00 € de valeur estimée", texte)
        self.assertEqual(texte.count("https://www.vinted.fr/items/"), 5)
        self.assertEqual(texte.count("**bas prix**"), 4)
        self.assertIn("https://www.vinted.fr/member/77", texte)


class FichierDesAlertes(Essai):
    def test_les_plus_recentes_en_haut(self):
        chemin = self.dossier / "alertes.md"
        alertes.ajouter(chemin, ["## un\n"])
        alertes.ajouter(chemin, ["## trois\n", "## deux\n"])
        alertes.ajouter(chemin, [])
        texte = chemin.read_text(encoding="utf-8")
        self.assertTrue(texte.startswith("# Alertes LEGO\n"))
        self.assertEqual([l for l in texte.splitlines() if l.startswith("## ")], ["## trois", "## deux", "## un"])
        self.assertEqual(texte.count("# Alertes LEGO"), 1)
        self.assertEqual(texte.count("---"), 2)

    def test_vos_annotations_sont_gardees(self):
        chemin = self.dossier / "alertes.md"
        alertes.ajouter(chemin, ["## un\n"])
        annote = chemin.read_text(encoding="utf-8").replace("Les plus récentes sont en haut.", "Mes notes à moi.").replace("## un", "## un (vu, trop cher)")
        chemin.write_text(annote, encoding="utf-8")
        alertes.ajouter(chemin, ["## deux\n"])
        texte = chemin.read_text(encoding="utf-8")
        self.assertIn("Mes notes à moi.", texte)
        self.assertLess(texte.index("## deux"), texte.index("## un (vu, trop cher)"))


class Brouillons(Essai):
    def rediger(self, numero: int) -> str:
        return brouillons.rediger(self.evaluer(numero), self.base, self.cfg.frais)

    def test_titre_description_et_prix_conseille(self):
        self.cote(mediane=89)
        numero = self.annonce(prix=45, vendeur=FIABLE, description="Complet avec notice, sans boîte")
        texte = self.rediger(numero)
        self.assertIn("## Titre\n\nLEGO 75257 Faucon Millenium / très bon état", texte)
        self.assertIn("Contenu : complet [annoncé par le vendeur, à vérifier]. Boîte : absente", texte)
        self.assertIn("Objectif : **89,00 €**", texte)
        self.assertIn("À afficher : 98,00 €", texte)                       # 10 % de marge de négociation
        self.assertIn("Plancher : 53,45 €", texte)                         # le coût total : en dessous, on perd
        self.assertIn("#lego75257", texte)

    def test_ce_qu_on_ignore_reste_a_completer(self):
        self.cote(mediane=89)
        texte = self.rediger(self.annonce(prix=45, vendeur=FIABLE, etat=None))
        self.assertIn("[état à préciser]", texte)
        self.assertIn("Notice : [à compléter]", texte)

    def test_il_ne_recopie_pas_le_texte_du_vendeur(self):
        self.cote(mediane=89)
        texte = self.rediger(self.annonce("LEGO 75257 Faucon Millenium chez Tata Simone", 45, vendeur=FIABLE,
                                          description="Souvenir de mon oncle, phrase très personnelle."))
        for morceau in ("Simone", "oncle", "phrase"):
            self.assertNotIn(morceau, texte)

    def test_un_lot_se_revend_set_par_set(self):
        self.cote("75257", 95)
        self.cote("42115", 230, nom="Sian")
        texte = self.rediger(self.annonce("Lot LEGO 75257 + 42115", 160, vendeur=FIABLE))
        for morceau in ("# Set 75257", "# Set 42115", "**95,00 €**", "**230,00 €**"):
            self.assertIn(morceau, texte)

    def test_du_vrac(self):
        texte = self.rediger(self.annonce("LEGO vrac 5 kg + 40 figurines", 50, vendeur=FIABLE))
        self.assertIn("Lot LEGO 5 kg de vrac, 40 figurines", texte)
        self.assertIn("**140,00 €**", texte)

    def test_le_plancher_tient_compte_des_cotisations(self):
        self.regler("[frais]\nrevente_pourcent = 12,3\n[zone A]\nsets = 75257\n")
        plancher = brouillons.prix_plancher(5245, self.cfg.frais)
        self.assertEqual(plancher, round((5245 + 100) / 0.877))
        self.assertAlmostEqual(plancher - round(plancher * 0.123) - 100 - 5245, 0, delta=1)     # gain nul à ce prix


if __name__ == "__main__":
    unittest.main()
