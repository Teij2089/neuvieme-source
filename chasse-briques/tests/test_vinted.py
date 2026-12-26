"""Un visiteur lent et poli : pauses, limites, arrêt au premier refus, lecture seule."""

from __future__ import annotations

import gzip
import re
import threading
import unittest
from http.server import BaseHTTPRequestHandler, HTTPServer
from pathlib import Path

from briques import vinted
from briques.base import DISPARUE, EN_LIGNE
from briques.configuration import RACINE
from briques.faux_vinted import PAGE_CONTROLE, PAGE_ETRANGE
from briques.outils import HEURE, JOUR
from briques.pages import PageInattendue
from briques.vinted import AccesBloque, ErreurReseau, LimiteAtteinte, Reponse, Transport, Vinted

from .atelier import Essai


class Rythme(Essai):
    REGLAGES = "[rythme]\npause_min = 30\npause_max = 90\npages_max_par_tournee = 20\n[zone A]\nsets = 75257\n"

    def setUp(self):
        super().setUp()
        self.marche()
        self.recherche = self.cfg.recherches[0]

    def test_des_pauses_longues_et_variables_entre_deux_pages(self):
        visiteur = self.visiteur()
        for _ in range(15):
            visiteur.rechercher(self.recherche)
        instants = [instant for instant, _ in self.site.demandes]
        pauses = [b - a for a, b in zip(instants, instants[1:])]
        self.assertGreaterEqual(min(pauses), 30)
        self.assertLessEqual(max(pauses), 91)
        self.assertGreater(len({round(p) for p in pauses}), 8)

    def test_la_pause_vaut_aussi_entre_deux_lancements(self):
        self.visiteur().rechercher(self.recherche)
        fin = self.site.demandes[-1][0]
        self.visiteur().rechercher(self.recherche)
        self.assertGreaterEqual(self.site.demandes[-1][0] - fin, 30)

    def test_une_horloge_reculee_ne_bloque_pas_l_outil(self):
        self.visiteur().rechercher(self.recherche)
        self.horloge.avancer(-10 * JOUR)
        self.horloge.sommeils.clear()
        self.visiteur().rechercher(self.recherche)
        self.assertLessEqual(max(self.horloge.sommeils), 90)

    def test_limite_par_tournee(self):
        visiteur = self.visiteur()
        with self.assertRaises(LimiteAtteinte):
            for _ in range(30):
                visiteur.rechercher(self.recherche)
        self.assertEqual(len(self.site.demandes), 20)

    def test_limite_par_24_heures(self):
        self.cfg.rythme.pages_max_par_jour = 25
        with self.assertRaises(LimiteAtteinte):
            for _ in range(10):
                visiteur = self.visiteur()
                for _ in range(8):
                    visiteur.rechercher(self.recherche)
        self.assertEqual(len(self.site.demandes), 25)
        self.horloge.avancer(25 * HEURE)
        self.visiteur().rechercher(self.recherche)

    def test_robots_txt_est_lu_une_fois_par_jour_et_respecte(self):
        self.visiteur().rechercher(self.recherche)
        self.visiteur().rechercher(self.recherche)
        self.assertEqual([("robots" in a) for _, a in self.site.demandes], [True, False, False])
        self.horloge.avancer(2 * JOUR)
        self.site.imprevus.append(Reponse(200, "", "User-agent: *\nDisallow: /catalog"))
        with self.assertRaisesRegex(AccesBloque, "robots.txt"):
            self.visiteur().rechercher(self.recherche)
        self.assertTrue(self.site.demandes[-1][1].endswith("robots.txt"))       # la page interdite n'a pas été demandée

    def test_au_premier_refus_on_s_arrete(self):
        self.visiteur().rechercher(self.recherche)
        for reponse in (Reponse(403), Reponse(429), Reponse(401), Reponse(451), Reponse(200, "", PAGE_CONTROLE),
                        Reponse(503, "", PAGE_CONTROLE), Reponse(200, "", "<html/>", {"cf-mitigated": "challenge"}),
                        Reponse(200, f"{RACINE}/member/signup/select_type?ref_url=%2Fcatalog", "<html/>")):
            with self.subTest(reponse.statut):
                self.site.imprevus.append(reponse)
                nombre = len(self.site.demandes)
                with self.assertRaises(AccesBloque):
                    self.visiteur().rechercher(self.recherche)
                self.assertEqual(len(self.site.demandes), nombre + 1)

    def test_une_panne_passagere_n_est_pas_un_refus(self):
        self.visiteur().rechercher(self.recherche)
        for imprevu in (Reponse(500), Reponse(502), ErreurReseau("coupure")):
            self.site.imprevus.append(imprevu)
            with self.assertRaises(ErreurReseau):
                self.visiteur().rechercher(self.recherche)

    def test_une_page_meconnue_est_rendue_pour_diagnostic(self):
        self.visiteur().rechercher(self.recherche)
        self.site.imprevus.append(Reponse(200, "", PAGE_ETRANGE))
        with self.assertRaises(PageInattendue) as erreur:
            self.visiteur().rechercher(self.recherche)
        self.assertEqual(erreur.exception.html, PAGE_ETRANGE)

    def test_une_annonce_retiree_est_une_information(self):
        numero = next(iter(self.site.annonces))
        lien = self.site.annonces[numero].lien
        self.assertEqual(self.visiteur().fiche(numero, lien).statut, EN_LIGNE)
        self.site.annonces[numero].statut = "retiree"
        self.assertEqual(self.visiteur().fiche(numero, lien).statut, DISPARUE)
        self.site.imprevus.append(Reponse(200, f"{RACINE}/catalog?search_text=lego", "<html/>"))
        self.assertEqual(self.visiteur().fiche(numero, lien).statut, DISPARUE)
        self.site.imprevus.append(Reponse(200, f"{RACINE}/about", "<html/>"))
        with self.assertRaises(PageInattendue):
            self.visiteur().fiche(numero, lien)


class SurLeReseau(Essai):
    """Le vrai transport, face à un petit serveur local."""

    def setUp(self):
        super().setUp()
        self.recues, self.reponses = recues, reponses = [], {}

        class Serveur(BaseHTTPRequestHandler):
            def repondre(self):
                recues.append((self.command, self.path, dict(self.headers.items())))
                statut, entetes, corps = reponses.get(self.path.split("?")[0], (404, {}, b""))
                self.send_response(statut)
                for nom, valeur in entetes.items():
                    self.send_header(nom, valeur)
                self.send_header("Content-Length", str(len(corps)))
                self.end_headers()
                self.wfile.write(corps)
            do_GET = do_POST = do_HEAD = repondre

            def log_message(self, *_):
                pass
        serveur = HTTPServer(("127.0.0.1", 0), Serveur)
        self.racine = f"http://127.0.0.1:{serveur.server_port}"
        fil = threading.Thread(target=serveur.serve_forever, daemon=True)
        fil.start()
        self.addCleanup(serveur.server_close)
        self.addCleanup(serveur.shutdown)
        self.transport = Transport()

    def test_une_vraie_visite(self):
        self.marche()
        self.reponses["/robots.txt"] = (200, {}, b"User-agent: *\nDisallow: /util\n")
        self.reponses["/catalog"] = (200, {"Content-Type": "text/html; charset=utf-8", "Content-Encoding": "gzip"},
                                     gzip.compress(self.site.page_recherche({"search_text": "lego"}).encode()))
        visiteur = Vinted(self.base, self.cfg.rythme, None, self.horloge, self.horloge.dormir, racine=self.racine)
        page = visiteur.rechercher(self.cfg.recherches[0])
        self.assertEqual(len(page.annonces), 9)
        self.assertEqual([(methode, chemin.split("?")[0]) for methode, chemin, _ in self.recues],
                         [("GET", "/robots.txt"), ("GET", "/catalog")])
        for _, _, entetes in self.recues:
            self.assertIn("chasse-briques", entetes["User-Agent"])       # il se présente sous son vrai nom
            self.assertNotIn("Mozilla", entetes["User-Agent"])
            self.assertNotIn("Authorization", entetes)

    def test_les_refus_ne_sont_pas_des_pannes(self):
        for statut in (403, 404, 429, 500):
            self.reponses["/x"] = (statut, {"Cf-Mitigated": "challenge"}, "non é".encode())
            reponse = self.transport(self.racine + "/x")
            self.assertEqual((reponse.statut, reponse.texte, reponse.entetes["cf-mitigated"]), (statut, "non é", "challenge"))

    def test_une_redirection_reste_sur_le_meme_site(self):
        self.reponses["/a"] = (302, {"Location": "/b"}, b"")
        self.reponses["/b"] = (200, {}, b"ok")
        reponse = self.transport(self.racine + "/a")
        self.assertEqual((reponse.texte, reponse.adresse), ("ok", self.racine + "/b"))
        self.reponses["/c"] = (302, {"Location": "http://localhost:1/ailleurs"}, b"")
        with self.assertRaisesRegex(AccesBloque, "autre site"):
            self.transport(self.racine + "/c")

    def test_les_coupures_sont_des_erreurs_ordinaires(self):
        self.reponses["/gzip"] = (200, {"Content-Encoding": "gzip"}, b"ceci n'est pas compresse")
        with self.assertRaises(ErreurReseau):
            self.transport(self.racine + "/gzip")
        with self.assertRaises(ErreurReseau):
            self.transport("http://127.0.0.1:1/")                    # personne n'écoute
        self.reponses["/enorme"] = (200, {}, b"x" * 3000)
        ancienne, vinted.TAILLE_MAX = vinted.TAILLE_MAX, 1000
        self.addCleanup(setattr, vinted, "TAILLE_MAX", ancienne)
        with self.assertRaisesRegex(ErreurReseau, "grosse"):
            self.transport(self.racine + "/enorme")


class LectureSeule(unittest.TestCase):
    """L'outil n'achète rien, n'écrit à personne, ne se connecte à aucun compte."""

    def test_un_seul_endroit_parle_au_reseau_et_il_ne_sait_que_lire(self):
        dossier = Path(vinted.__file__).parent
        for fichier in sorted(dossier.glob("*.py")):
            texte = fichier.read_text(encoding="utf-8")
            if fichier.name != "vinted.py":
                self.assertIsNone(re.search(r"^\s*(?:import|from) (?:urllib\.request|http|socket|ssl|subprocess|requests)\b", texte, re.M),
                                  fichier.name)
        texte = Path(vinted.__file__).read_text(encoding="utf-8")
        self.assertEqual(re.findall(r"""method=["'](\w+)""", texte), ["GET"])
        self.assertNotIn("data=", texte)


if __name__ == "__main__":
    unittest.main()
