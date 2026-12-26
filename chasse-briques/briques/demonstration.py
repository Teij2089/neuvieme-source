"""La démonstration : plusieurs semaines de surveillance en quelques secondes.

Aucune connexion à Internet : l'outil, le vrai, travaille sur un faux site dont
les vendeurs, les annonces et les prix sont inventés.
"""

from __future__ import annotations

import random
import shutil
import time
from datetime import datetime, timedelta
from pathlib import Path

from . import achats, alertes, configuration, journal
from .base import Base
from .faux_vinted import PAGE_CONTROLE, FauxVinted, Horloge
from .outils import HEURE, JOUR, date_heure, ecrire_fichier, euros, pluriel, texte_sur
from .tournee import Tournee
from .vinted import Reponse, Vinted

AVIS = "DÉMONSTRATION : vendeurs, annonces et prix sont inventés, les liens ne mènent nulle part."
MARQUE = "demonstration.txt"

REGLAGES = f"""# {AVIS}
[rythme]
entre_tournees_min = 90
entre_tournees_max = 180
revoir_themes_heures = 6

[fichiers]
dossier = .

[zone Sets suivis]
sets = 10294, 10276, 21318, 42115, 75257, 76405

[zone Thèmes]
themes = star wars, technic

[zone Lots]
mots_cles = lot lego, lego vrac
"""

# numéro : (nom, prix habituel en euros, délai de vente habituel en jours)
SETS = {
    "10294": ("Titanic", 480, 8), "10276": ("Colisée", 400, 25), "21318": ("Ideas Cabane dans l'arbre", 180, 6),
    "42115": ("Technic Lamborghini Sian", 230, 15), "75257": ("Star Wars Faucon Millenium", 95, 5),
    "76405": ("Harry Potter Poudlard Express", 380, 30),
}
TITRES = ("LEGO {numero} {nom}", "Lego {nom} {numero} complet avec notice", "LEGO {nom} ref {numero}",
          "Lego {numero} {nom} avec boîte et notice", "{nom} Lego {numero}")
ETATS = ("Très bon état", "Très bon état", "Bon état", "Bon état", "Neuf sans étiquette")


class Scenario:
    """Ce qui arrive sur le faux site, heure par heure."""

    def __init__(self, debut: float, semaine: float, hasard: random.Random, horloge: Horloge):
        self.site, self.hasard, self.horloge = FauxVinted(horloge), hasard, horloge
        self.annonces: dict[str, int] = {}
        self._agenda: list[tuple[float, object]] = []
        for numero, (nom, prix, delai) in SETS.items():
            for rang in range(9):                         # déjà en ligne au départ
                self._prevoir_vente(numero, nom, prix, delai, debut - rang * JOUR, debut)
            for rang in range(int(28 * 9 / max(delai, 7))):
                self._prevoir_vente(numero, nom, prix, delai, debut + hasard.uniform(0, 28 * JOUR), debut)
        mardi = semaine + JOUR + 10 * HEURE
        for moment, nom, details in (
            (mardi, "affaire", dict(titre="LEGO Titanic 10294 complet avec boîte et notice", prix=290,
                                    etat="Très bon état", vendeur=("claire_b", 64, 4.9, 900),
                                    description="Monté une fois, rien ne manque. Boîte et notice en bon état.")),
            (mardi + 3 * HEURE, "notice", dict(titre="Notice LEGO Titanic 10294", prix=25, etat="Bon état")),
            (mardi + 4 * HEURE, "boite", dict(titre="Boîte vide LEGO Colisée 10276", prix=30, etat="Bon état")),
            (mardi + JOUR, "lot", dict(titre="Lot LEGO 75257 + 42115 + 21318", prix=260, etat="Très bon état",
                                       vendeur=("papa_range", 21, 4.8, 400),
                                       description="Mon fils n'y joue plus. Les trois sets sont complets.")),
            (mardi + 2 * JOUR, "arnaque", dict(titre="LEGO Colisée 10276 neuf jamais ouvert", prix=95,
                                               etat="Neuf avec étiquette", vendeur=("promo_flash", 0, None, 4),
                                               description="Vente rapide, contactez-moi sur WhatsApp pour le paiement.")),
            (mardi + 2 * JOUR + 5 * HEURE, "vrac", dict(titre="LEGO vrac 6 kg + 20 figurines", prix=42, etat="Bon état",
                                                        vendeur=("grenier_vide", 12, 4.7, 700),
                                                        description="Tout le bac de mes enfants, en mélange.")),
            (mardi + 3 * JOUR, "incomplet", dict(titre="LEGO Lamborghini Sian 42115 incomplet", prix=140, etat="Bon état",
                                                 description="Il manque une dizaine de pièces.")),
        ):
            self._agenda.append((moment, lambda nom=nom, details=details: self._publier(nom, **details)))
        for rang, (numero, prix) in enumerate((("10294", 350), ("75257", 68), ("21318", 128), ("42115", 165), ("76405", 270))):
            titre = f"LEGO {SETS[numero][0]} {numero}"
            self._agenda.append((mardi + 3 * JOUR + 6 * HEURE + rang * 600, lambda rang=rang, titre=titre, prix=prix: self._publier(
                f"brade{rang}", titre=titre, prix=prix, etat="Bon état", vendeur=("tout_doit_partir", 38, 4.8, 1200),
                description="Je vide ma collection avant de déménager.")))
        self._agenda.sort(key=lambda e: e[0])

    def _prevoir_vente(self, numero: str, nom: str, prix: float, delai: float, publiee_le: float, debut: float) -> None:
        h = self.hasard
        titre = h.choice(TITRES).format(numero=numero, nom=nom)
        etat = h.choice(ETATS)
        demande = round(prix * h.triangular(0.86, 1.18, 1.0) * (1.25 if etat.startswith("Neuf") else 1))
        fin = max(publiee_le, debut) + h.expovariate(1 / (delai * 1.4)) * JOUR
        cle = f"{numero}-{publiee_le:.0f}-{h.random()}"
        vendeur = (f"vendeur_{h.randrange(400)}", h.randrange(3, 200), round(h.uniform(4.3, 5), 1), 500)
        self._agenda.append((max(publiee_le, debut), lambda: self._publier(
            cle, titre=titre, prix=demande, etat=etat, vendeur=vendeur, publiee_le=publiee_le)))
        self._agenda.append((fin, lambda: self.retirer(cle)))

    def _publier(self, nom: str, publiee_le: float | None = None, vendeur=("un_particulier",), **details) -> None:
        age = (self.horloge() - publiee_le) / JOUR if publiee_le is not None else 0
        self.annonces[nom] = self.site.publier(age_jours=age, vendeur=self.site.vendeur(*vendeur), **details)

    def retirer(self, nom: str) -> None:
        self.site.annonces[self.annonces[nom]].statut = "vendue"

    def avancer(self) -> None:
        while self._agenda and self._agenda[0][0] <= self.horloge():
            self._agenda.pop(0)[1]()


def lancer(dossier: Path, maintenant: float | None = None, dire=print) -> int:
    maintenant = time.time() if maintenant is None else maintenant
    if dossier.exists() and any(dossier.iterdir()) and not (dossier / MARQUE).exists():
        dire(f"Le dossier {dossier} contient autre chose qu'une démonstration : je n'y touche pas.")
        return 1
    shutil.rmtree(dossier, ignore_errors=True)
    ecrire_fichier(dossier / MARQUE, AVIS + "\nVous pouvez effacer ce dossier.\n")
    ecrire_fichier(dossier / "configuration.ini", REGLAGES)
    ecrire_fichier(dossier / "alertes.md", f"{alertes.TITRE_FICHIER}\n\n**{AVIS}**\n\n")
    dire(f"{AVIS}\nRien n'est demandé à Internet. Patientez quelques secondes…\n")

    lundi = datetime.fromtimestamp(maintenant).replace(hour=0, minute=0, second=0, microsecond=0)
    lundi -= timedelta(days=lundi.weekday())
    semaine = (lundi - timedelta(days=7)).timestamp()        # la semaine où il se passe quelque chose
    debut = (lundi - timedelta(days=21)).timestamp() + 8 * HEURE
    horloge, hasard = Horloge(debut), random.Random(75192)
    scenario = Scenario(debut, semaine, hasard, horloge)
    cfg = configuration.lire(dossier / "configuration.ini")
    base = Base(dossier / "chasse.db", cfg.sets_suivis)
    log = journal.ouvrir(dossier, ecran=False, horloge=horloge)
    try:
        while True:
            scenario.avancer()
            if horloge() >= maintenant - 3 * HEURE:          # pour finir, Vinted dit non
                horloge.instant = maintenant
                base.noter("robots_lu_le", int(maintenant))
                with base.cx:
                    base.cx.execute("UPDATE recherches SET faite_le = faite_le - ?", (JOUR,))
                scenario.site.imprevus.append(Reponse(403, "", PAGE_CONTROLE, {"cf-mitigated": "challenge"}))
            vinted = Vinted(base, cfg.rythme, scenario.site, horloge, horloge.dormir, hasard)
            fin = Tournee(base, cfg, log, vinted, horloge).faire()
            if fin.issue:
                break
            _acheter_et_revendre(base, cfg, scenario, semaine, horloge())
            horloge.avancer(hasard.uniform(cfg.rythme.entre_tournees_min, cfg.rythme.entre_tournees_max) * 60)
        _signer(dossier)
        _raconter(base, scenario, dossier, dire)
    finally:
        base.fermer()
        journal.fermer(log)
    return 0


def _acheter_et_revendre(base: Base, cfg, scenario: Scenario, semaine: float, maintenant: float) -> None:
    """Le Titanic et le lot sont achetés dès leur alerte, puis revendus en fin de semaine."""
    for nom in ("affaire", "lot"):
        annonce = scenario.annonces.get(nom)
        if annonce and base.valeur("SELECT 1 FROM alertes WHERE annonce_id = ?", annonce) \
                and not base.valeur("SELECT 1 FROM achats WHERE annonce_id = ?", annonce):
            achats.noter_achat(base, achats.proposer(base, cfg, maintenant, annonce), int(maintenant))
            scenario.retirer(nom)
    if maintenant > semaine + 5 * JOUR + 12 * HEURE and not base.valeur("SELECT 1 FROM ventes"):
        for achat in base.lignes("SELECT * FROM achats"):
            if achat["numero"]:
                achats.noter_vente(base, cfg, achat["id"], 45500, 100, int(maintenant), maintenant)
            else:
                achats.noter_vente(base, cfg, achat["id"], 9000, 100, int(maintenant), maintenant, "75257", reste=True)


def _signer(dossier: Path) -> None:
    for fichier in (*dossier.glob("bilans/*.md"), *dossier.glob("brouillons/*.md")):
        ecrire_fichier(fichier, f"> {AVIS}\n\n" + fichier.read_text(encoding="utf-8"))


def _raconter(base: Base, scenario: Scenario, dossier: Path, dire) -> None:
    pages = base.valeur("SELECT COUNT(*) FROM consultations")
    pauses = scenario.horloge.sommeils
    dire(f"Surveillance simulée : {pluriel(base.valeur('SELECT COUNT(*) FROM annonces'), 'annonce')} en "
         f"{pluriel(pages, 'page')}, une pause de {min(pauses):.0f} à {max(pauses):.0f} secondes avant chacune.\n")
    dire("Ce que l'outil a signalé")
    noms = {"affaire": "BONNE AFFAIRE", "lot": "LOT", "vendeur": "VENDEUR QUI BRADE", "avertissement": "AVERTISSEMENT"}
    for a in base.lignes("SELECT * FROM alertes WHERE genre != 'arret' ORDER BY id"):
        if a["genre"] == "vendeur":
            detail, objet = "", f"{a['titre']} : ses annonces sont listées dans l'alerte"
        else:
            detail = f", gain net estimé {euros(a['gain'], signe=True)}, score {a['score']}"
            objet = f"{texte_sur(a['titre'], 48)} à {euros(a['prix'])}"
        dire(f"  {date_heure(a['cree_le'])}  {noms[a['genre']]}{detail}\n{'':22}{objet}")
    dire("\nCe qu'il a écarté, malgré un prix très bas")
    for nom, raison in (("notice", "une notice seule n'est pas un set"), ("boite", "une boîte vide non plus"),
                        ("incomplet", "des pièces manquent, le risque fait tomber le score")):
        annonce = scenario.annonces[nom]
        if not base.valeur("SELECT 1 FROM alertes WHERE annonce_id = ?", annonce):
            vue = scenario.site.annonces[annonce]
            dire(f"  {vue.titre} à {euros(vue.prix)} :\n      {raison}")
    dire("\nAchats et ventes notés")
    for achat in achats.liste(base):
        dire("  " + achat.replace("\n", "\n  "))
    arret = base.ligne("SELECT * FROM alertes WHERE genre = 'arret'")
    dire(f"\nPuis Vinted a refusé une page ({arret['titre']}) : l'outil s'est arrêté tout seul.\n")
    dire("À lire maintenant")
    dire(f"  {dossier / 'alertes.md'}")
    dire(f"  {dossier / 'bilans'}{'/':<12}un bilan par semaine")
    dire(f"  {dossier / 'brouillons'}{'/':<8}les annonces de revente préparées")
    dire(f"  {dossier / 'journal.log'}")
    dire("\nVous pouvez essayer les autres commandes sur ces fausses données, par exemple :")
    for commande in ("prix", "prix 10294", "achats", "etat"):
        dire(f"  python3 chasse.py --config {dossier.name}/configuration.ini {commande}")
