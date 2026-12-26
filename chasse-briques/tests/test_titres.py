"""Que vend vraiment une annonce ? Titres comme on en voit sur Vinted."""

from __future__ import annotations

import random
import time
import unittest

from briques import titres
from briques.titres import (ACCESSOIRE, AUTRE, INCONNU, LOT, NEUF, OCCASION, PARTIEL, SET, analyser, famille_etat,
                            mentions)

SETS = """
75192 | LEGO Star Wars 75192 Millennium Falcon UCS
75192 | Lego 75192
75192 | Lego réf 75192
75192 | Lego 75192 sans boîte
75192 | Lego 75192 avec vitrine
75192 | Lego 75192 aucune pièce manquante
75192 | Lego Star Wars 75192 completo senza scatola
10307 | LEGO® Icons 10307 La Tour Eiffel 10001 pièces
4842 | Lego Harry Potter 4842 - 2010
60198 | LEGO city 60198 train de marchandises 1226 pièces
60198 | Boîte de Lego City 60198 neuve
6080 | Lego 6080 château 1984
75313 | Lego 75313 complet avec notice et boîte
75313 | Lego 75313 complet notice boite
10278 | Lego 10278 complet, boîte et notice
75280 | Lego 75280 figurines complètes
10294 | Lego 10294 Titanic + éclairage led
10294 | LEGO 10294 Titanic complet - boîte + notice
21315 | Lego Ideas 21315 livre pop-up
42083 | Lego Technic 42083 Bugatti Chiron neuf scellé
42083 | LEGO Technic 42083 – Bugatti Chiron, Ensemble de construction
42083 | Lego Bugatti Chiron 42083 avec support mural
42083 | Lego 42083 il ne manque rien
10874 | Lego duplo 10874 train
928 | Lego set 928 galaxy explorer
497 | Lego réf: 497 vintage
6990 | Lego n°6990 monorail
6990 | Monorail lego 6990 9v
7965 | lego7965 millenium falcon
7965 | Lego 7965-1 Millennium
31141 | Lego 31141 3 en 1 rue principale
31109 | Lego creator 3 en 1 31109 bateau pirate
75894 | Lego speed champions 75894 2 voitures
75257 | Lego 75257 7 figurines 1353 pièces complet
71374 | Lego 71374 Nintendo NES
75252 | Lego star wars 75252 star destroyer 850€
42115 | Lego 42115 neuf boîte abîmée
10497 | Lego 10497 notice incluse
10497 | Lego 10497 Galaxy explorer 90 ans
42100 | Lego Technic 42100 pelleteuse liebherr complète avec notice, sans boîte
21309 | Lego 21309 Saturn V 1969 pièces
60052 | Lego 60052 train cargo + rails
76139 | Lego 76139 batmobile 1989 neuf
42143 | Lego - 42143 - Ferrari Daytona SP3 - Neuf
4558 | Lego train 9 volts 4558
8880 | LEGO 8880 Super Car technic vintage 1994
41340 | Lego Friends 41340 maison de l'amitié 100% complet
71043 | Lego hogwarts castle 71043 + 5 figurines
31313 | Lego mindstorms ev3 31313
10252 | Lego VW 10252 coccinelle 1960
910001 | lego 910001 bricklink
5008325 | Lego 5008325 cadeau vip
10305 | Lego chevalier forteresse 10305 4514 pcs
75159 | LEGO Star Wars 75159 Etoile de la mort UCS - 4016 pièces- 23 figurines
10188 | Lego 10188 (Etoile de la mort) 3803
42056 | Lego 42056 porsche 2704
10698 | Lego 10698 boîte de briques créatives
42009 | Lego Technic 42009 grue mobile mk2, 2606 pièces
76210 | LEGO Marvel 76210 Hulkbuster NEUF SCELLE
41807 | LEGO Dots 41807 kit bracelets
30654 | Polybag lego 30654 neuf
"""
SETS_INCOMPLETS = """
Lego 75192 sans figurines
Lego 75192 incomplet
Lego 10294 Titanic - 1 pièce manquante
Lego star wars 75192 manque quelques pièces
Lego 71043 sans les minifigs
Lego City 60110 caserne de pompiers sans figurine
LEGO 75192 ohne Figuren
LEGO 75192 sin minifiguras
"""
LOTS = """
70657 70620 | Lego ninjago 70657 + 70620
75105 7965 | Lego 75105, 7965 faucon millenium
75105 7965 | Lego 75105 et 7965
10280 10281 | Lego 10280 et 10281 fleurs
60123 60124 60125 | 3 sets lego city 60123 60124 60125
75301 75300 | Lot 2 boîtes lego neuves 75301 75300
75257 75301 | Lego star wars 75257 + 75301 + figurines
6929 6930 | Lego vaisseau 6929 6930 classic space
75267 75280 75283 75320 | LEGO Star Wars - Lot de 4 battle packs 75267 75280 75283 75320
| Lot lego vrac 3kg
| Lego vrac 1,5kg
| Lot de 25 minifigurines lego
| Lego star wars 7 figurines
| Lot lego 500 pièces environ
| Lot de 2000 lego
| Lot lego 1000
| Lot lego 5 kg + 40 figurines
| Gros sac de lego
| Bac lego en vrac
| Grand lot lego 8kg + notices
| Lot de lego avec boite de rangement
| Lego Ninjago lot
"""
PARTIELS = """
Notice lego 75192
LEGO - notice 75192
Lego 75192 notice
Lego star wars notice 75192
Lot de notices lego
Lego 75192 istruzioni
Boîte vide Lego 75192
Boite lego 75192 vide
Boîte et notice Lego 10294
Lego box 75192 empty
LEGO 75192 nur Karton
Planche de stickers lego 42083
Figurine lego star wars sw0585
Figurine Lego Star Wars clone 75280
Batman figurine lego 2006
Figurines Lego star Wars à l'unité 6
Lego Minifigures 71051 série 26
Plaque de base lego 48x48 10701
lot x2 Plaque 2x4 avec broches gris foncé 4509884 pièce détachée Lego #B35
Recherche lego 75192
Lego 75192 réservé à Julie
"""
ACCESSOIRES = """
Kit LED pour Lego 75192
Vitrine plexiglas lego 75192
Support mural pour Lego Bugatti 42083
Boîte de rangement lego
T-shirt lego 10 ans
Jeu switch lego marvel
Lego Harry Potter ps4
Puzzle 1000 pièces lego
Livre lego star wars encyclopédie
"""
AUTRES = """
Compatible lego 75192 lepin 05132
Playmobil château 4865
LEGO MOC star wars
Briques type lego 3 kg
"""
INCONNUS = """
Lego star wars vaisseau
Lego 928 galaxy explorer
LEGO 2020 calendrier
"""


def lignes(texte: str) -> list[str]:
    return [ligne.strip() for ligne in texte.strip().splitlines()]


class Nature(unittest.TestCase):
    def verifier(self, texte: str, nature: str) -> None:
        for titre in lignes(texte):
            with self.subTest(titre):
                self.assertEqual(analyser(titre).nature, nature)

    def test_un_set_et_son_numero(self):
        for ligne in lignes(SETS):
            numero, titre = ligne.split(" | ")
            with self.subTest(titre):
                lu = analyser(titre)
                self.assertEqual((lu.nature, lu.numeros, lu.incomplet), (SET, (numero,), False))

    def test_un_set_incomplet_est_repere(self):
        for titre in lignes(SETS_INCOMPLETS):
            with self.subTest(titre):
                lu = analyser(titre)
                self.assertEqual((lu.nature, lu.incomplet), (SET, True))

    def test_un_lot_et_les_sets_qu_il_contient(self):
        for ligne in lignes(LOTS):
            numeros, titre = ligne.split("|")
            with self.subTest(titre):
                lu = analyser(titre)
                self.assertEqual((lu.nature, list(lu.numeros)), (LOT, numeros.split()))

    def test_une_notice_ou_une_boite_vide_n_est_pas_un_set(self):
        self.verifier(PARTIELS, PARTIEL)

    def test_un_accessoire_n_est_pas_un_set(self):
        self.verifier(ACCESSOIRES, ACCESSOIRE)

    def test_une_copie_n_est_pas_du_lego(self):
        self.verifier(AUTRES, AUTRE)

    def test_sans_numero_lisible(self):
        self.verifier(INCONNUS, INCONNU)

    def test_la_marque_suffit_quand_le_titre_ne_dit_pas_lego(self):
        self.assertEqual(analyser("Faucon Millenium 75257", "LEGO").numeros, ("75257",))
        self.assertEqual(analyser("Faucon Millenium 75257", None).nature, AUTRE)

    def test_un_numero_suivi_est_reconnu_meme_ambigu(self):
        self.assertEqual(analyser("Lego 1989 batmobile").numeros, ())
        self.assertEqual(analyser("Lego 1989 batmobile", connus=frozenset({"1989"})).numeros, ("1989",))


class Quantites(unittest.TestCase):
    def test_poids_pieces_figurines(self):
        for titre, attendu in (("Lot lego 5 kg + 40 figurines", (5000, None, 40)), ("lego vrac 1kg500", (1500, None, None)),
                               ("Lego vrac 1,5kg", (1500, None, None)), ("Lot lego vrac 800 g", (800, None, None)),
                               ("Lot de 2000 lego", (None, 2000, None)), ("Lot lego 500 pièces environ", (None, 500, None))):
            with self.subTest(titre):
                lu = analyser(titre)
                self.assertEqual((lu.poids_g, lu.nb_pieces, lu.nb_figurines), attendu)

    def test_la_description_complete_un_lot(self):
        lu = titres.analyser_description("Lot avec le 75257, le 42115 et le 10294, environ 6 kg et 12 figurines")
        self.assertEqual((lu.numeros, lu.poids_g, lu.nb_figurines), (("75257", "42115", "10294"), 6000, 12))


class Etat(unittest.TestCase):
    def test_famille(self):
        for etat, titre, attendu in (
                ("Neuf avec étiquette", "Lego 75192", NEUF), ("Neuf sans étiquette", "Lego 75192 jamais monté", NEUF),
                ("Neuf sans étiquette", "Lego 75192 déjà monté", OCCASION), ("Neuf sans étiquette", "Lego 75192 sans boite", OCCASION),
                ("Neuf avec étiquette", "Lego 75192 jamais ouvert, boîte abîmée", NEUF),
                ("Très bon état", "Lego 75192 neuf scellé", OCCASION), (None, "Lego 75192 scellé", NEUF), (None, "Lego 75192", None)):
            with self.subTest(etat=etat, titre=titre):
                self.assertEqual(famille_etat(etat, titre), attendu)

    def test_ce_que_dit_le_vendeur(self):
        dit = mentions("Complet avec notice, sans boîte")
        self.assertEqual((dit["complet"], dit["notice"], dit["boite"]), (True, True, False))
        dit = mentions("sans boîte ni notice, il manque une pièce")
        self.assertEqual((dit["complet"], dit["notice"], dit["boite"]), (False, False, False))
        self.assertEqual(set(mentions("Lego 75192").values()), {None})


class Solidite(unittest.TestCase):
    def test_un_titre_piege_ne_bloque_pas_le_programme(self):
        debut = time.perf_counter()
        for piege in ("lego " + "a" * 50_000, "lego " + "1" * 50_000, "lego " + "avec les " * 9_000, "lego " + "boite " * 9_000,
                      "lego " + "1 x " * 9_000, "lego " + "12.345 " * 9_000, "\x00\u202e" * 5_000):
            analyser(piege)
            titres.analyser_description(piege)
            mentions(piege[:5000])
        self.assertLess(time.perf_counter() - debut, 5)

    def test_n_importe_quel_titre_est_accepte(self):
        hasard = random.Random(1)
        lettres = "lego LEGO 75192 0123456789 kg pièces x+&,./-'’«»€°#éè\n\t\U0001f9f1" + "abc "
        for _ in range(3000):
            analyser("".join(hasard.choice(lettres) for _ in range(hasard.randrange(60))))


if __name__ == "__main__":
    unittest.main()
