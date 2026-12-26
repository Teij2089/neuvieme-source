"""Le fichier de réglages : ce qu'on y écrit, et ce qui arrive quand on se trompe."""

from __future__ import annotations

import tempfile
import unittest
import urllib.parse
from pathlib import Path

from briques.configuration import REGLAGES, ErreurConfiguration, adresse_collee, adresse_recherche, lire

RACINE = Path(__file__).resolve().parent.parent


class Lecture(unittest.TestCase):
    def setUp(self):
        dossier = tempfile.TemporaryDirectory()
        self.addCleanup(dossier.cleanup)
        self.chemin = Path(dossier.name) / "configuration.ini"

    def lire(self, texte: str):
        self.chemin.write_text(texte, encoding="utf-8")
        return lire(self.chemin)

    def test_une_zone_avec_les_trois_sortes_de_recherches(self):
        cfg = self.lire("""
            [zone Star Wars]
            sets = 75192, 75313-1,
                   LEGO 75331
            themes = star wars
            mots_cles = faucon millenium, lego ucs
            prix_min = 40
            """.replace("            ", "").replace("       LEGO", " LEGO"))
        self.assertEqual(cfg.remarques, [])
        self.assertEqual([r.texte for r in cfg.recherches],
                         ["lego faucon millenium", "lego ucs", "lego star wars", "lego 75192", "lego 75313", "lego 75331"])
        self.assertEqual(cfg.sets_suivis, {"75192", "75313", "75331"})
        parametres = dict(urllib.parse.parse_qsl(urllib.parse.urlsplit(cfg.recherches[0].adresse).query))
        self.assertEqual(parametres, {"search_text": "lego faucon millenium", "catalog[]": "1767", "price_from": "40",
                                      "currency": "EUR", "order": "newest_first"})

    def test_les_valeurs_d_office_demandees(self):
        cfg = self.lire("[zone A]\nsets = 75192\n")
        self.assertEqual(cfg.reperage.seuil_affaire, 30)
        self.assertGreaterEqual(cfg.rythme.pause_min, 30)
        self.assertEqual(cfg.dossier, self.chemin.parent / "donnees")

    def test_les_montants_et_pourcentages_a_la_francaise(self):
        cfg = self.lire("[frais]\nport_moyen = 5,20 €\nfrais_vinted_pourcent = 5 %\n"
                        "[reperage]\nseuil_affaire = -40 %\n[zone A]\nsets = 75192\n")
        self.assertEqual((cfg.frais.port_moyen, cfg.frais.frais_vinted_pourcent, cfg.reperage.seuil_affaire), (520, 5, 40))

    def test_accents_et_tirets_acceptes_dans_les_noms(self):
        cfg = self.lire("[repérage]\nseuil affaire = 25\n[zone A]\nMots-clés = lego vrac\n")
        self.assertEqual((cfg.reperage.seuil_affaire, cfg.recherches[0].texte, cfg.remarques), (25, "lego vrac", []))

    def test_une_faute_de_frappe_est_signalee(self):
        cfg = self.lire("[reperage]\nseuil_afaire = 40\nseuil_alerte = beaucoup\n[frai]\n[zone A]\nsets = 75192, abc\nprix_mn = 3\n")
        remarques = " ".join(cfg.remarques)
        for attendu in ("seuil_affaire", "beaucoup", "[frai]", "« abc »", "prix_min"):
            self.assertIn(attendu, remarques)
        self.assertEqual((cfg.reperage.seuil_affaire, cfg.reperage.seuil_alerte), (30, 50))

    def test_le_rythme_ne_peut_pas_devenir_brutal(self):
        cfg = self.lire("[rythme]\npause_min = 0\npause_max = 1\npages_max_par_tournee = 500\npages_max_par_jour = 100000\n"
                        "entre_tournees_min = 1\npause_apres_blocage_heures = 0\n[zone A]\nsets = 75192\n")
        r = cfg.rythme
        self.assertEqual((r.pause_min, r.pages_max_par_tournee, r.pages_max_par_jour, r.entre_tournees_min,
                          r.pause_apres_blocage_heures), (15, 20, 300, 20, 12))
        self.assertTrue(any("volontairement lent" in remarque for remarque in cfg.remarques))

    def test_bornes_inversees(self):
        cfg = self.lire("[rythme]\npause_min = 120\npause_max = 60\n[zone A]\nsets = 75192\n")
        self.assertEqual((cfg.rythme.pause_min, cfg.rythme.pause_max), (60, 120))

    def test_une_zone_inactive_est_ignoree(self):
        cfg = self.lire("[zone A]\nactive = non\nsets = 75192\n[zone B]\nsets = 75313\n")
        self.assertEqual([r.numero for r in cfg.recherches], ["75313"])

    def test_erreurs_qui_empechent_de_demarrer(self):
        for texte, attendu in (("", "aucune zone"), ("[zone A]\nactive = non\nsets = 1234\n", "aucune zone"),
                               ("sets = 75192\n", "titre de partie"), ("[zone A]\nsets = 75192\n[zone A]\n", "deux fois"),
                               ("[zone A]\nsets = 75192\nsets = 75313\n", "deux fois"), ("[zone A]\nn'importe quoi\n", "ligne 2")):
            with self.subTest(texte), self.assertRaisesRegex(ErreurConfiguration, attendu):
                self.lire(texte)

    def test_fichier_absent_ou_mal_encode(self):
        with self.assertRaisesRegex(ErreurConfiguration, "Je ne trouve pas"):
            lire(self.chemin)
        self.chemin.write_bytes("[zone Été]\nsets = 75192\n".encode("latin-1"))
        with self.assertRaisesRegex(ErreurConfiguration, "UTF-8"):
            lire(self.chemin)

    def test_la_configuration_d_exemple_est_sans_erreur(self):
        self.chemin.write_text((RACINE / "configuration.exemple.ini").read_text(encoding="utf-8"), encoding="utf-8")
        cfg = lire(self.chemin)
        self.assertEqual(cfg.remarques, [])
        self.assertTrue({r.genre for r in cfg.recherches} >= {"set", "texte"})
        self.assertIn("75192", cfg.sets_suivis)
        texte = self.chemin.read_text(encoding="utf-8")
        for partie, reglages in REGLAGES.items():                          # tout y est, avec les valeurs d'office
            for cle, (_, office, _, _) in reglages.items():
                self.assertRegex(texte, rf"(?m)^{cle} =", partie)
                self.assertEqual(getattr(getattr(cfg, partie), cle), office, (partie, cle))
        par_jour = sum(24 * 3600 / r.revoir for r in cfg.recherches)
        self.assertLess(par_jour, 0.85 * cfg.rythme.pages_max_par_jour, "il doit rester des pages pour vérifier les vendeurs")


class Adresses(unittest.TestCase):
    def test_adresse_collee_depuis_le_navigateur(self):
        propre = adresse_collee("https://www.vinted.fr/catalog?search_text=lego%20ninjago&catalog[]=1767&page=3&time=17&order=relevance")
        self.assertEqual(propre, "https://www.vinted.fr/catalog?search_text=lego+ninjago&catalog%5B%5D=1767&order=newest_first")
        self.assertTrue(adresse_collee("https://www.vinted.fr/catalog/1767-construction-toys?brand_ids[]=89162"))

    def test_seule_une_recherche_vinted_est_acceptee(self):
        for fausse in ("https://exemple.fr/catalog?x=1", "http://www.vinted.fr/catalog", "https://www.vinted.fr/member/12",
                       "https://www.vinted.fr.arnaque.example/catalog", "https://www.vinted.fr:8080/catalog",
                       "https://www.vinted.fr/catalog/../api/v2/items", "n'importe quoi", "https://[::1"):
            self.assertIsNone(adresse_collee(fausse), fausse)

    def test_les_plus_recentes_d_abord(self):
        self.assertIn("order=newest_first", adresse_recherche("lego 75192"))


if __name__ == "__main__":
    unittest.main()
