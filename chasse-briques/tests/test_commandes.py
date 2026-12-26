"""Les commandes, telles qu'on les tape."""

from __future__ import annotations

import contextlib
import io
import os
import re
import shutil
import signal
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path
from unittest import mock

from briques import configuration, demonstration
from briques.base import Base
from briques.commandes import principal
from briques.faux_vinted import PAGE_CONTROLE, PAGE_ETRANGE
from briques.outils import HEURE
from briques.tournee import Tournee, verrou
from briques.vinted import Reponse

from .atelier import DEPART, Essai

REFUS = Reponse(403, "", PAGE_CONTROLE)
PROGRAMME = Path(__file__).parent.parent / "chasse.py"


class Clavier(io.StringIO):
    """Quelqu'un qui tape ses réponses."""

    def isatty(self) -> bool:
        return True


class AvecCommandes(Essai):
    def setUp(self):
        super().setUp()
        self.addCleanup(signal.signal, signal.SIGTERM, signal.getsignal(signal.SIGTERM))

    def lancer(self, *arguments, reponses: str | None = None) -> tuple:
        """Rend (code de sortie, ce qui s'affiche)."""
        sortie = io.StringIO()
        clavier = io.StringIO() if reponses is None else Clavier(reponses)
        with contextlib.redirect_stdout(sortie), contextlib.redirect_stderr(sortie), mock.patch("sys.stdin", clavier):
            try:
                code = principal([str(a) for a in arguments], self.dossier, horloge=self.horloge,
                                 dormir=self.horloge.dormir, transport=self.site)
            except SystemExit as e:
                code = e.code
        return code, sortie.getvalue()

    def reussir(self, *arguments, reponses: str | None = None) -> str:
        code, texte = self.lancer(*arguments, reponses=reponses)
        self.assertEqual(code, 0, texte)
        return texte

    def sur_disque(self, requete: str):
        base = Base(self.cfg.dossier / "chasse.db")
        try:
            return base.valeur(requete)
        finally:
            base.fermer()


class Surveiller(AvecCommandes):
    def test_une_tournee(self):
        self.marche()
        self.site.publier("LEGO 75257", 45, vendeur="claire_b")
        texte = self.reussir("tournee")
        self.assertIn("ALERTE · bonne affaire : LEGO 75257 à 45,00 €, gain net estimé +35,55 €, score 72", texte)
        self.assertIn(f"À lire : {self.cfg.dossier / 'alertes.md'}", texte)
        self.assertIn("BONNE AFFAIRE", self.alertes)

    def test_une_tournee_refusee(self):
        self.site.imprevus.append(REFUS)
        code, texte = self.lancer("tournee")
        self.assertEqual(code, 3)
        self.assertIn("SURVEILLANCE ARRÊTÉE", texte)
        code, texte = self.lancer("tournee")
        self.assertEqual((code, len(self.site.demandes)), (3, 1))
        self.assertIn("en pause jusqu'au 04/03/2026 à 10:00", texte)

    def test_deux_tournees_ne_se_marchent_pas_dessus(self):
        with verrou(self.cfg.dossier):
            code, texte = self.lancer("tournee")
        self.assertEqual((code, self.site.demandes), (1, []))
        self.assertIn("déjà en cours", texte)

    def test_la_surveillance_enchaine_puis_s_arrete_au_refus(self):
        self.marche()
        self.site.publier("LEGO 75257", 45, vendeur="claire_b")
        attentes = []

        def dormir(secondes):
            attentes.append(secondes)
            self.horloge.dormir(secondes)
            if sum(attentes) > 30 * HEURE and not self.site.imprevus:
                self.site.imprevus.append(REFUS)
        code, texte = self._surveiller(dormir)
        self.assertEqual(code, 3)
        longues = [a for a in attentes if a > 10 * 60]
        self.assertGreater(len(longues), 10)
        self.assertTrue(all(45 * 60 <= a <= 90 * 60 for a in longues))
        self.assertGreater(len({round(a) for a in longues}), 8)            # jamais le même intervalle
        self.assertEqual(self.alertes.count("BONNE AFFAIRE"), 1)
        self.assertIn("SURVEILLANCE ARRÊTÉE", texte)

    def _surveiller(self, dormir) -> tuple:
        sortie = io.StringIO()
        with contextlib.redirect_stdout(sortie):
            code = principal(["surveiller"], self.dossier, horloge=self.horloge, dormir=dormir, transport=self.site)
        return code, sortie.getvalue()

    def test_ctrl_c_arrete_proprement(self):
        def dormir(secondes):
            self.horloge.dormir(secondes)
            if secondes > 10 * 60:
                raise KeyboardInterrupt
        code, texte = self._surveiller(dormir)
        self.assertEqual(code, 0)
        self.assertIn("Arrêt demandé", texte)

    def test_l_extinction_de_la_machine_aussi(self):
        def dormir(secondes):
            os.kill(os.getpid(), signal.SIGTERM)
        self.assertEqual(self._surveiller(dormir)[0], 0)

    def test_une_erreur_imprevue_n_arrete_pas_la_surveillance_mais_trois_oui(self):
        vraie, pannes = Tournee.faire, []

        def faire(tournee):
            pannes.append(len(pannes) not in (1, 2, 4))                   # seules les tournées 2, 3 et 5 se passent bien
            if pannes[-1]:
                raise RuntimeError("panne inventée")
            return vraie(tournee)
        with mock.patch.object(Tournee, "faire", faire):
            code, texte = self._surveiller(self.horloge.dormir)
        self.assertEqual((code, len(pannes)), (1, 8))                     # puis trois erreurs de suite
        self.assertIn("3 erreurs de suite", texte)
        self.assertNotIn("Traceback", texte)
        self.assertIn("RuntimeError: panne inventée", self.journal)       # le détail reste dans le journal

    def test_une_seule_surveillance(self):
        with verrou(self.cfg.dossier, ".surveillance"):
            code, texte = self._surveiller(self.horloge.dormir)
        self.assertEqual(code, 1)
        self.assertIn("déjà dans un autre terminal", texte)

    def test_etat(self):
        self.assertIn("aucune pour le moment", self.reussir("etat"))
        self.marche()
        self.site.publier("LEGO 75257", 45, vendeur="claire_b")
        self.reussir("tournee")
        texte = self.reussir("etat")
        for morceau in ("Surveillance         permise", "Dernière tournée     03/03/2026", "le 04/03/2026", "3 sur 150 permises",
                        "10 enregistrées, dont 10 en ligne", "connus pour 1 set", "1 bonne affaire"):
            self.assertIn(morceau, texte)

    def test_reprendre(self):
        self.assertIn("n'est pas arrêtée", self.reussir("reprendre"))
        for _ in range(3):
            self.site.imprevus.append(REFUS)
            self.lancer("tournee")
            self.horloge.avancer(25 * HEURE)
        code, texte = self.lancer("etat")
        self.assertEqual(code, 3)
        self.assertIn("arrêtée (accès refusé (code 403))", texte)
        self.assertEqual(self.lancer("tournee")[0], 3)
        self.assertIn("C'est noté", self.reussir("reprendre"))
        self.reussir("tournee")
        self.assertIn("permise", self.reussir("etat"))

    def test_reprendre_trop_vite_demande_confirmation(self):
        self.site.imprevus.append(REFUS)
        self.lancer("tournee")
        self.horloge.avancer(HEURE)
        code, texte = self.lancer("reprendre")                              # sans personne au clavier : non
        self.assertEqual(code, 3)
        self.assertIn("insister", texte)
        self.assertEqual(self.lancer("reprendre", reponses="non\n")[0], 3)
        self.assertEqual(self.lancer("reprendre", reponses="peut-être\noui\n")[0], 0)
        self.assertEqual(self.lancer("tournee")[0], 0)

    def test_une_erreur_imprevue_finit_dans_le_journal(self):
        with mock.patch.object(Tournee, "faire", side_effect=RuntimeError("panne inventée")):
            code, texte = self.lancer("tournee")
        self.assertEqual(code, 1)
        self.assertIn("Erreur imprévue (panne inventée)", texte)
        self.assertNotIn("Traceback", texte)
        self.assertIn("Traceback", self.journal)


class Verifier(AvecCommandes):
    def test_tout_va_bien(self):
        self.marche()
        texte = self.reussir("verifier")
        for morceau in ("1 zone active : Essai", "Aucune erreur dans les réglages", "Page de recherche : 9 annonces lues",
                        "numéro de set dans le titre   9 sur 9", "avis du vendeur               40", "Tout se lit bien"):
            self.assertIn(morceau, texte)
        self.assertEqual(len(self.site.demandes), 3)

    def test_vinted_refuse(self):
        self.site.imprevus.append(REFUS)
        code, texte = self.lancer("verifier")
        self.assertEqual(code, 3)
        self.assertIn("Vinted n'accepte pas l'outil pour le moment", texte)
        self.assertIn("importer", texte)
        nombre = len(self.site.demandes)
        code, texte = self.lancer("verifier")
        self.assertEqual((code, len(self.site.demandes)), (3, nombre))
        self.assertIn("Je ne lis aucune page", texte)

    def test_une_lecture_incomplete_est_dite(self):
        self.marche()
        for annonce in self.site.annonces.values():
            annonce.etat = None
            annonce.vendeur.nb_avis = None
        code, texte = self.lancer("verifier")
        self.assertEqual(code, 1)
        self.assertIn("Lecture incomplète (état, avis du vendeur)", texte)
        copies = sorted((self.cfg.dossier / "pages_inattendues").iterdir())
        self.assertEqual([c.name.split("_")[-1] for c in copies], ["annonce.html", "recherche.html"])
        self.assertIn("LEGO 75257", copies[1].read_text(encoding="utf-8"))

    def test_page_illisible_ou_recherche_vide(self):
        self.assertIn("aucune annonce", self.lancer("verifier")[1])
        self.site.imprevus.append(Reponse(200, "", PAGE_ETRANGE))
        code, texte = self.lancer("verifier")
        self.assertEqual(code, 1)
        self.assertIn("n'a pas pu être lue", texte)

    def test_trop_de_recherches_pour_la_limite(self):
        self.regler("[zone A]\nrevoir_heures = 1\nsets = " + ", ".join(str(n) for n in range(75300, 75310)))
        self.assertIn("C'est beaucoup", self.lancer("verifier")[1])


class Importer(AvecCommandes):
    def ranger(self, nom: str, page: str) -> Path:
        chemin = self.dossier / "pages" / nom
        chemin.parent.mkdir(exist_ok=True)
        chemin.write_text(page, encoding="utf-8")
        os.utime(chemin, (self.horloge(), self.horloge()))
        self.horloge.avancer(60)
        return chemin

    def test_un_dossier_de_pages(self):
        self.marche()
        numero = self.site.publier("LEGO 75257", 45, vendeur="claire_b")
        self.ranger("annonce.html", self.site.page_annonce(self.site.annonces[numero]))
        self.ranger("recherche.htm", self.site.page_recherche({"search_text": "lego"}))
        (self.dossier / "pages" / "image.jpg").write_bytes(b"x")
        texte = self.reussir("importer", self.dossier / "pages")
        self.assertIn("ALERTE · bonne affaire", texte)
        self.assertIn("`claire_b`, 40 avis", self.alertes)
        self.assertEqual(self.site.demandes, [])

    def test_l_importation_marche_aussi_quand_la_surveillance_est_arretee(self):
        self.site.imprevus.append(REFUS)
        self.lancer("tournee")
        self.marche()
        self.site.publier("LEGO 75257", 45, vendeur="claire_b")
        page = self.ranger("recherche.html", self.site.page_recherche({"search_text": "lego"}))
        self.assertIn("ALERTE · bonne affaire", self.reussir("importer", page))

    def test_ce_qui_ne_va_pas(self):
        (self.dossier / "vide").mkdir()
        self.assertIn("aucune page enregistrée", self.lancer("importer", self.dossier / "vide")[1])
        code, texte = self.lancer("importer", self.dossier / "absent.html")
        self.assertEqual(code, 1)
        self.assertIn("impossible à lire", texte)


class PrixEtBrouillons(AvecCommandes):
    def setUp(self):
        super().setUp()
        self.marche(mediane=89)
        self.affaire = self.site.publier("LEGO 75257 Faucon Millenium", 45, vendeur="claire_b")
        self.reussir("tournee")

    def test_prix(self):
        self.assertRegex(self.reussir("prix"), r"75257\s+Faucon Millenium\s+88 €\s+83-93\s+10")
        self.assertLessEqual(max(map(len, self.reussir("prix").splitlines())), 80)
        texte = self.reussir("prix", "75257")
        for morceau in ("LEGO 75257 Faucon Millenium", "Occasion   prix médian 87,89 €", "Neuf       pas encore de prix sûr (0 annonce)",
                        "Les moins chères en ce moment", "45,00 €  très bon état  https://www.vinted.fr/items/"):
            self.assertIn(morceau, texte)
        self.assertNotIn("drapeau rouge", texte)
        self.assertIn("pas encore de prix sûr", self.reussir("prix", "99999"))
        self.site.publier("LEGO 75257", 40, vendeur=self.site.vendeur("promo_flash", 0))
        self.horloge.avancer(25 * HEURE)
        self.reussir("tournee")
        self.assertIn("40,00 €  très bon état, ⚠ drapeau rouge  https://", self.reussir("prix", "75257"))

    def test_brouillon(self):
        self.assertIn("LEGO 75257 Faucon Millenium / [état à préciser]", self.reussir("brouillon", "75257"))
        self.assertIn("/ neuf", self.reussir("brouillon", "75257", "--neuf"))
        self.assertIn("LEGO 75257 Faucon Millenium / très bon état", self.reussir("brouillon", self.affaire))
        for quoi, attendu in (("99999", "est inconnu"), ("990000999999", "jamais vu"), ("bonjour", "ni un numéro de set")):
            code, texte = self.lancer("brouillon", quoi)
            self.assertEqual(code, 1)
            self.assertIn(attendu, texte)

    def test_bilan(self):
        self.assertIn("# Bilan de la semaine 10", self.reussir("bilan"))
        self.assertIn("# Bilan de la semaine 9", self.reussir("bilan", "--passee"))
        self.assertIn("# Bilan de la semaine 1,", self.reussir("bilan", "--semaine", "2026-s01"))
        for fausse in ("2026-S60", "hier"):
            self.assertEqual(self.lancer("bilan", "--semaine", fausse)[0], 1)


class AcheterEtVendre(AvecCommandes):
    def setUp(self):
        super().setUp()
        self.marche(mediane=89)
        self.affaire = self.site.publier("LEGO 75257 Faucon Millenium", 45, vendeur="claire_b")
        self.reussir("tournee")

    def test_au_plus_court(self):
        texte = self.reussir("achat", self.affaire)
        self.assertIn("Achat n° 1 noté : 52,45 € en tout. Revente conseillée : 89,00 €.", texte)
        self.assertIn("à revendre, prix conseillé 89,00 €", self.reussir("achats"))
        texte = self.reussir("vente", 1, "--prix", "85")
        self.assertIn("Vente notée. Gain net réel : +31,55 €", texte)
        self.assertRegex(texte, r"Prix de référence du set 75257, ajusté par vos ventes : 8\d,\d\d €")
        self.assertIn("revendu, gain réel +31,55 €", self.reussir("achats"))

    def test_avec_des_options(self):
        lien = self.site.annonces[self.affaire].lien
        self.reussir("achat", lien, "--prix", "40", "--frais", "6,50", "--date", "28/02/2026")
        self.reussir("vente", 1, "--prix", "80,50 €", "--frais", "0", "--date", "02/03/2026")
        self.assertIn("payé 46,50 €", self.reussir("achats"))
        self.assertIn("gain réel +34,00 €", self.reussir("achats"))

    def test_en_repondant_aux_questions(self):
        texte = self.reussir("achat", reponses=f"{self.affaire}\nbeaucoup\n42\n\n\n")
        self.assertIn("écrivez un montant", texte)
        self.assertIn("Achat n° 1 noté : 49,45 € en tout", texte)            # 42 + les frais proposés (2,95 + 4,50)
        texte = self.reussir("vente", reponses="1\n85\n\n\n")
        self.assertIn("Gain net réel : +34,55 €", texte)

    def test_un_set_trouve_ailleurs_et_un_neuf(self):
        self.assertIn("LEGO 75257 Faucon Millenium", self.reussir("achat", "75257", "--prix", "30", "--frais", "0"))
        self.reussir("achat", "10294", "--neuf", "--prix", "300", "--frais", "0", "--libelle", "Titanic du voisin")
        self.assertIn("Titanic du voisin", self.reussir("achats"))
        self.assertEqual(self.sur_disque("SELECT famille FROM achats WHERE numero = '10294'"), "neuf")
        texte = self.reussir("achat", "42115", "--prix", "200", "--frais", "0", reponses="peut-être\noui\n\n")
        self.assertIn("répondez par oui ou non", texte)
        self.assertEqual(self.sur_disque("SELECT famille FROM achats WHERE numero = '42115'"), "neuf")

    def test_un_lot_vendu_en_deux_fois(self):
        lot = self.site.publier("Lot LEGO 75257 + 42115", 60, vendeur="papa_range")
        self.horloge.avancer(25 * HEURE)
        self.reussir("tournee")
        self.reussir("achat", lot)
        texte = self.reussir("vente", 1, "--prix", "85", "--set", "75257", "--reste")
        self.assertIn("pour l’instant", texte)
        self.reussir("vente", 1, "--prix", "150", "--set", "42115")
        self.assertEqual(self.lancer("vente", 1, "--prix", "10")[0], 1)

    def test_une_annonce_jamais_vue(self):
        texte = self.reussir("achat", "123456789012", "--prix", "50", "--frais", "5", reponses="10294\n\n\n")
        self.assertIn("Je n'ai jamais vu cette annonce", texte)
        self.assertEqual(self.sur_disque("SELECT numero || famille FROM achats"), "10294occasion")

    def test_les_erreurs(self):
        self.reussir("achat", self.affaire)
        for arguments, attendu in ((("achat", self.affaire), "déjà dans vos achats"), (("achat",), "il manque une réponse"),
                                   (("achat", "75257", "--prix", "gratuit"), "écrivez un montant"),
                                   (("achat", "75257", "--prix", "5", "--date", "demain"), "date illisible"),
                                   (("vente", "99", "--prix", "5"), "je ne trouve pas l'achat"),
                                   (("vente", "1", "--prix", "-5"), "écrivez un montant")):
            code, texte = self.lancer(*arguments)
            self.assertEqual(code, 1, texte)
            self.assertIn(attendu, texte)
        self.reussir("vente", 1, "--prix", "80")
        self.assertIn("Aucun achat à revendre", self.lancer("vente")[1])

    def test_ctrl_c_pendant_une_question(self):
        code, texte = self.lancer("achat", reponses="")
        self.assertEqual(code, 1)
        self.assertIn("Interrompu", texte)
        self.assertEqual(self.sur_disque("SELECT COUNT(*) FROM achats"), 0)

    def test_un_achat_note_apres_coup_entre_dans_le_bilan_deja_ecrit(self):
        self.reussir("bilan")
        self.reussir("achat", self.affaire)
        self.assertIn("1 achat noté", self.lire("bilans/bilan-2026-S10.md"))


class LigneDeCommande(AvecCommandes):
    def test_aide_en_francais(self):
        for arguments in ((), ("--help",)):
            texte = self.reussir(*arguments)
            self.assertIn("Usage : python3 chasse.py COMMANDE", texte)
            for commande in ("demo", "verifier", "tournee", "surveiller", "etat", "reprendre", "importer", "prix", "brouillon",
                             "achat", "vente", "achats", "bilan"):
                self.assertRegex(texte, rf"(?m)^  {commande}\b")
        self.assertIn("prix payé pour l'article", self.reussir("achat", "--help"))

    def test_fautes_de_frappe(self):
        for arguments in (("tourne",), ("importer",), ("achat", "--prx", "3")):
            code, texte = self.lancer(*arguments)
            self.assertEqual(code, 2)
            self.assertIn("Erreur :", texte)
            self.assertNotRegex(texte, r"invalid|required|unrecognized|choose")

    def test_sans_configuration(self):
        (self.dossier / "configuration.ini").unlink()
        shutil.copy(Path(__file__).parent.parent / "configuration.exemple.ini", self.dossier)
        code, texte = self.lancer("tournee")
        self.assertEqual(code, 1)
        self.assertIn(f"cp {self.dossier / 'configuration.exemple.ini'} {self.dossier / 'configuration.ini'}", texte)

    def test_un_autre_fichier_de_reglages(self):
        autre = self.dossier / "ailleurs" / "vintage.ini"
        autre.parent.mkdir()
        autre.write_text("[zone Vintage]\nsets = 6080\n", encoding="utf-8")
        self.reussir("--config", autre, "tournee")
        self.assertTrue((autre.parent / "donnees" / "chasse.db").exists())
        self.assertIn("6080", self.pages_demandees()[0])

    def test_un_dossier_ou_une_base_inutilisable(self):
        self.cfg.dossier.mkdir()
        (self.cfg.dossier / "chasse.db").write_bytes(b"ceci n'est pas une base" * 100)
        code, texte = self.lancer("etat")
        self.assertEqual(code, 1)
        self.assertIn("Si la base est abîmée, remettez votre sauvegarde", texte)
        shutil.rmtree(self.cfg.dossier)
        self.cfg.dossier.write_text("un fichier à la place du dossier")
        self.assertIn("Erreur : impossible d'ouvrir le dossier", self.lancer("etat")[1])

    def test_un_affichage_coupe_ne_fait_pas_de_bruit(self):
        """« … | head » : le lecteur s'en va avant la fin. (Des commandes qui ne demandent rien à Internet.)"""
        for tampon in ("", "1"):
            for commande in ("etat", "prix", "--help"):
                lecture, ecriture = os.pipe()
                os.close(lecture)
                with os.fdopen(ecriture, "w") as sortie:
                    fini = subprocess.run(
                        [sys.executable, PROGRAMME, "--config", self.dossier / "configuration.ini", commande], stdout=sortie,
                        stderr=subprocess.PIPE, text=True, env={**os.environ, "PYTHONUNBUFFERED": tampon}, timeout=60)
                self.assertEqual((fini.returncode, fini.stderr), (0, ""), (commande, tampon))

    def test_la_tournee_va_au_bout_meme_si_l_ecran_se_ferme(self):
        class EcranFerme(io.StringIO):
            def write(self, texte):
                raise BrokenPipeError
        self.marche()
        self.site.publier("LEGO 75257", 45, vendeur="claire_b")
        with contextlib.redirect_stdout(EcranFerme()), self.assertRaises(BrokenPipeError):       # rattrapée dans chasse.py
            principal(["tournee"], self.dossier, horloge=self.horloge, dormir=self.horloge.dormir, transport=self.site)
        self.assertIn("BONNE AFFAIRE", self.alertes)
        self.assertIn("Tournée finie", self.journal)

    def test_les_remarques_sur_les_reglages_s_affichent(self):
        self.regler("[reperage]\nseuil_afaire = 40\n[zone A]\nsets = 75257\n")
        self.assertIn("Vouliez-vous écrire « seuil_affaire » ?", self.reussir("tournee"))


class Demonstration(unittest.TestCase):
    """La démonstration doit montrer chaque fonction demandée, à n'importe quelle date."""

    def test_elle_montre_tout(self):
        with tempfile.TemporaryDirectory() as temporaire:
            dossier, lignes = Path(temporaire) / "demo", []
            self.assertEqual(demonstration.lancer(dossier, DEPART, lignes.append), 0)
            alertes = (dossier / "alertes.md").read_text(encoding="utf-8")
            titres = re.findall(r"^## (.*)$", alertes, re.M)
            self.assertIn("SURVEILLANCE ARRÊTÉE", titres[0])
            for genre in ("BONNE AFFAIRE · LEGO 10294", "LOT INTÉRESSANT", "VENDEUR QUI BRADE · tout_doit_partir",
                          "⚠ AVERTISSEMENT, risque d'arnaque · LEGO 10276"):
                self.assertTrue(any(genre in t for t in titres), genre)
            for ecarte in ("Notice", "Boîte vide", "incomplet"):
                self.assertNotIn(ecarte, alertes)
            self.assertIn("**DÉMONSTRATION", alertes)
            self.assertGreaterEqual(len(list((dossier / "bilans").iterdir())), 2)
            self.assertGreaterEqual(len(list((dossier / "brouillons").iterdir())), 2)
            texte = "\n".join(lignes)
            for morceau in ("tout_doit_partir", "gain réel", "Notice LEGO Titanic", "l'outil s'est arrêté tout seul"):
                self.assertIn(morceau, texte)
            # Relancée, elle repart de zéro ; un dossier qui ne lui appartient pas est laissé intact.
            (dossier / demonstration.MARQUE).unlink()
            self.assertEqual(demonstration.lancer(dossier, DEPART, lignes.append), 1)
            self.assertTrue((dossier / "alertes.md").exists())

    def test_ses_reglages_sont_sans_faute(self):
        with tempfile.TemporaryDirectory() as temporaire:
            chemin = Path(temporaire) / "configuration.ini"
            chemin.write_text(demonstration.REGLAGES, encoding="utf-8")
            self.assertEqual(configuration.lire(chemin).remarques, [])


if __name__ == "__main__":
    unittest.main()
