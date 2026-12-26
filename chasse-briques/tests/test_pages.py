"""La lecture des pages, sous toutes leurs présentations, et quand elles ne ressemblent plus à rien."""

from __future__ import annotations

import html
import json
import random
import unittest
from unittest import mock

from briques import faux_vinted
from briques.base import EN_LIGNE, VENDUE
from briques.faux_vinted import FauxVinted, Horloge
from briques.outils import HEURE, JOUR
from briques.pages import (PageBloquee, PageInattendue, adresse_page, date_relative, lien_annonce, lire_fiche,
                           lire_recherche)

from .atelier import DEPART


class AvecSite(unittest.TestCase):
    def setUp(self):
        self.horloge = Horloge(DEPART)
        self.site = FauxVinted(self.horloge)

    def page(self, texte: str = "lego", presentation: str = "complete") -> str:
        self.site.presentation = presentation
        return self.site.page_recherche({"search_text": texte})

    def fiche(self, numero: int, presentation: str = "complete"):
        self.site.presentation = presentation
        return lire_fiche(self.site.page_annonce(self.site.annonces[numero]), numero, self.horloge())


class PageDeRecherche(AvecSite):
    def setUp(self):
        super().setUp()
        self.site.publier("LEGO 75257 Faucon, complet", 45.5, "Très bon état", "marie_l", age_jours=1)
        self.site.publier("Lego Château <6080> & cie", 1234, "Bon état", "paul.b-75", age_jours=2)
        self.site.publier("Lego 10294", 3, None, "x_1", age_jours=3)

    def test_les_trois_presentations_disent_la_meme_chose(self):
        for presentation in ("complete", "json", "texte"):
            with self.subTest(presentation):
                lues = lire_recherche(self.page(presentation=presentation)).annonces
                self.assertEqual([(a.titre, a.prix, a.etat, a.marque, a.vendeur.pseudo) for a in lues], [
                    ("LEGO 75257 Faucon, complet", 4550, "Très bon état", "LEGO", "marie_l"),
                    ("Lego Château <6080> & cie", 123400, "Bon état", "LEGO", "paul.b-75"),
                    ("Lego 10294", 300, None, "LEGO", "x_1")])
                self.assertEqual([a.prix_total for a in lues], [4848, 129640, 385])
                self.assertEqual(lues[0].lien, self.site.annonces[lues[0].id].lien)

    def test_la_date_vient_des_donnees_quand_elles_sont_la(self):
        self.assertEqual(lire_recherche(self.page()).annonces[0].publiee_le, int(self.horloge() - JOUR))
        self.assertIsNone(lire_recherche(self.page(presentation="texte")).annonces[0].publiee_le)

    def test_ancienne_etiquette_et_autres_langues(self):
        for libelle in ("Lego 75257, marque: LEGO, état: Bon état, 25,00 €, 26,95 € Protection acheteurs incluse",
                        "Lego 75257, brand: LEGO, condition: Bon état, taille: TU, 25,00 €, 26,95 €"):
            page = lire_recherche(f'<a href="/items/12345678901-x" title="{html.escape(libelle)}"></a>')
            a = page.annonces[0]
            self.assertEqual((a.titre, a.prix, a.prix_total, a.etat, a.marque), ("Lego 75257", 2500, 2695, "Bon état", "LEGO"))

    def test_sans_etiquette_le_titre_vient_de_l_adresse(self):
        page = lire_recherche('<div data-testid="product-item-id-123"><a href="/items/123-lego-75257-faucon"></a>'
                              '<p data-testid="product-item-id-123--price-text">12,00 €</p></div>')
        self.assertEqual((page.annonces[0].titre, page.annonces[0].prix), ("lego 75257 faucon", 1200))

    def test_une_autre_monnaie_est_ignoree(self):
        annonce = {"id": 5, "title": "Lego", "url": "/items/5-lego", "price": {"amount": "100.0", "currency_code": "PLN"}}
        with self.assertRaises(PageInattendue):
            lire_recherche(f'<script type="application/json">{json.dumps(annonce)}</script>')

    def test_une_page_montre_tous_les_resultats_ou_non(self):
        self.assertTrue(lire_recherche(self.page()).complete)
        self.assertFalse(lire_recherche(self.page(presentation="texte")).complete)      # total inconnu
        for _ in range(100):
            self.site.publier("LEGO 75257", 50)
        page = lire_recherche(self.page())
        self.assertEqual((len(page.annonces), page.total, page.complete), (96, 103, False))

    def test_aucun_resultat_n_est_pas_une_erreur(self):
        for presentation in ("complete", "json", "texte"):
            page = lire_recherche(self.page("introuvable", presentation))
            self.assertEqual((page.annonces, page.total), ([], 0))


class PageDAnnonce(AvecSite):
    def setUp(self):
        super().setUp()
        self.site.publier("Lego autre", 9, "Bon état", self.site.vendeur("autre_vendeur", 999, 5.0))
        self.numero = self.site.publier(
            "LEGO 75257 Faucon", 45, "Très bon état", self.site.vendeur("marie_l", 57, 4.8, 300),
            "Complet.\nAvec notice & boîte", age_jours=3)

    def test_ce_qu_elle_apprend(self):
        for presentation in ("complete", "json", "texte"):
            with self.subTest(presentation):
                fiche = self.fiche(self.numero, presentation)
                self.assertEqual((fiche.statut, fiche.prix, fiche.etat, fiche.reservee), (EN_LIGNE, 4500, "Très bon état", False))
                self.assertEqual(fiche.description, "Complet. Avec notice & boîte")
                self.assertEqual((fiche.vendeur.pseudo, fiche.vendeur.nb_avis), ("marie_l", 57))    # pas l'autre vendeur
                self.assertEqual(fiche.publiee_le, int(self.horloge() - 3 * JOUR))

    def test_note_et_anciennete_du_vendeur(self):
        vendeur = self.fiche(self.numero).vendeur
        self.assertEqual((vendeur.note, vendeur.inscrit_le), (4.8, int(self.horloge() - 300 * JOUR)))
        self.assertIsNone(self.fiche(self.numero, "texte").vendeur.inscrit_le)

    def test_zero_avis_n_est_pas_avis_invisibles(self):
        sans = self.site.publier("LEGO", 5, vendeur=self.site.vendeur("nouveau", 0))
        invisible = self.site.publier("LEGO", 5, vendeur=self.site.vendeur("discret", None))
        for presentation in ("complete", "texte"):
            self.assertEqual(self.fiche(sans, presentation).vendeur.nb_avis, 0)
            self.assertIsNone(self.fiche(invisible, presentation).vendeur.nb_avis)

    def test_vendue_ou_reservee(self):
        annonce = self.site.annonces[self.numero]
        for presentation in ("complete", "json", "texte"):
            annonce.statut, annonce.reservee = "vendue", False
            self.assertEqual(self.fiche(self.numero, presentation).statut, VENDUE)
            annonce.statut, annonce.reservee = "en_ligne", True
            fiche = self.fiche(self.numero, presentation)
            self.assertEqual((fiche.statut, fiche.reservee), (EN_LIGNE, True))

    def test_donnees_schema_org(self):
        produit = {"@type": "Product", "name": "Lego 75257", "description": "Complet",
                   "offers": {"price": "45.0", "priceCurrency": "EUR", "availability": "https://schema.org/OutOfStock"}}
        fiche = lire_fiche(f'<script type="application/ld+json">{json.dumps(produit)}</script>', 1, DEPART)
        self.assertEqual((fiche.prix, fiche.description, fiche.statut), (4500, "Complet", VENDUE))

    def test_dates_en_toutes_lettres(self):
        for texte, age in (("il y a 3 jours", 3 * JOUR), ("Ajouté il y a une heure", HEURE), ("hier", JOUR), ("avant-hier", 2 * JOUR),
                           ("à l’instant", 0), ("il y a 2 semaines", 14 * JOUR), ("il y a 5 minutes", 300)):
            self.assertEqual(date_relative(texte, DEPART), int(DEPART - age), texte)
        for texte in (None, "", "bientôt", "il y a 99999 jours", "il y a 300 ans"):
            self.assertIsNone(date_relative(texte, DEPART))

    def test_page_enregistree_depuis_un_navigateur(self):
        page = self.site.page_annonce(self.site.annonces[self.numero])
        self.assertEqual(adresse_page(page), self.numero)
        self.assertEqual(adresse_page("<!-- saved from url=(0040)https://www.vinted.fr/items/123-lego --><html></html>"), 123)
        self.assertIsNone(adresse_page(self.page()))


class PagesQuiNeVontPas(AvecSite):
    def test_controle_anti_robot(self):
        for page in (faux_vinted.PAGE_CONTROLE, faux_vinted.PAGE_CONTROLE_2, "<title>Access denied</title>",
                     "<h1>Vérifions que vous êtes humain</h1>", "<title>Un instant…</title>"):
            with self.subTest(page[:50]):
                with self.assertRaises(PageBloquee):
                    lire_recherche(page)
                with self.assertRaises(PageBloquee):
                    lire_fiche(page, 1, DEPART)

    def test_page_meconnaissable(self):
        for page in ("", "bonjour", faux_vinted.PAGE_ETRANGE, "{}", "<html>" + "<div>" * 5000, "\x00\x01\x02", "<!doctype"):
            with self.subTest(page[:30]):
                with self.assertRaises(PageInattendue):
                    lire_recherche(page)
                with self.assertRaises(PageInattendue):
                    lire_fiche(page, 1, DEPART)

    def test_une_vraie_page_peut_parler_de_captcha_dans_ses_scripts(self):
        self.site.publier("LEGO 75257", 50)
        page = self.page().replace("</head>", '<script src="https://ct.captcha-delivery.com/c.js"></script></head>')
        self.assertEqual(len(lire_recherche(page).annonces), 1)

    def test_une_page_abimee_ne_fait_jamais_planter(self):
        for rang in range(12):
            self.site.publier(f"LEGO 75257 n° {rang}", 50 + rang, vendeur=self.site.vendeur(f"v{rang}", rang), description="é" * 40)
        hasard = random.Random(3)
        numero = next(iter(self.site.annonces))
        for page, lire in ((self.page(), lire_recherche),
                           (self.site.page_annonce(self.site.annonces[numero]), lambda p: lire_fiche(p, numero, DEPART))):
            for _ in range(250):
                morceaux = list(page)
                for _ in range(hasard.randrange(1, 12)):
                    debut = hasard.randrange(len(morceaux))
                    morceaux[debut:debut + hasard.randrange(1, 400)] = hasard.choice(('"', "<", "}", "\\", "", "€", "null", "<script>"))
                try:
                    lire("".join(morceaux))
                except (PageInattendue, PageBloquee):
                    pass

    def test_des_valeurs_absurdes_dans_les_donnees(self):
        absurdes = [None, True, [], {}, "", "$undefined", -1, 1e300, float("inf"), float("nan"), 10**30, "9" * 30, "NaN",
                    {"amount": None}, {"amount": "1e9"}, "🧱" * 50, "9999-12-31T23:59:59Z"]
        for valeur in absurdes:
            objet = {"id": 7, "title": "Lego 75257", "url": "/items/7-x", "price": {"amount": "5.0", "currency_code": "EUR"}}
            for cle in ("title", "url", "price", "status", "brand_title", "user", "photo", "total_item_price", "created_at_ts", "item_box"):
                script = f'<script type="application/json">{json.dumps([{**objet, cle: valeur}, objet])}</script>'
                self.assertEqual([a.prix for a in lire_recherche(script).annonces][-1:], [500], (cle, valeur))

    def test_une_lecture_deroutee_est_une_page_inattendue(self):
        with mock.patch("briques.pages._objets", side_effect=KeyError("jamais vu")):
            for lire in (lire_recherche, lambda page: lire_fiche(page, 1, DEPART)):
                with self.assertRaisesRegex(PageInattendue, "lecture impossible"):
                    lire(self.page())

    def test_le_lien_mene_toujours_chez_vinted(self):
        for lien in ("https://arnaque.example/items/5-x", "javascript:alert(1)//items/5", "/items/5?ref=x", None):
            self.assertTrue(lien_annonce(5, lien).startswith("https://www.vinted.fr/items/5"))


if __name__ == "__main__":
    unittest.main()
