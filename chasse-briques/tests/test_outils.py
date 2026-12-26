"""Argent, dates, textes venus d'inconnus, fichiers."""

from __future__ import annotations

import tempfile
import unittest
from datetime import datetime
from pathlib import Path

from briques.outils import (HEURE, JOUR, arrondi, bornes_semaine, centimes, duree, ecrire_fichier, en_jours, euros,
                            lire_date, normaliser, pluriel, pseudo_sur, semaine_de, texte_sur)


class Argent(unittest.TestCase):
    def test_lire_un_prix(self):
        for ecrit, attendu in (("25,00 €", 2500), ("25 €", 2500), ("25.5", 2550), ("1 234,50 €", 123450),
                               ("1\u202f234,50\u00a0€", 123450), ("1.234,50", 123450), ("1,234.50", 123450),
                               ("1.234", 123400), (12.5, 1250), (45, 4500), (0.1 + 0.2, 30), ("gratuit", None),
                               ("", None), (None, None), (True, None), (float("nan"), None), ("9" * 40, None)):
            with self.subTest(ecrit):
                self.assertEqual(centimes(ecrit), attendu)

    def test_ecrire_un_prix(self):
        for montant, attendu in ((0, "0,00 €"), (5, "0,05 €"), (123450, "1 234,50 €"), (-3555, "-35,55 €")):
            self.assertEqual(euros(montant), attendu)
        self.assertEqual(euros(3555, signe=True), "+35,55 €")
        self.assertEqual(euros(-3555, signe=True), "-35,55 €")

    def test_arrondi_habituel(self):
        self.assertEqual([arrondi(x) for x in (0.5, 1.5, 2.5, -0.5, 2.4)], [1, 2, 3, -1, 2])


class Dates(unittest.TestCase):
    def test_durees_en_mots_simples(self):
        for secondes, attendu in ((60, "moins d'une heure"), (HEURE, "1 heure"), (5 * HEURE, "5 heures"),
                                  (36 * HEURE, "36 heures"), (12 * JOUR, "12 jours"), (90 * JOUR, "3 mois"), (800 * JOUR, "2 ans")):
            self.assertEqual(duree(secondes), attendu)
        self.assertEqual([en_jours(x) for x in (0.4, 1, 6.6)], ["moins d'un jour", "1 jour", "7 jours"])

    def test_semaine_du_calendrier(self):
        self.assertEqual(semaine_de(datetime(2026, 12, 31, 12).timestamp()), "2026-S53")
        self.assertEqual(semaine_de(datetime(2027, 1, 2, 12).timestamp()), "2026-S53")
        debut, fin = bornes_semaine("2026-S52")
        self.assertEqual(datetime.fromtimestamp(debut), datetime(2026, 12, 21))
        self.assertEqual(datetime.fromtimestamp(fin), datetime(2026, 12, 28))
        for faux in ("52", "2026-S60", "S1"):
            with self.assertRaises(ValueError):
                bornes_semaine(faux)

    def test_date_ecrite_a_la_main(self):
        for ecrit in ("26/12/2026", "2026-12-26", " 26/12/26 "):
            self.assertEqual(datetime.fromtimestamp(lire_date(ecrit)), datetime(2026, 12, 26, 12))
        with self.assertRaisesRegex(ValueError, "26/12/2026"):
            lire_date("hier")


class Textes(unittest.TestCase):
    def test_normaliser(self):
        self.assertEqual(normaliser("  LEGO®  Château  d’Œuvre "), "lego chateau d'oeuvre")
        self.assertEqual(normaliser(None), "")

    def test_un_titre_ne_peut_pas_glisser_de_lien_dans_les_alertes(self):
        propre = texte_sur("Lego [cliquez](https://arnaque.example/x) <img src=x> `code` | **gras**\n## Faux titre")
        for interdit in ("https:", "arnaque", "[", "]", "<", "`", "|", "*", "#", "\n"):
            self.assertNotIn(interdit, propre)

    def test_un_titre_trop_long_est_coupe(self):
        self.assertEqual(len(texte_sur("a" * 500, 50)), 50)

    def test_pseudo(self):
        self.assertEqual(pseudo_sur("marie_l.75"), "marie_l.75")
        self.assertEqual(pseudo_sur("](http://x)"), "httpx")
        self.assertEqual(pseudo_sur(None), "inconnu")

    def test_pluriel(self):
        self.assertEqual([pluriel(n, "annonce") for n in (0, 1, 2)], ["0 annonce", "1 annonce", "2 annonces"])


class Fichiers(unittest.TestCase):
    def test_ecriture_d_un_bloc(self):
        with tempfile.TemporaryDirectory() as dossier:
            chemin = Path(dossier) / "sous" / "fichier.md"
            ecrire_fichier(chemin, "un")
            chemin.chmod(0o600)
            ecrire_fichier(chemin, "deux é")
            self.assertEqual(chemin.read_text(encoding="utf-8"), "deux é")
            self.assertEqual(chemin.stat().st_mode & 0o777, 0o600)
            self.assertEqual([f.name for f in chemin.parent.iterdir()], ["fichier.md"])


if __name__ == "__main__":
    unittest.main()
