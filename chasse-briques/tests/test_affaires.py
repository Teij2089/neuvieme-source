"""Le repérage : seuil, marge nette, score, drapeaux rouges, lots, vendeurs qui bradent."""

from __future__ import annotations

import unittest
from types import SimpleNamespace

from briques.affaires import (AFFAIRE, AVERTISSEMENT, PERTE, PRIX_NORMAL, SANS_REFERENCE, SCORE_BAS, Evaluateur,
                              calculer_marge)
from briques.base import VENDUE, AnnonceVue, Fiche, Vendeur
from briques.outils import HEURE, JOUR

from .atelier import Essai

FIABLE = Vendeur("7", "claire_b", 64, 4.9)


class Reperage(Essai):
    def test_un_prix_nettement_sous_la_mediane_est_une_affaire(self):
        self.cote(mediane=89)
        evaluation = self.evaluer(self.annonce(prix=45, vendeur=FIABLE))
        self.assertEqual(evaluation.verdict, AFFAIRE)
        self.assertEqual(evaluation.reference.mediane, 8900)
        self.assertAlmostEqual(evaluation.ecart, 1 - 45 / 89)

    def test_un_prix_ordinaire_n_en_est_pas_une(self):
        self.cote(mediane=89)
        self.assertEqual(self.evaluer(self.annonce(prix=80)).verdict, PRIX_NORMAL)

    def test_le_seuil_de_30_pour_cent_tombe_juste(self):
        self.cote(mediane=100)
        self.assertEqual(self.evaluer(self.annonce(prix=70, vendeur=FIABLE)).verdict, AFFAIRE)
        self.assertEqual(self.evaluer(self.annonce(prix=70.01, vendeur=FIABLE)).verdict, PRIX_NORMAL)

    def test_le_seuil_se_regle(self):
        for seuil, attendu in ((20, AFFAIRE), (25, PRIX_NORMAL)):
            self.regler(f"[reperage]\nseuil_affaire = {seuil}\nseuil_alerte = 0\n[zone A]\nsets = 75257\n")
            self.cote(mediane=100)
            self.assertEqual(self.evaluer(self.annonce(prix=78, vendeur=FIABLE)).verdict, attendu)

    def test_sans_prix_habituel_pas_de_conclusion(self):
        self.cote(nombre=3)
        self.assertEqual(self.evaluer(self.annonce(prix=5)).verdict, SANS_REFERENCE)

    def test_l_annonce_jugee_ne_compte_pas_dans_son_propre_prix_habituel(self):
        self.cote(nombre=5, mediane=100)
        evaluation = self.evaluer(self.annonce(prix=20, vendeur=FIABLE))
        self.assertEqual((evaluation.reference.nb, evaluation.reference.mediane), (5, 10000))

    def test_un_vendeur_ne_fait_pas_le_prix_habituel_a_lui_seul(self):
        self.cote(nombre=6, mediane=100)
        for _ in range(12):
            self.annonce(prix=50, vendeur=Vendeur("66", "dix_fois_le_meme", 50, 4.9))
        evaluation = self.evaluer(self.annonce(prix=50, vendeur=Vendeur("66", "dix_fois_le_meme", 50, 4.9)))
        self.assertEqual((evaluation.reference.mediane, evaluation.reference.nb), (10000, 6))
        self.assertEqual(self.evaluer(self.annonce(prix=60, vendeur=FIABLE)).reference.nb, 7)       # une seule voix

    def test_un_set_neuf_au_prix_de_l_occasion(self):
        self.cote(mediane=90, etat="Bon état")
        self.cote(mediane=150, etat="Neuf avec étiquette")
        neuf = self.evaluer(self.annonce(prix=95, etat="Neuf avec étiquette", vendeur=FIABLE))
        self.assertEqual((neuf.verdict, neuf.reference.famille), (AFFAIRE, "neuf"))
        self.assertEqual(self.evaluer(self.annonce(prix=95, etat="Bon état", vendeur=FIABLE)).verdict, PRIX_NORMAL)

    def test_seules_les_nouvelles_annonces_et_les_baisses_sont_examinees(self):
        ancienne = self.annonce(prix=45, vendeur=FIABLE)
        self.horloge.avancer(20 * JOUR)
        self.cote(mediane=89)
        self.base.enregistrer([AnnonceVue(ancienne, "LEGO 75257 Faucon Millenium", 4500, "x")], "essai", "e", "e", int(self.horloge()))
        self.assertEqual([e for e in Evaluateur(self.base, self.cfg, self.horloge()).evaluer_tout() if e.verdict == AFFAIRE], [])
        self.base.enregistrer([AnnonceVue(ancienne, "LEGO 75257 Faucon Millenium", 4400, "x")], "essai", "e", "e", int(self.horloge()))
        trouvees = [e for e in Evaluateur(self.base, self.cfg, self.horloge()).evaluer_tout() if e.verdict == AFFAIRE]
        self.assertEqual([e.annonce["id"] for e in trouvees], [ancienne])

    def test_une_annonce_reservee_ou_vendue_ne_compte_pas(self):
        self.cote(mediane=89)
        self.annonce(prix=45, vendeur=FIABLE, reservee=True)
        self.annonce(prix=45, vendeur=FIABLE, statut=VENDUE)
        self.assertFalse([e for e in Evaluateur(self.base, self.cfg, self.horloge()).evaluer_tout() if e.verdict == AFFAIRE])

    def test_un_vendeur_ignore(self):
        self.regler("[reperage]\nvendeurs_ignores = Claire_B\n[zone A]\nsets = 75257\n")
        self.cote(mediane=89)
        self.annonce(prix=45, vendeur=FIABLE)
        self.assertFalse([e for e in Evaluateur(self.base, self.cfg, self.horloge()).evaluer_tout() if e.verdict == AFFAIRE])


class MargeNette(Essai):
    FRAIS = SimpleNamespace(frais_vinted_fixe=70, frais_vinted_pourcent=5, port_moyen=450, port_moyen_lot=800,
                            revente_fixe=100, revente_pourcent=0)

    def test_le_calcul_pas_a_pas(self):
        # 45,00 + (0,70 + 5 % de 45,00) + 4,50 de port + 1,00 de frais de revente = 53,45 ; 89,00 - 53,45 = 35,55
        marge = calculer_marge(4500, 8900, self.FRAIS)
        self.assertEqual((marge.prix, marge.frais_vinted, marge.port, marge.frais_revente), (4500, 295, 450, 100))
        self.assertEqual((marge.mise, marge.cout_total, marge.gain), (5245, 5345, 3555))

    def test_le_calcul_dans_une_vraie_evaluation(self):
        self.cote(mediane=89)
        self.assertEqual(self.evaluer(self.annonce(prix=45, vendeur=FIABLE)).marge.gain, 3555)

    def test_le_total_affiche_par_vinted_remplace_l_estimation(self):
        self.assertEqual(calculer_marge(4500, 8900, self.FRAIS, prix_total=4820).frais_vinted, 320)
        self.assertEqual(calculer_marge(4500, 8900, self.FRAIS, prix_total=4000).frais_vinted, 295)   # total absurde : ignoré

    def test_les_cotisations_se_comptent_en_pourcentage_de_la_revente(self):
        frais = SimpleNamespace(**{**vars(self.FRAIS), "revente_pourcent": 12.3})
        self.assertEqual(calculer_marge(4500, 10000, frais).frais_revente, 100 + 1230)

    def test_un_lot_coute_plus_cher_a_envoyer_et_se_revend_en_plusieurs_fois(self):
        marge = calculer_marge(20000, 40000, self.FRAIS, en_lot=True, nb_reventes=3)
        self.assertEqual((marge.port, marge.frais_revente), (800, 300))

    def test_pas_d_alerte_a_perte(self):
        # 35 % sous le prix habituel, mais les frais mangent tout : 9,75 + 1,19 + 4,50 + 1,00 > 15
        self.cote(mediane=15)
        evaluation = self.evaluer(self.annonce(prix=9.75, vendeur=FIABLE))
        self.assertEqual(evaluation.verdict, PERTE)
        self.assertLess(evaluation.marge.gain, 0)

    def test_le_gain_minimum_se_regle(self):
        self.regler("[reperage]\ngain_net_minimum = 40\n[zone A]\nsets = 75257\n")
        self.cote(mediane=89)
        self.assertEqual(self.evaluer(self.annonce(prix=45, vendeur=FIABLE)).verdict, PERTE)


class Score(Essai):
    def test_le_calcul_a_la_main(self):
        self.cote(mediane=100)
        evaluation = self.evaluer(self.annonce(prix=55, vendeur=FIABLE))
        # prix : 45 % d'écart sur 60 % -> 0,75 x 50 = 37,5 ; vitesse inconnue -> 12,5 ; très bon état -> 18,75
        self.assertEqual({nom: round(p, 2) for nom, p in evaluation.points.items()}, {"prix": 37.5, "vitesse": 12.5, "état": 18.75})
        self.assertEqual((evaluation.score_brut, evaluation.score), (69, 69))

    def score(self, **details) -> int:
        details = {"prix": 60, "vendeur": FIABLE, **details}
        return self.evaluer(self.annonce(**details)).score

    def test_il_monte_avec_l_ecart_de_prix(self):
        self.cote(mediane=100)
        self.assertGreater(self.score(prix=50), self.score(prix=60))

    def test_il_monte_avec_l_etat(self):
        self.cote(mediane=100)
        scores = [self.score(etat=e) for e in ("Satisfaisant", "Bon état", "Très bon état")]
        self.assertEqual(scores, sorted(scores))
        self.assertEqual(len(set(scores)), 3)

    def test_il_monte_avec_la_vitesse_de_revente(self):
        scores = []
        for jours in (60, 20, 2):
            self.regler(self.REGLAGES)
            self.cote(mediane=100)
            with self.base.cx:
                self.base.cx.execute("UPDATE annonces SET statut = 'vendue', disparue_le = premiere_vue + ?", (jours * JOUR,))
            scores.append(self.score())
        self.assertEqual(scores, sorted(scores))
        self.assertEqual(scores[2] - scores[0], 25)

    def test_il_baisse_avec_les_risques(self):
        self.cote(mediane=100)
        for points, details in ((0, {}), (5, {"vendeur": Vendeur("8", "discret")}), (15, {"description": "Quelques pièces jaunies"}),
                                (25, {"description": "Il manque des pièces"})):
            evaluation = self.evaluer(self.annonce(**{"prix": 60, "vendeur": FIABLE, **details}))
            self.assertEqual(evaluation.score_brut - evaluation.score, points, details)

    def test_le_poids_de_chaque_critere_se_regle(self):
        self.regler("[score]\npoids_ecart = 100\npoids_vitesse = 0\npoids_etat = 0\n[zone A]\nsets = 75257\n")
        self.cote(mediane=100)
        self.assertEqual(self.score(prix=40), 100)

    def test_sous_le_seuil_d_alerte_rien_n_est_signale(self):
        for seuil, attendu in ((69, AFFAIRE), (70, SCORE_BAS)):
            self.regler(f"[reperage]\nseuil_alerte = {seuil}\n[zone A]\nsets = 75257\n")
            self.cote(mediane=100)
            self.assertEqual(self.evaluer(self.annonce(prix=55, vendeur=FIABLE)).verdict, attendu)


class DrapeauxRouges(Essai):
    def setUp(self):
        super().setUp()
        self.cote(mediane=100)

    def codes(self, **details) -> tuple[str, set[str]]:
        evaluation = self.evaluer(self.annonce(**{"prix": 55, "vendeur": FIABLE, **details}))
        return evaluation.verdict, {s.code for s in evaluation.drapeaux_rouges}

    def inscrit(self, jours: float) -> int:
        return int(self.horloge() - jours * JOUR)

    def test_vendeur_tres_recent_sans_avis(self):
        self.assertEqual(self.codes(vendeur=Vendeur("9", "nouveau", 0, None, self.inscrit(3))),
                         (AVERTISSEMENT, {"vendeur_recent_sans_avis"}))

    def test_vendeur_sans_avis_dont_l_anciennete_n_est_pas_affichee(self):
        self.assertEqual(self.codes(vendeur=Vendeur("9", "nouveau", 0)), (AVERTISSEMENT, {"vendeur_sans_avis"}))

    def test_un_debutant_inscrit_depuis_longtemps_n_est_pas_un_arnaqueur(self):
        self.assertEqual(self.codes(vendeur=Vendeur("9", "tranquille", 0, None, self.inscrit(400))), (AFFAIRE, set()))

    def test_un_vendeur_recent_mais_deja_note_non_plus(self):
        self.assertEqual(self.codes(vendeur=Vendeur("9", "actif", 8, 4.9, self.inscrit(3))), (AFFAIRE, set()))

    def test_prix_anormalement_bas(self):
        self.assertEqual(self.codes(prix=35), (AVERTISSEMENT, {"prix_anormal"}))         # -65 % tout juste
        self.assertEqual(self.codes(prix=36), (AFFAIRE, set()))

    def test_paiement_hors_de_vinted(self):
        for texte in ("Contactez-moi sur WhatsApp", "paiement par virement uniquement", "06 12 34 56 78", "on fait ça hors vinted",
                      "écrivez à jean.dupont@exemple.fr", "PayPal entre proches"):
            with self.subTest(texte):
                self.assertEqual(self.codes(description=texte), (AVERTISSEMENT, {"hors_vinted"}))
        for texte in ("Pas de virement, uniquement par Vinted", "Boîte de 48 x 37 cm, 1353 pièces", "ref 0612345678901"):
            with self.subTest(texte):
                self.assertEqual(self.codes(description=texte), (AFFAIRE, set()))

    def test_incoherences(self):
        self.cote(mediane=100, etat="Neuf avec étiquette")
        self.assertEqual(self.codes(etat="Neuf avec étiquette", description="il manque deux figurines"),
                         (AVERTISSEMENT, {"etat_contredit"}))
        self.assertEqual(self.codes(description="Je vends le set 75192 complet"), (AVERTISSEMENT, {"numeros_differents"}))
        self.assertEqual(self.codes(description="Le set 75257 complet, comme le 75192"), (AFFAIRE, set()))

    def test_un_avertissement_part_meme_si_le_risque_a_fait_chuter_le_score(self):
        evaluation = self.evaluer(self.annonce(prix=30, vendeur=Vendeur("9", "x", 0, None, self.inscrit(1)), description="whatsapp"))
        self.assertEqual((evaluation.verdict, evaluation.score), (AVERTISSEMENT, 0))

    def test_sans_avis_se_regle(self):
        self.regler("[arnaque]\nsans_avis_suffit = non\n[zone A]\nsets = 75257\n")
        self.cote(mediane=100)
        self.assertEqual(self.codes(prix=45, vendeur=Vendeur("9", "nouveau", 0)), (AFFAIRE, set()))

    def test_les_risques_ordinaires_ne_sont_pas_des_drapeaux_rouges(self):
        for details in ({"vendeur": Vendeur("9", "mal_note", 20, 3.2)}, {"description": "manque une pièce"},
                        {"description": "boîte abîmée, pièces jaunies"}, {"age_jours": 80}):
            with self.subTest(details):
                evaluation = self.evaluer(self.annonce(**{"prix": 50, "vendeur": FIABLE, **details}))
                self.assertEqual(evaluation.drapeaux_rouges, [])
                self.assertTrue(evaluation.signaux)


class Lots(Essai):
    def setUp(self):
        super().setUp()
        self.cote("75257", 95)
        self.cote("42115", 230, nom="Sian")

    def test_la_valeur_est_la_somme_des_sets(self):
        lot = self.evaluer(self.annonce("Lot LEGO 75257 + 42115", 160, vendeur=FIABLE))
        self.assertEqual((lot.verdict, lot.estimation.valeur, lot.estimation.sure), (AFFAIRE, 9500 + 23000, True))
        # 160 + (0,70 + 8,00) + 8,00 de port + 2 x 1,00 = 178,70 ; 325 - 178,70 = 146,30
        self.assertEqual(lot.marge.gain, 14630)

    def test_un_set_au_prix_inconnu_compte_pour_zero(self):
        lot = self.evaluer(self.annonce("Lot LEGO 75257 + 42115 + 99123", 160, vendeur=FIABLE))
        self.assertEqual((lot.estimation.valeur, lot.estimation.sure), (32500, False))
        self.assertIn(("set 99123", None), lot.estimation.detail)

    def test_du_vrac_vaut_son_poids_et_ses_figurines(self):
        lot = self.evaluer(self.annonce("LEGO vrac 5 kg + 40 figurines", 50, vendeur=FIABLE))
        self.assertEqual((lot.verdict, lot.estimation.valeur), (AFFAIRE, 5 * 1200 + 40 * 200))

    def test_a_defaut_de_poids_le_nombre_de_pieces(self):
        self.assertEqual(self.evaluer(self.annonce("Lot LEGO 2000 pièces", 20, vendeur=FIABLE)).estimation.valeur, 6000)

    def test_les_valeurs_du_vrac_se_reglent(self):
        self.regler("[lots]\nprix_kilo = 20\nprix_figurine = 5\n[zone A]\nsets = 75257\n")
        self.assertEqual(self.evaluer(self.annonce("LEGO vrac 2 kg + 10 figurines", 20)).estimation.valeur, 4000 + 5000)

    def test_la_description_revele_le_contenu(self):
        numero = self.annonce("Gros lot LEGO", 160, vendeur=FIABLE)
        self.assertEqual(self.evaluer(numero).verdict, SANS_REFERENCE)
        self.base.enregistrer_fiche(numero, Fiche(description="Il y a le 75257 et le 42115, complets."), int(self.horloge()))
        self.assertEqual(self.evaluer(numero).verdict, AFFAIRE)

    def test_un_lot_au_juste_prix_n_est_pas_signale(self):
        self.assertEqual(self.evaluer(self.annonce("Lot LEGO 75257 + 42115", 300, vendeur=FIABLE)).verdict, PRIX_NORMAL)


class VendeurQuiBrade(Essai):
    BRADEUR = Vendeur("77", "tout_doit_partir", 38, 4.8)

    def setUp(self):
        super().setUp()
        self.cote("75257", 95)
        self.cote("42115", 230, nom="Sian")

    def braderies(self):
        return Evaluateur(self.base, self.cfg, self.horloge()).braderies()

    def publier(self, nombre: int, prix: float = 70, vendeur: Vendeur = BRADEUR, age_jours: float = 0) -> None:
        for _ in range(nombre):
            self.annonce(prix=prix, vendeur=vendeur, age_jours=age_jours)

    def test_quatre_annonces_a_bas_prix_en_deux_jours(self):
        self.publier(3)
        self.assertEqual(self.braderies(), [])
        self.annonce("LEGO 42115 Sian", 150, vendeur=self.BRADEUR)
        (braderie,) = self.braderies()
        self.assertEqual((braderie.vendeur["pseudo"], len(braderie.basses)), ("tout_doit_partir", 4))
        self.assertEqual(braderie.drapeaux_rouges, [])

    def test_beaucoup_d_annonces_au_prix_normal_ne_comptent_pas(self):
        self.publier(3)
        self.publier(4, prix=95)
        self.assertEqual(self.braderies(), [])

    def test_des_annonces_etalees_dans_le_temps_non_plus(self):
        self.publier(3)
        self.publier(3, age_jours=10)
        self.assertEqual(self.braderies(), [])

    def test_vingt_pour_cent_tombe_juste(self):
        self.publier(4, prix=76)                                           # 95 - 20 % = 76
        self.assertEqual(len(self.braderies()), 1)

    def test_un_seul_signalement_par_periode(self):
        self.publier(4)
        with self.base.cx:
            self.base.cx.execute("INSERT INTO alertes (genre, cree_le, vendeur_id) VALUES ('vendeur', ?, '77')", (int(self.horloge()),))
        self.assertEqual(self.braderies(), [])
        self.horloge.avancer(49 * HEURE)
        self.publier(4)
        self.assertEqual(len(self.braderies()), 1)

    def test_un_bradeur_sans_avis_est_un_avertissement(self):
        self.publier(4, vendeur=Vendeur("78", "promo_flash", 0))
        self.assertTrue(self.braderies()[0].drapeaux_rouges)

    def test_les_reglages_comptent(self):
        self.regler("[vendeur_qui_brade]\nannonces_min = 6\n[zone A]\nsets = 75257\n")
        self.cote("75257", 95)
        self.publier(5)
        self.assertEqual(self.braderies(), [])
        self.publier(1)
        self.assertEqual(len(self.braderies()), 1)


if __name__ == "__main__":
    unittest.main()
