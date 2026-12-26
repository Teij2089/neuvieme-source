"""Des tournées complètes sur le faux Vinted : du repérage à l'alerte, et tous les arrêts."""

from __future__ import annotations

import json
import os
import random
import unittest
from datetime import datetime
from types import SimpleNamespace
from unittest import mock

from briques import journal, tournee
from briques.faux_vinted import PAGE_CONTROLE, PAGE_ETRANGE
from briques.outils import HEURE, JOUR
from briques.prix import Prix
from briques.tournee import ARRETEE, INCIDENT, TERMINEE, Tournee, arret_en_cours
from briques.vinted import ErreurReseau, Reponse

from .atelier import Essai

REFUS = Reponse(403, "", PAGE_CONTROLE)
ETRANGE = Reponse(200, "", PAGE_ETRANGE)
COUPURE = ErreurReseau("délai dépassé")


class DuReperageALAlerte(Essai):
    def test_le_scenario_complet(self):
        self.marche(mediane=89)
        premiere = self.tournee()
        self.assertEqual((premiere.issue, premiere.vues, premiere.nouvelles, premiere.alertes), (TERMINEE, 9, 9, 0))
        self.assertEqual(self.alertes, "")

        self.site.publier("LEGO 75257 complet", 45, "Très bon état", self.site.vendeur("claire_b", 64), "Complet, avec notice")
        self.site.publier("Notice LEGO 75257", 8, "Bon état")
        self.site.publier("LEGO 75257 au prix normal", 89, "Bon état")
        seconde = self.tournee(apres_heures=25)
        self.assertEqual((seconde.nouvelles, seconde.affaires, seconde.avertissements), (3, 1, 0))
        self.assertEqual(self.alertes.count("\n## "), 1)
        self.assertIn("BONNE AFFAIRE · LEGO 75257 Faucon Millenium à 45,00 €", self.alertes)
        self.assertIn("GAIN NET ESTIMÉ                               +35,55 €", self.alertes)
        self.assertIn("`claire_b`, 64 avis", self.alertes)                 # la page de l'annonce a été lue avant d'alerter
        self.assertEqual(len(list((self.cfg.dossier / "brouillons").iterdir())), 1)
        ligne = self.base.ligne("SELECT * FROM alertes")
        self.assertEqual((ligne["genre"], ligne["prix"], ligne["reference"], ligne["gain"]), ("affaire", 4500, 8900, 3555))
        self.assertIn("bonne affaire", self.journal)

    def test_une_affaire_n_est_signalee_qu_une_fois_sauf_nette_baisse(self):
        self.marche(mediane=100)
        numero = self.site.publier("LEGO 75257", 60, vendeur="claire_b")
        self.assertEqual(self.tournee().affaires, 1)
        self.assertEqual(self.tournee(25).affaires, 0)
        self.site.annonces[numero].prix = 5900
        self.assertEqual(self.tournee(25).affaires, 0)                    # un euro de moins : rien de neuf
        self.site.annonces[numero].prix = 5000
        self.assertEqual(self.tournee(25).affaires, 1)
        self.assertIn("Prix baissé : 60,00 € auparavant", self.alertes)

    def test_un_arnaqueur_donne_un_avertissement(self):
        self.marche(mediane=100)
        self.site.publier("LEGO 75257 neuf", 25, vendeur=self.site.vendeur("promo_flash", 0, None, 3), description="WhatsApp")
        compte = self.tournee()
        self.assertEqual((compte.affaires, compte.avertissements), (0, 1))
        self.assertIn("⚠ AVERTISSEMENT", self.alertes)
        self.assertFalse((self.cfg.dossier / "brouillons").exists())

    def test_radar_a_lots(self):
        self.regler("[zone A]\nsets = 75257, 42115\nmots_cles = lot lego\n")
        self.marche("75257", 95)
        self.marche("42115", 230, nom="Sian")
        self.site.publier("Lot LEGO 75257 et 42115", 160, vendeur="papa_range")
        self.site.publier("Gros lot LEGO", 150, vendeur="mamie", description="Le 75257 et le 42115, complets")
        self.assertEqual(self.tournee().lots, 2)
        self.assertEqual(self.alertes.count("LOT INTÉRESSANT"), 2)
        self.assertEqual(self.alertes.count("325,00 €"), 2)

    def test_vendeur_qui_brade(self):
        self.regler("[zone A]\nsets = 75257, 42115\n")
        self.marche("75257", 95)
        self.marche("42115", 230, nom="Sian")
        self.tournee()
        vendeur = self.site.vendeur("tout_doit_partir", 38)
        for titre, prix in (("LEGO 75257", 72), ("LEGO 75257", 74), ("LEGO 42115", 170), ("LEGO 42115", 175), ("LEGO 42115", 229)):
            self.site.publier(titre, prix, vendeur=vendeur)
        compte = self.tournee(25)
        self.assertEqual((compte.vendeurs, compte.affaires), (1, 0))      # aucune n'est à -30 %, mais l'ensemble compte
        self.assertIn("VENDEUR QUI BRADE · tout_doit_partir", self.alertes)
        self.assertIn("5 annonces LEGO en moins de 48 heures, dont 4 nettement sous", self.alertes)
        self.assertEqual(self.tournee(3).vendeurs, 0)

    def test_un_set_croise_dans_un_theme_est_compare_a_son_vrai_prix(self):
        self.regler("[zone A]\nthemes = star wars\n")
        for rang in range(8):
            self.site.publier(f"LEGO 75331 Razor Crest n{rang}", 400 + rang, vendeur=f"v{rang}", age_jours=5)
        self.site.publier("LEGO Star Wars 75331 Razor Crest", 220, vendeur="claire_b")
        compte = self.tournee()
        self.assertTrue(any("75331" in page for page in self.pages_demandees()))
        self.assertEqual(compte.affaires, 1)
        self.assertEqual(self.base.ligne("SELECT reference FROM alertes")["reference"], 40350)

    def test_le_seuil_d_alerte_du_fichier_de_reglages_compte(self):
        self.regler("[reperage]\nseuil_alerte = 95\n[zone A]\nsets = 75257\n")
        self.marche(mediane=100)
        self.site.publier("LEGO 75257", 60, vendeur="claire_b")
        self.assertEqual(self.tournee().alertes, 0)

    def test_la_vitesse_de_revente_vient_des_annonces_qui_partent(self):
        annonces = self.marche(mediane=100)
        self.tournee()
        for jour in range(6):
            self.site.annonces[annonces[jour]].statut = "vendue"
            self.tournee(24.5)
        self.tournee(24.5)
        self.tournee(24.5)
        self.assertGreaterEqual(self.base.valeur("SELECT COUNT(*) FROM annonces WHERE statut != 'en_ligne'"), 5)
        self.site.publier("LEGO 75257", 60, vendeur="claire_b")
        self.tournee(24.5)
        self.assertRegex(self.alertes, r"la moitié des annonces partent en \d jours")

    def test_une_annonce_perdue_de_vue_est_verifiee(self):
        self.marche(nombre=5)
        for rang in range(95):
            self.site.publier("LEGO 75257 Faucon", 89, vendeur=f"w{rang}", age_jours=9 - rang / 20)
        self.tournee()
        for rang in range(20):                                            # les nouvelles repoussent les plus anciennes hors de la page
            self.site.publier("LEGO 75257 Faucon", 89, vendeur=f"x{rang}")
        ancienne = next(n for n in self.site.annonces if self.base.annonce(n))
        self.site.annonces[ancienne].statut = "vendue"
        for _ in range(12):
            self.tournee(24.5)
        self.assertEqual(self.base.annonce(ancienne)["statut"], "vendue")


class EconomieDePages(Essai):
    REGLAGES = "[rythme]\npages_max_par_tournee = 5\n[zone A]\nsets = 75257, 42115, 10294, 10276, 21318, 76405, 75192\n"

    def test_le_nombre_de_pages_est_respecte(self):
        self.marche()
        self.assertEqual(self.tournee().pages, 5)                         # robots.txt compris
        self.assertEqual(self.tournee(1).pages, 3)                        # le reste, puis plus rien avant 24 h
        compte = self.tournee(1)
        self.assertEqual((compte.pages, compte.issue), (0, TERMINEE))
        self.assertIn("Rien à consulter pour l'instant. Prochaine recherche : le 04/03/2026", self.journal)

    def test_les_recherches_les_plus_en_retard_passent_d_abord(self):
        self.tournee()
        self.tournee(1)
        self.site.demandes.clear()
        self.tournee(30)
        self.assertIn("75257", self.pages_demandees()[0])

    def test_des_pages_sont_gardees_pour_verifier_les_affaires(self):
        self.marche()
        self.site.publier("LEGO 75257", 45, vendeur="claire_b")
        self.site.publier("LEGO 75257", 46, vendeur="paul")
        compte = self.tournee()
        self.assertEqual(sum("/items/" in p for p in self.pages_demandees()), 1)
        self.assertEqual((compte.affaires, compte.en_attente), (1, 1))    # l'autre attend son tour
        self.assertEqual(self.tournee(1).affaires, 1)

    def test_une_affaire_n_attend_pas_indefiniment(self):
        self.marche()
        self.site.publier("LEGO 75257", 45, vendeur="claire_b")
        self.cfg.rythme.pages_max_par_tournee = 2                          # robots.txt et une recherche : plus rien pour vérifier
        self.assertEqual(self.tournee().en_attente, 1)
        self.cfg.rythme.pages_max_par_jour = 1
        self.assertEqual(self.tournee(1).affaires, 0)
        self.assertEqual(self.tournee(6).affaires, 1)
        self.assertIn("avis non visibles", self.alertes)

    def test_sans_lecture_des_fiches_l_alerte_part_aussitot(self):
        self.regler("[rythme]\nlire_fiches = non\n[zone A]\nsets = 75257\n")
        self.marche()
        self.site.publier("LEGO 75257", 45, vendeur="claire_b")
        self.assertEqual(self.tournee().affaires, 1)
        self.assertFalse(any("/items/" in p for p in self.pages_demandees()))

    def test_limite_quotidienne(self):
        self.cfg.rythme.pages_max_par_jour = 4
        self.assertEqual(self.tournee().pages, 4)
        self.assertEqual(self.tournee(1).pages, 0)
        self.assertIn("Limite de 4 pages en 24 heures atteinte", self.journal)


class Blocages(Essai):
    REGLAGES = "[zone A]\nsets = 75257, 42115, 10294\n"

    def test_un_refus_arrete_tout_et_c_est_ecrit(self):
        self.tournee()
        self.site.imprevus.append(REFUS)
        nombre = len(self.site.demandes)
        compte = self.tournee(25)
        self.assertEqual((compte.issue, len(self.site.demandes) - nombre), (ARRETEE, 1))
        self.assertIn("ERREUR     SURVEILLANCE ARRÊTÉE : accès refusé (code 403). Aucune page ne sera demandée avant le", self.journal)
        self.assertIn("SURVEILLANCE ARRÊTÉE", self.alertes)
        self.assertEqual(self.base.valeur("SELECT genre FROM alertes"), "arret")

    def test_l_outil_n_insiste_pas_puis_reprend_le_lendemain(self):
        self.site.imprevus.append(REFUS)
        self.tournee()
        nombre = len(self.site.demandes)
        for _ in range(23):
            self.assertEqual(self.tournee(1).issue, ARRETEE)
        self.assertEqual(len(self.site.demandes), nombre)
        self.marche()
        self.assertEqual(self.tournee(1.1).issue, TERMINEE)
        self.assertGreater(len(self.site.demandes), nombre)

    def test_un_refus_en_cours_de_route_ne_perd_pas_les_affaires_deja_vues(self):
        self.marche()
        self.site.publier("LEGO 75257", 45, vendeur="claire_b")
        self.site.imprevus.extend([None, None, REFUS])                    # robots.txt, la première recherche, puis le refus
        compte = self.tournee()
        self.assertEqual((compte.issue, compte.affaires), (ARRETEE, 1))
        self.assertIn("avis non visibles", self.alertes)                  # signalée, mais « non vérifiée »
        self.assertLess(self.alertes.index("BONNE AFFAIRE"), self.alertes.index("SURVEILLANCE ARRÊTÉE"))

    def test_trois_refus_de_suite_demandent_une_decision_humaine(self):
        for _ in range(3):
            self.site.imprevus.append(REFUS)
            self.assertEqual(self.tournee(25).issue, ARRETEE)
        self.assertIn("reprendre", arret_en_cours(self.base, self.horloge()))
        nombre = len(self.site.demandes)
        self.assertEqual(self.tournee(24 * 60).issue, ARRETEE)            # deux mois plus tard, toujours rien
        self.assertEqual(len(self.site.demandes), nombre)

    def test_une_page_reussie_remet_le_compteur_a_zero(self):
        for _ in range(5):
            self.site.imprevus.append(REFUS)
            self.assertEqual(self.tournee(25).issue, ARRETEE)
            self.assertEqual(self.tournee(25).issue, TERMINEE)
        self.assertIsNone(self.base.note("arret_ferme"))


class PagesInattendues(Essai):
    REGLAGES = "[zone A]\nsets = 75257, 42115, 10294, 10276, 21318, 76405\n"

    def test_une_page_etrange_est_signalee_et_gardee(self):
        self.marche()
        self.site.imprevus.extend([None, ETRANGE])
        compte = self.tournee()
        self.assertEqual((compte.issue, compte.vues), (TERMINEE, 0))
        self.assertIn("ATTENTION  Recherche « lego 75257 » : la page ne ressemble pas à ce qui est attendu", self.journal)
        (copie,) = (self.cfg.dossier / "pages_inattendues").iterdir()
        self.assertEqual(copie.read_text(encoding="utf-8"), PAGE_ETRANGE)
        self.assertEqual(self.tournee(25).vues, 9)                        # la suite se passe bien

    def test_quatre_de_suite_arretent_la_tournee_et_huit_la_surveillance(self):
        self.regler("[zone A]\nsets = " + ", ".join(str(n) for n in range(75300, 75312)))
        self.site.imprevus.extend([None] + [ETRANGE] * 20)                # robots.txt d'abord
        self.assertEqual((self.tournee().issue, 20 - len(self.site.imprevus)), (INCIDENT, 4))
        self.assertEqual((self.tournee(1).issue, 20 - len(self.site.imprevus)), (ARRETEE, 8))
        self.assertIn("Vinted a sans doute changé la présentation de son site", self.alertes)
        self.assertEqual(self.tournee(1).pages, 0)

    def test_les_copies_ne_s_accumulent_pas(self):
        for _ in range(8):
            self.site.imprevus.extend([None, ETRANGE, None, ETRANGE] if not self.site.demandes else [ETRANGE, None, ETRANGE])
            self.tournee(25)
        self.assertLessEqual(len(list((self.cfg.dossier / "pages_inattendues").iterdir())), 10)

    def test_des_donnees_deformees_ne_font_jamais_planter_une_tournee(self):
        """Dans chaque page, des valeurs prises au hasard deviennent absurdes."""
        hasard = random.Random(5)
        absurdes = [None, True, -1, 1.5, float("inf"), 10**30, "", "x", "9" * 40, [], {}, "9999-12-31T23:59:59Z", "$undefined"]

        def deformer(valeur):
            if hasard.random() < 0.03:
                return hasard.choice(absurdes)
            if isinstance(valeur, dict):
                return {cle: deformer(v) for cle, v in valeur.items()}
            return [deformer(v) for v in valeur] if isinstance(valeur, list) else valeur

        self.marche()
        self.marche("10294", 450, nom="Titanic")
        for prix in (45, 40, 30, 20):
            self.site.publier("LEGO 75257", prix, vendeur="vide_grenier")
        deforme = SimpleNamespace(dumps=lambda valeur, **options: json.dumps(deformer(valeur), **options))
        vues = alertes = 0
        with mock.patch("briques.faux_vinted.json", deforme):
            for _ in range(40):
                compte = self.tournee(25)
                vues, alertes = vues + compte.vues, alertes + compte.alertes
        self.assertGreater(vues, 200)
        self.assertGreater(alertes, 0)

    def test_une_information_qui_disparait_est_signalee_une_fois(self):
        self.marche()
        for annonce in self.site.annonces.values():
            annonce.etat = None
        self.tournee()
        self.assertEqual(self.journal.count("n'indiquent plus leur état"), 1)
        self.tournee(12)
        self.assertEqual(self.journal.count("n'indiquent plus leur état"), 1)


class Pannes(Essai):
    REGLAGES = "[zone A]\nsets = 75257, 42115, 10294, 10276, 21318, 76405\n"

    def test_une_coupure_isolee_ne_gene_pas(self):
        self.site.imprevus.extend([None, COUPURE])
        self.assertEqual(self.tournee().issue, TERMINEE)
        self.assertIn("délai dépassé", self.journal)

    def test_deux_coupures_de_suite_remettent_a_plus_tard(self):
        self.site.imprevus.extend([None, COUPURE, Reponse(502)])
        compte = self.tournee()
        self.assertEqual((compte.issue, compte.pages), (INCIDENT, 3))
        self.assertIsNone(arret_en_cours(self.base, self.horloge()))
        self.assertEqual(self.tournee(1).issue, TERMINEE)

    def test_une_alerte_ecrite_mais_pas_notee_est_repetee_plutot_que_perdue(self):
        self.marche()
        self.site.publier("LEGO 75257", 45, vendeur="claire_b")
        with self.base.cx:
            self.base.cx.execute("""CREATE TRIGGER panne BEFORE INSERT ON alertes
                                    BEGIN SELECT RAISE(ABORT, 'disque plein'); END""")
        with self.assertRaisesRegex(Exception, "disque plein"):
            self.tournee()
        self.base.cx.execute("DROP TRIGGER panne")
        self.assertEqual(self.tournee(1).affaires, 1)
        self.assertEqual(self.alertes.count("BONNE AFFAIRE"), 2)


class Importation(Essai):
    """Le plan B : des pages enregistrées à la main depuis un navigateur."""

    def importer(self, *pages: tuple[str, str]):
        fichiers = []
        for nom, contenu in pages:
            fichier = self.dossier / nom
            fichier.write_text(contenu, encoding="utf-8")
            os.utime(fichier, (self.horloge(), self.horloge()))
            fichiers.append(fichier)
        log = journal.ouvrir(self.cfg.dossier, ecran=False, horloge=self.horloge)
        self.addCleanup(journal.fermer, log)
        return Tournee(self.base, self.cfg, log, None, self.horloge).importer(fichiers)

    def test_une_page_de_recherche_donne_des_alertes_sans_reseau(self):
        self.marche()
        self.site.publier("LEGO 75257", 45, vendeur="claire_b")
        compte = self.importer(("recherche.html", self.site.page_recherche({"search_text": "lego"})))
        self.assertEqual((compte.issue, compte.vues, compte.affaires, compte.pages), (TERMINEE, 10, 1, 0))
        self.assertEqual(self.site.demandes, [])

    def test_la_page_de_l_annonce_peut_ensuite_reveler_un_danger(self):
        self.marche()
        numero = self.site.publier("LEGO 75257", 45, vendeur=self.site.vendeur("promo_flash", 0, None, 2))
        self.importer(("recherche.html", self.site.page_recherche({"search_text": "lego"})))
        self.assertEqual(self.alertes.count("BONNE AFFAIRE"), 1)
        self.horloge.avancer(600)
        compte = self.importer(("annonce.html", self.site.page_annonce(self.site.annonces[numero])))
        self.assertEqual((compte.affaires, compte.avertissements), (0, 1))
        self.assertIn("compte créé il y a 2 jours", self.alertes)

    def test_la_page_de_l_annonce_enregistree_avant_la_recherche_compte_aussi(self):
        self.marche()
        numero = self.site.publier("LEGO 75257", 45, vendeur=self.site.vendeur("promo_flash", 0, None, 2), description="Vite !")
        annonce = self.dossier / "annonce.html"
        annonce.write_text(self.site.page_annonce(self.site.annonces[numero]), encoding="utf-8")
        os.utime(annonce, (self.horloge(), self.horloge()))
        self.horloge.avancer(600)
        self.importer(("recherche.html", self.site.page_recherche({"search_text": "lego"})))
        self.assertEqual(self.alertes.count("BONNE AFFAIRE"), 1)
        log = journal.ouvrir(self.cfg.dossier, ecran=False)
        self.addCleanup(journal.fermer, log)
        compte = Tournee(self.base, self.cfg, log, None, self.horloge).importer([annonce])
        self.assertEqual(compte.avertissements, 1)
        self.assertEqual(self.base.annonce(numero)["description"], "Vite !")
        self.assertEqual(self.base.annonce(numero)["derniere_vue"], int(self.horloge()))

    def test_une_annonce_deja_vendue_donne_un_prix_mais_pas_de_vitesse(self):
        numero = self.site.publier("LEGO 75257 Faucon", 89, age_jours=1)
        self.site.annonces[numero].statut = "vendue"
        self.importer(("annonce.html", self.site.page_annonce(self.site.annonces[numero])))
        prix = Prix(self.base, self.cfg.reperage, self.horloge())
        self.assertEqual(len(prix.comparables("75257")), 1)
        self.assertEqual((prix.vitesse("75257").parties, prix.vitesse("75257").en_ligne), (0, 0))

    def test_une_annonce_jamais_vue_peut_etre_importee_seule(self):
        self.marche()
        self.importer(("recherche.html", self.site.page_recherche({"search_text": "lego"})))
        numero = self.site.publier("LEGO 75257 Faucon", 45, vendeur="claire_b")
        self.assertEqual(self.importer(("annonce.html", self.site.page_annonce(self.site.annonces[numero]))).affaires, 1)

    def test_une_vieille_page_n_efface_pas_ce_qu_on_sait(self):
        numero = self.marche()[0]
        vieille = self.site.page_recherche({"search_text": "lego"})
        self.site.annonces[numero].prix = 5000
        (self.dossier / "vieille.html").write_text(vieille, encoding="utf-8")
        os.utime(self.dossier / "vieille.html", (self.horloge(), self.horloge()))
        self.horloge.avancer(5 * JOUR)
        self.importer(("recente.html", self.site.page_recherche({"search_text": "lego"})))
        log = journal.ouvrir(self.cfg.dossier, ecran=False)
        self.addCleanup(journal.fermer, log)
        Tournee(self.base, self.cfg, log, None, self.horloge).importer([self.dossier / "vieille.html"])
        annonce = self.base.annonce(numero)
        self.assertEqual((annonce["prix"], annonce["derniere_vue"] - annonce["premiere_vue"]), (5000, 5 * JOUR))

    def test_des_fichiers_qui_ne_vont_pas(self):
        compte = self.importer(("controle.html", PAGE_CONTROLE), ("photo.html", "\x89PNG"), ("vide.html", ""))
        self.assertEqual(compte.issue, INCIDENT)
        self.assertIn("page de contrôle anti-robot", self.journal)
        self.assertEqual(self.journal.count("ce n'est pas une page Vinted que je sais lire"), 2)


class Entretien(Essai):
    def test_le_bilan_s_ecrit_tout_seul_chaque_semaine(self):
        self.marche()
        self.site.publier("LEGO 75257", 45, vendeur="claire_b")
        self.tournee()                                                    # mardi, semaine 10
        self.assertFalse((self.cfg.dossier / "bilans").exists())
        self.tournee(6 * 24)                                              # lundi suivant
        (bilan,) = (self.cfg.dossier / "bilans").iterdir()
        self.assertEqual(bilan.name, "bilan-2026-S10.md")
        self.assertIn("1 bonne affaire repérée", bilan.read_text(encoding="utf-8"))
        bilan.unlink()
        self.tournee(2)
        self.assertFalse(bilan.exists())                                  # effacé par vous : il ne revient pas

    def test_les_vieilles_annonces_sont_oubliees(self):
        self.marche(nombre=3)
        self.tournee()
        self.site.annonces.clear()
        self.tournee(400 * 24)
        self.tournee(25)
        self.assertEqual(self.base.valeur("SELECT COUNT(*) FROM annonces"), 0)

    def test_une_seule_tournee_a_la_fois(self):
        with tournee.verrou(self.dossier):
            with self.assertRaises(tournee.DejaEnCours):
                with tournee.verrou(self.dossier):
                    pass
        with tournee.verrou(self.dossier):
            pass

    def test_l_heure_du_journal_est_lisible(self):
        self.tournee()
        self.assertTrue(self.journal.startswith(datetime.fromtimestamp(self.horloge() - 0).strftime("%d/%m/%Y")))
        self.assertIn("info", self.journal)
        self.assertLess(self.horloge.sommeils[0], 2 * HEURE)


if __name__ == "__main__":
    unittest.main()
