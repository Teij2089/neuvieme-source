"""La photo des prix : médiane, fourchette, vitesse de revente, leçons des vraies ventes."""

from __future__ import annotations

import unittest

from briques.affaires import Evaluateur
from briques.base import DISPARUE, VENDUE, AnnonceVue, Fiche, Vendeur
from briques.outils import HEURE, JOUR
from briques.prix import Prix, mediane_de_survie, nom_probable, quartiles
from briques.titres import NEUF, OCCASION

from .atelier import Essai


class PrixHabituel(Essai):
    def prix(self) -> Prix:
        return Prix(self.base, self.cfg.reperage, self.horloge())

    def test_quartiles(self):
        self.assertEqual(quartiles([100, 200, 300, 400, 500]), (200, 300, 400))
        self.assertEqual(quartiles([700]), (700, 700, 700))

    def test_mediane_et_fourchette_par_numero_de_set(self):
        for prix in (80, 85, 90, 95, 100):
            self.annonce("LEGO 75257 Faucon", prix)
        for prix in (400, 420, 440, 460, 480):
            self.annonce("LEGO 10294 Titanic", prix)
        faucon, titanic = self.prix().reference("75257", OCCASION), self.prix().reference("10294", OCCASION)
        self.assertEqual((faucon.bas, faucon.mediane, faucon.haut, faucon.nb), (8500, 9000, 9500, 5))
        self.assertEqual((titanic.bas, titanic.mediane, titanic.haut), (42000, 44000, 46000))

    def test_pas_de_prix_sans_assez_d_annonces(self):
        self.cote(nombre=4)
        self.assertIsNone(self.prix().reference("75257", OCCASION))
        self.annonce(prix=89)
        self.assertIsNotNone(self.prix().reference("75257", OCCASION))

    def test_l_occasion_n_est_jamais_comparee_au_neuf(self):
        self.cote(mediane=150, etat="Neuf avec étiquette")
        self.assertIsNone(self.prix().reference("75257", OCCASION))
        self.cote(mediane=90, etat="Bon état")
        self.assertEqual(self.prix().reference("75257", OCCASION).mediane, 9000)
        self.assertEqual(self.prix().reference("75257", NEUF).mediane, 15000)

    def test_notices_boites_vides_et_incomplets_ne_faussent_pas_le_prix(self):
        self.cote(mediane=89)
        for titre in ("Notice LEGO 75257", "Boîte vide LEGO 75257", "LEGO 75257 incomplet", "Figurine LEGO 75257 Rey",
                      "Kit LED pour LEGO 75257", "Lot LEGO 75257 + 75192"):
            self.annonce(titre, 9)
            self.annonce(titre, 9, description="En bon état.")           # sa page une fois lue
        reference = self.prix().reference("75257", OCCASION)
        self.assertEqual((reference.mediane, reference.nb), (8900, 9))

    def test_des_prix_trop_disperses_ne_font_pas_une_reference(self):
        for prix in (10, 12, 15, 90, 95, 100, 400):
            self.annonce(prix=prix)
        self.assertIsNone(self.prix().reference("75257", OCCASION))

    def test_les_vieilles_annonces_sortent_de_la_photo(self):
        self.cote(mediane=60)
        self.horloge.avancer(120 * JOUR)
        self.cote(mediane=90)
        self.assertEqual(self.prix().reference("75257", OCCASION).mediane, 9000)

    def test_le_nom_du_set_vient_des_titres(self):
        for titre in ("LEGO 21318 Cabane dans l'arbre", "Lego ideas 21318 cabane dans l'arbre complet", "LEGO Ideas 21318 Cabane dans l’arbre neuf",
                      "lego 21318"):
            self.annonce(titre, 180)
        self.assertEqual(nom_probable(self.base, "21318"), "Ideas Cabane dans l'Arbre")
        self.assertEqual(nom_probable(self.base, "99999"), "")

    # --- Les vraies ventes corrigent les prix ----------------------------------------

    def vendre(self, prix: float, mediane: float, numero: str = "75257", famille: str = OCCASION) -> None:
        with self.base.cx:
            achat = self.base.cx.execute("""INSERT INTO achats (numero, famille, libelle, achete_le, prix, frais, termine)
                                            VALUES (?, ?, 'x', 0, 1, 0, 1)""", (numero, famille)).lastrowid
            self.base.cx.execute("""INSERT INTO ventes (achat_id, numero, famille, vendu_le, prix, frais, mediane)
                                    VALUES (?, ?, ?, ?, ?, 0, ?)""",
                                 (achat, numero, famille, int(self.horloge()), round(prix * 100), round(mediane * 100)))

    def test_une_vente_reelle_rapproche_le_prix_de_la_realite(self):
        self.cote(mediane=100)
        self.vendre(80, 100)
        reference = self.prix().reference("75257", OCCASION)
        self.assertEqual((reference.mediane, reference.nb_ventes), (10000, 1))
        self.assertLess(reference.prix, 10000)
        self.vendre(80, 100)
        self.assertLess(self.prix().reference("75257", OCCASION).prix, reference.prix)

    def test_une_vente_d_occasion_ne_change_pas_le_prix_du_neuf(self):
        self.cote(mediane=150, etat="Neuf avec étiquette")
        self.vendre(60, 100)
        self.assertEqual(self.prix().reference("75257", NEUF).prix, 15000)

    def test_la_correction_generale_attend_cinq_ventes_et_reste_bornee(self):
        self.cote("10294", mediane=400)
        for _ in range(4):
            self.vendre(80, 100)
        self.assertEqual(self.prix().correction(), 1.0)
        self.vendre(80, 100)
        self.assertAlmostEqual(self.prix().correction(), 0.9)            # à mi-chemin entre 1 et 0,8
        self.assertEqual(self.prix().reference("10294", OCCASION).prix, 36000)
        for _ in range(200):
            self.vendre(10, 100)
        self.assertEqual(self.prix().correction(), 0.7)


class VitesseDeRevente(Essai):
    def vitesse(self):
        return Prix(self.base, self.cfg.reperage, self.horloge()).vitesse("75257")

    def partir(self, jours: float, statut: str = VENDUE, vendeur: str | None = None) -> None:
        """Une annonce restée en ligne ce nombre de jours."""
        numero = self.annonce(vendeur=Vendeur(vendeur or f"v{self._suivant}", None))
        with self.base.cx:
            self.base.cx.execute("UPDATE annonces SET statut = ?, disparue_le = premiere_vue + ? WHERE id = ?",
                                 (statut, int(jours * JOUR), numero))

    def test_mediane_de_survie(self):
        self.assertEqual(mediane_de_survie([(1, True), (2, True), (3, True), (4, True)]), 2)
        self.assertIsNone(mediane_de_survie([(1, True), (30, False), (30, False)]))
        # Celles qui restent en ligne comptent : sans elles, on croirait à une vente en 2 jours.
        self.assertEqual(mediane_de_survie([(1, True), (2, True), (3, True), (10, False), (20, True), (30, False)]), 3)

    def test_il_faut_du_recul(self):
        self.partir(2)
        self.partir(3)
        self.assertIsNone(self.vitesse().jours)
        self.partir(4)
        vitesse = self.vitesse()
        self.assertEqual((vitesse.jours, vitesse.parties, vitesse.en_ligne), (3, 3, 0))

    def test_une_annonce_republiee_n_est_pas_une_vente(self):
        for jours in (2, 3):
            self.partir(jours)
        self.partir(4, DISPARUE, vendeur="retire_et_remet")
        self.assertEqual(self.vitesse().parties, 3)
        self.horloge.avancer(5 * JOUR)
        self.annonce(vendeur=Vendeur("retire_et_remet", None))
        self.assertEqual(self.vitesse().parties, 2)


class Disparitions(Essai):
    """Une annonce absente d'une page qui montre TOUT est partie."""

    def page(self, *numeros: int, complete: bool = True, attente: float = 6 * HEURE) -> None:
        vues = [AnnonceVue(n, "LEGO 75257 Faucon", 8900, f"https://www.vinted.fr/items/{n}") for n in numeros]
        self.base.enregistrer(vues, "adresse", "lego 75257", "zone", int(self.horloge()), complete)
        self.horloge.avancer(attente)

    def test_il_faut_deux_absences_de_suite(self):
        self.page(1, 2)
        self.page(1)
        self.assertEqual(self.base.annonce(2)["statut"], "en_ligne")
        self.page(1)
        partie = self.base.annonce(2)
        self.assertEqual(partie["statut"], DISPARUE)
        self.assertEqual(partie["disparue_le"] - partie["premiere_vue"], 3 * HEURE)   # entre la dernière vue et l'absence

    def test_une_absence_passagere_ne_compte_pas(self):
        self.page(1, 2)
        self.page(1)
        self.page(1, 2)
        self.page(1)
        self.assertEqual(self.base.annonce(2)["statut"], "en_ligne")

    def test_deux_passages_rapproches_ne_comptent_que_pour_un(self):
        self.page(1, 2)
        self.page(1, attente=600)
        self.page(1, attente=600)
        self.assertEqual(self.base.annonce(2)["statut"], "en_ligne")

    def test_une_page_partielle_ne_prouve_rien(self):
        self.page(1, 2)
        for _ in range(4):
            self.page(1, complete=False)
        self.assertEqual(self.base.annonce(2)["statut"], "en_ligne")

    def test_une_annonce_qui_revient_est_de_nouveau_en_ligne(self):
        self.page(1, 2)
        self.page(1)
        self.page(1)
        self.page(1, 2)
        self.assertEqual((self.base.annonce(2)["statut"], self.base.annonce(2)["disparue_le"]), ("en_ligne", None))


class Memoire(Essai):
    def test_la_date_d_arrivee_se_deduit_de_l_ordre_d_affichage(self):
        def page(*numeros):
            self.base.enregistrer([AnnonceVue(n, "LEGO 75257", 8900, "x") for n in numeros], "a", "t", "z", int(self.horloge()))
        page(10, 9, 8)
        self.assertIsNone(self.base.annonce(10)["publiee_le"])            # première visite : on ne sait rien
        self.horloge.avancer(4 * HEURE)
        page(12, 11, 10, 9, 5)
        attendu = int(self.horloge()) - 2 * HEURE
        self.assertEqual([self.base.annonce(n)["publiee_le"] for n in (12, 11)], [attendu, attendu])
        self.assertIsNone(self.base.annonce(5)["publiee_le"])             # remontée du bas de la page : ancienne

    def test_une_date_dans_le_futur_est_une_erreur_de_lecture(self):
        numero = self.annonce(age_jours=-3)
        self.base.enregistrer_fiche(numero, Fiche(publiee_le=int(self.horloge() + 3 * JOUR)), int(self.horloge()))
        self.assertIsNone(self.base.annonce(numero)["publiee_le"])

    def test_historique_des_prix(self):
        numero = self.annonce(prix=100)
        self.horloge.avancer(JOUR)
        vue = AnnonceVue(numero, "LEGO 75257 Faucon Millenium", 8000, "x")
        self.assertEqual(self.base.enregistrer([vue], "essai", "e", "e", int(self.horloge())).baisses, 1)
        self.assertEqual([l["prix"] for l in self.base.lignes("SELECT prix FROM prix_vus ORDER BY vu_le")], [10000, 8000])

    def test_une_page_moins_bavarde_n_efface_rien(self):
        numero = self.annonce(vendeur=Vendeur("5", "paul", 12, 4.5), etat="Bon état", description="complet")
        self.base.enregistrer([AnnonceVue(numero, "LEGO 75257 Faucon Millenium", 8900, "x", vendeur=Vendeur("5"))],
                              "essai", "e", "e", int(self.horloge()))
        annonce, vendeur = self.base.annonce(numero), self.base.vendeur("5")
        self.assertEqual((annonce["etat"], annonce["description"], annonce["marque"]), ("Bon état", "complet", "LEGO"))
        self.assertEqual((vendeur["pseudo"], vendeur["nb_avis"], vendeur["note"]), ("paul", 12, 4.5))

    def test_un_vendeur_connu_par_son_pseudo_puis_son_numero_reste_un_seul_vendeur(self):
        premiere = self.annonce(vendeur=Vendeur(None, "paul", 12, 4.5))
        seconde = self.annonce(vendeur=Vendeur("55", "paul"))
        troisieme = self.annonce(vendeur=Vendeur(None, "paul"))
        self.assertEqual({self.base.annonce(n)["vendeur_id"] for n in (premiere, seconde, troisieme)}, {"55"})
        self.assertEqual(self.base.valeur("SELECT COUNT(*) FROM vendeurs"), 1)
        self.assertEqual(self.base.vendeur("55")["nb_avis"], 12)

    def test_menage_sans_toucher_aux_achats(self):
        vieille, achetee = self.annonce(), self.annonce()
        with self.base.cx:
            self.base.cx.execute("INSERT INTO achats (annonce_id, libelle, achete_le, prix, frais) VALUES (?, 'x', 0, 1, 0)", (achetee,))
        self.horloge.avancer(400 * JOUR)
        recente = self.annonce()
        self.base.purger(int(self.horloge()) - 365 * JOUR)
        self.assertEqual([self.base.annonce(n) is not None for n in (vieille, achetee, recente)], [False, True, True])
        self.assertEqual(self.base.valeur("SELECT COUNT(*) FROM annonce_sets"), 2)

    def test_fiche_d_un_lot_revele_son_contenu(self):
        lot = self.annonce("Gros lot LEGO", 200)
        self.assertEqual(self.base.numeros(lot), [])
        self.base.enregistrer_fiche(lot, Fiche(description="Contient le 75257, le 10294 et le 42115"), int(self.horloge()))
        self.assertEqual(self.base.numeros(lot), ["10294", "42115", "75257"])
        self.assertIsNone(self.evaluer(lot).estimation)                    # aucun prix connu pour ces sets
        self.assertEqual(Evaluateur(self.base, self.cfg, self.horloge()).braderies(), [])


if __name__ == "__main__":
    unittest.main()
