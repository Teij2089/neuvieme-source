"""Les commandes : python3 chasse.py <commande>."""

from __future__ import annotations

import argparse
import random
import re
import signal
import sqlite3
import sys
import textwrap
import time
from pathlib import Path

from . import VERSION, achats, bilan, brouillons, configuration, demonstration, journal
from .affaires import Evaluateur
from .alertes import dire_vitesse
from .base import EN_LIGNE, Base
from .configuration import Configuration, ErreurConfiguration
from .outils import (JOUR, arrondi, bornes_semaine, centimes, date_heure, ecrire_fichier, euros, jour, lire_date,
                     normaliser, pluriel, semaine_de, texte_sur)
from .prix import Prix, nom_probable
from .titres import NEUF, OCCASION, SET, analyser
from .tournee import ARRETEE, INCIDENT, TERMINEE, Compte, DejaEnCours, Tournee, arret_en_cours, verrou
from .vinted import Vinted

ERREURS_DE_SUITE_MAX = 3

AIDE = """\
Chasse-briques : repérage de bonnes affaires LEGO sur Vinted, en lecture seule.

Usage : python3 chasse.py COMMANDE

Pour commencer
  demo                 montre le résultat sur de fausses annonces, sans Internet
  verifier             contrôle la configuration et lit deux vraies pages Vinted

Surveiller
  tournee              fait une tournée, puis s'arrête
  surveiller           enchaîne les tournées jusqu'à Ctrl+C
  etat                 dit où en est l'outil
  reprendre            autorise la surveillance après un arrêt
  importer FICHIER...  analyse des pages enregistrées depuis votre navigateur

Acheter et revendre
  prix [SET]           prix habituels et vitesse de revente
  brouillon QUOI       prépare une annonce de revente (numéro de set ou d'annonce)
  achat [QUOI]         note un achat (numéro ou lien de l'annonce, ou numéro de set)
  vente [ACHAT]        note une vente
  achats               liste vos achats
  bilan                bilan de la semaine

Options d'une commande : python3 chasse.py achat --help
Autre fichier de réglages : python3 chasse.py --config mon_fichier.ini COMMANDE
"""


class Atelier:
    """Ce que partagent les commandes : réglages, base, journal, horloge."""

    def __init__(self, chemin: Path, horloge=time.time, dormir=time.sleep, transport=None, ecran: bool = True):
        self.chemin, self.horloge, self.dormir, self.transport = chemin, horloge, dormir, transport
        self.cfg: Configuration = configuration.lire(chemin)
        try:
            self.base = Base(self.cfg.dossier / "chasse.db", self.cfg.sets_suivis)
            self.journal = journal.ouvrir(self.cfg.dossier, ecran, None if horloge is time.time else horloge)
        except (OSError, sqlite3.Error) as e:
            raise ErreurConfiguration(
                f"impossible d'ouvrir le dossier {self.cfg.dossier} ({e}).\n"
                "Vérifiez ses droits et la place sur le disque. Si la base est abîmée, remettez votre sauvegarde\n"
                "de chasse.db, ou renommez ce fichier pour repartir de zéro.") from None

    def tournee(self, en_ligne: bool = True) -> Tournee:
        vinted = Vinted(self.base, self.cfg.rythme, self.transport, self.horloge, self.dormir) if en_ligne else None
        return Tournee(self.base, self.cfg, self.journal, vinted, self.horloge)

    def fermer(self) -> None:
        self.base.fermer()
        journal.fermer(self.journal)


# --- Surveiller -------------------------------------------------------------------------

def tournee(atelier: Atelier, options) -> int:
    _dire_remarques(atelier.cfg)
    try:
        with verrou(atelier.cfg.dossier):
            compte = atelier.tournee().faire()
    except DejaEnCours:
        atelier.journal.warning("Une autre tournée est déjà en cours : celle-ci ne fait rien.")
        return INCIDENT
    _dire_ou_lire(atelier, compte)
    return compte.issue


def surveiller(atelier: Atelier, options) -> int:
    rythme, log = atelier.cfg.rythme, atelier.journal
    _dire_remarques(atelier.cfg)

    def interrompre(*_):
        raise KeyboardInterrupt
    signal.signal(signal.SIGTERM, interrompre)       # arrêt propre aussi quand la machine s'éteint
    erreurs = 0
    try:
        with verrou(atelier.cfg.dossier, ".surveillance"):
            log.info("Surveillance lancée : une tournée toutes les %g à %g minutes. Ctrl+C pour arrêter.",
                     rythme.entre_tournees_min, rythme.entre_tournees_max)
            while True:
                try:
                    with verrou(atelier.cfg.dossier, attendre=True):
                        compte = atelier.tournee().faire()
                    erreurs = 0
                    if compte.issue == ARRETEE:
                        return ARRETEE
                except Exception:
                    erreurs += 1
                    log.exception("Erreur imprévue pendant la tournée (détail dans %s)", atelier.cfg.dossier / "journal.log")
                    if erreurs >= ERREURS_DE_SUITE_MAX:
                        log.error("%d erreurs de suite : la surveillance s'arrête.", erreurs)
                        return INCIDENT
                pause = random.uniform(rythme.entre_tournees_min, rythme.entre_tournees_max) * 60
                log.info("Prochaine tournée : le %s.", date_heure(atelier.horloge() + pause))
                atelier.dormir(pause)
    except DejaEnCours:
        log.warning("La surveillance tourne déjà dans un autre terminal.")
        return INCIDENT
    except KeyboardInterrupt:
        log.info("Arrêt demandé : la surveillance s'arrête proprement.")
        return TERMINEE


def importer(atelier: Atelier, options) -> int:
    try:
        with verrou(atelier.cfg.dossier):
            pass
    except DejaEnCours:
        print("Une tournée est en cours, j'attends qu'elle finisse…")
    with verrou(atelier.cfg.dossier, attendre=True):
        compte = atelier.tournee(en_ligne=False).importer(_pages_enregistrees(options.fichiers))
    _dire_ou_lire(atelier, compte)
    return compte.issue


def _pages_enregistrees(fichiers: list[Path]) -> list[Path]:
    """Un dossier vaut pour toutes les pages qu'il contient. Les plus anciennes d'abord."""
    pages = []
    for fichier in fichiers:
        pages += [f for f in fichier.iterdir() if f.suffix.lower() in (".html", ".htm")] if fichier.is_dir() else [fichier]
    if not pages:
        raise achats.ErreurSaisie("ce dossier ne contient aucune page enregistrée (.html)")
    return sorted(pages, key=lambda f: f.stat().st_mtime if f.exists() else 0)


def reprendre(atelier: Atelier, options) -> int:
    base = atelier.base
    arret = arret_en_cours(base, atelier.horloge())
    if arret is None:
        print("Rien à reprendre : la surveillance n'est pas arrêtée.")
        return TERMINEE
    print(f"La surveillance est {arret}.")
    dernier = base.valeur("SELECT MAX(cree_le) FROM alertes WHERE genre = 'arret'")
    if dernier and atelier.horloge() - dernier < JOUR:
        print("L'arrêt date de moins d'un jour. Relancer si tôt, c'est insister : mieux vaut attendre demain.")
        if _demander("Reprendre quand même ? (oui/non)", _oui_non, False, "non") is False:
            print("La pause continue.")
            return ARRETEE
    # Le compte des blocages reste : au prochain refus, l'outil s'arrêtera pour de bon.
    for note in ("arret_ferme", "pause_jusqua", "pages_incomprises", "arret_raison"):
        base.noter(note, None)
    atelier.journal.info("Reprise autorisée à la main.")
    print("C'est noté. Lancez maintenant : python3 chasse.py verifier")
    return TERMINEE


def etat(atelier: Atelier, options) -> int:
    base, cfg, maintenant = atelier.base, atelier.cfg, atelier.horloge()
    _dire_remarques(cfg)
    arret = arret_en_cours(base, maintenant)
    derniere = base.note("derniere_tournee", 0)
    pages = base.valeur("SELECT COUNT(*) FROM consultations WHERE faite_le > ?", int(maintenant - JOUR))
    total = base.valeur("SELECT COUNT(*) FROM annonces")
    en_ligne = base.valeur("SELECT COUNT(*) FROM annonces WHERE statut = ?", EN_LIGNE)
    prix = Prix(base, cfg.reperage, maintenant)
    connus = [n for n in _numeros_vus(base) if prix.reference(n, OCCASION) or prix.reference(n, NEUF)]
    debut, _ = bornes_semaine(semaine_de(maintenant))
    semaine = dict(base.lignes("SELECT genre, COUNT(*) FROM alertes WHERE cree_le >= ? GROUP BY genre", debut))
    cette_semaine = Compte(affaires=semaine.get("affaire", 0), lots=semaine.get("lot", 0),
                           avertissements=semaine.get("avertissement", 0), vendeurs=semaine.get("vendeur", 0))
    print(f"Réglages             {atelier.chemin} ({pluriel(len(cfg.zones), 'zone active', 'zones actives')}, "
          f"{pluriel(len(cfg.recherches), 'recherche')})")
    print(f"Surveillance         {arret or 'permise'}")
    print(f"Dernière tournée     {date_heure(derniere) if derniere else 'aucune pour le moment'}")
    if arret is None:
        prochaine = atelier.tournee().prochaine_recherche()
        print(f"Prochaine recherche  {'dès la prochaine tournée' if prochaine <= maintenant else 'le ' + date_heure(prochaine)}")
    print(f"Pages en 24 heures   {pages} sur {cfg.rythme.pages_max_par_jour} permises")
    print(f"Annonces             {total} enregistrées, dont {en_ligne} en ligne")
    print(f"Prix habituels       connus pour {pluriel(len(connus), 'set')}")
    print(f"Cette semaine        {cette_semaine.dire_alertes()}")
    print(f"À lire               {cfg.dossier / 'alertes.md'}")
    return ARRETEE if arret else TERMINEE


def verifier(atelier: Atelier, options) -> int:
    cfg = atelier.cfg
    print(f"Réglages lus dans {atelier.chemin}")
    print(textwrap.fill(f"{pluriel(len(cfg.zones), 'zone active', 'zones actives')} : {' ; '.join(cfg.zones)}", 78,
                        initial_indent="  ", subsequent_indent="    "))
    par_jour = sum(JOUR / r.revoir for r in cfg.recherches)
    print(f"  {pluriel(len(cfg.recherches), 'recherche')}, soit environ {par_jour:.0f} pages par jour "
          f"sur les {cfg.rythme.pages_max_par_jour} permises")
    if par_jour > 0.85 * cfg.rythme.pages_max_par_jour:
        print("  C'est beaucoup : il restera peu de pages pour vérifier les vendeurs. Les recherches seront plus\n"
              "  espacées que prévu. Pour y remédier, désactivez une zone ou augmentez les revoir_…_heures.")
    if not _dire_remarques(cfg):
        print("  Aucune erreur dans les réglages.")
    arret = arret_en_cours(atelier.base, atelier.horloge())
    if arret:
        print(f"\nJe ne lis aucune page : la surveillance est {arret}.")
        return ARRETEE
    print("\nJe lis maintenant deux vraies pages Vinted, avec les pauses habituelles : deux à cinq minutes.")
    try:
        with verrou(cfg.dossier):
            essai = atelier.tournee()
            page, fiche, textes = essai.essayer()
    except DejaEnCours:
        print("Une tournée est en cours : réessayez dans quelques minutes.")
        return INCIDENT
    if essai.compte.issue == ARRETEE:
        print("\nVinted n'accepte pas l'outil pour le moment. Il n'insistera pas.\n"
              "Autre solution : enregistrer vous-même des pages depuis votre navigateur, puis\n"
              "  python3 chasse.py importer FICHIER\n(voir LISEZMOI.md, « Si Vinted refuse l'outil »).")
        return ARRETEE
    issue = _dire_diagnostic(page, fiche, cfg.sets_suivis)
    if issue != TERMINEE and textes:
        copies = [essai.garder_page(texte, genre) for genre, texte in textes.items()]
        print(f"Copie des pages lues, pour réparer la lecture : {copies[0].parent}")
    return issue


def _dire_diagnostic(page, fiche, suivis) -> int:
    if page is None:
        print("\nLa page de recherche n'a pas pu être lue : le journal dit pourquoi (donnees/journal.log).")
        return INCIDENT
    total = len(page.annonces)
    if not total:
        print("\nLa recherche n'a donné aucune annonce : changez la première zone de chasse, puis recommencez.")
        return INCIDENT
    numeros = sum(1 for a in page.annonces if analyser(a.titre, a.marque, suivis).numeros)
    print(f"\nPage de recherche : {pluriel(total, 'annonce lue', 'annonces lues')}")
    manques = []
    for nom, nombre in (("prix", total), ("état", sum(1 for a in page.annonces if a.etat)),
                        ("vendeur", sum(1 for a in page.annonces if a.vendeur)),
                        ("date de mise en ligne", sum(1 for a in page.annonces if a.publiee_le)),
                        ("numéro de set dans le titre", numeros)):
        print(f"  {nom:<30}{nombre} sur {total}")
        if nom in ("état", "vendeur") and nombre < total / 2:
            manques.append(nom)
    for annonce in page.annonces[:3]:
        print(f"  exemple : {texte_sur(annonce.titre, 60)}, {euros(annonce.prix)}")
    if fiche is None:
        print("\nPage d'une annonce : elle n'a pas pu être lue.")
        manques.append("page d'annonce")
    else:
        v = fiche.vendeur
        print("\nPage d'une annonce")
        for nom, valeur in (("description", "lue" if fiche.description else "non trouvée"),
                            ("avis du vendeur", v.nb_avis if v and v.nb_avis is not None else "non trouvés"),
                            ("inscription du vendeur", jour(v.inscrit_le) if v and v.inscrit_le else
                             "non affichée (Vinted ne la montre pas toujours)"),
                            ("date de mise en ligne", jour(fiche.publiee_le) if fiche.publiee_le else "non trouvée")):
            print(f"  {nom:<30}{valeur}")
        if v is None or v.nb_avis is None:
            manques.append("avis du vendeur")
    if manques:
        print(f"\nLecture incomplète ({', '.join(manques)}). L'outil fonctionne, mais ses alertes seront moins sûres.")
        return INCIDENT
    print("\nTout se lit bien. Vous pouvez lancer : python3 chasse.py surveiller")
    return TERMINEE


def _dire_remarques(cfg: Configuration) -> bool:
    for remarque in cfg.remarques:
        print(f"Réglages : {remarque}")
    return bool(cfg.remarques)


def _dire_ou_lire(atelier: Atelier, compte: Compte) -> None:
    if compte.alertes:
        print(f"À lire : {atelier.cfg.dossier / 'alertes.md'}")


# --- Prix, brouillons, bilan --------------------------------------------------------------

def _numeros_vus(base: Base) -> list[str]:
    return [l["numero"] for l in base.lignes("""
        SELECT s.numero, COUNT(*) AS nombre FROM annonce_sets s JOIN annonces a ON a.id = s.annonce_id
        WHERE a.nature = ? GROUP BY s.numero ORDER BY nombre DESC, s.numero""", SET)]


def _dire_prix(reference) -> str:
    """« 489 €     472-509   20 », ou des blancs."""
    if reference is None:
        return f"{'?':>8} {'':>11} {'':>3}"
    median, bas, haut = (f"{arrondi(montant / 100):,}".replace(",", " ")
                         for montant in (reference.prix, reference.bas, reference.haut))
    return f"{median + ' €':>8} {bas + '-' + haut:>11} {reference.nb:>3}"


def prix(atelier: Atelier, options) -> int:
    base, maintenant = atelier.base, atelier.horloge()
    calcul = Prix(base, atelier.cfg.reperage, maintenant)
    if options.numero:
        return _prix_d_un_set(base, calcul, options.numero.strip(), maintenant)
    lignes = []
    for numero in _numeros_vus(base):
        occasion, neuf = calcul.reference(numero, OCCASION), calcul.reference(numero, NEUF)
        if neuf and neuf.famille != NEUF:
            neuf = None
        if occasion or neuf:
            vitesse = calcul.vitesse(numero)
            lignes.append(f"{numero:<7}{texte_sur(nom_probable(base, numero), 18):<18}{_dire_prix(occasion)}"
                          f"{_dire_prix(neuf)}{'?' if vitesse.jours is None else max(1, arrondi(vitesse.jours)):>6}")
    if not lignes:
        print(f"Aucun prix habituel pour l'instant : il faut au moins {atelier.cfg.reperage.annonces_min} annonces "
              "du même set. Faites d'abord quelques tournées.")
        return TERMINEE
    colonnes = f"{'médian':>8} {'fourchette':>11} {'nb':>3}"
    print(f"{'':<25} {' OCCASION ':-^23} {' NEUF ':-^23}")
    print(f"{'Set':<7}{'Nom':<18}{colonnes}{colonnes}{'jours':>6}")
    print("\n".join(lignes))
    print("\nfourchette  la moitié des annonces se trouvent entre ces deux prix, en euros\n"
          "nb          nombre d'annonces comparées, une par vendeur\n"
          "jours       la moitié des annonces partent en moins de jours que cela")
    return TERMINEE


def _prix_d_un_set(base: Base, calcul: Prix, numero: str, maintenant: float) -> int:
    print(f"LEGO {numero} {texte_sur(nom_probable(base, numero), 60)}".strip())
    for nom, famille in (("Occasion", OCCASION), ("Neuf", NEUF)):
        reference = calcul.reference(numero, famille)
        if reference is None or reference.famille != famille:
            nombre = sum(1 for o in calcul.comparables(numero) if (o["famille"] == NEUF) == (famille == NEUF))
            print(f"  {nom:<10} pas encore de prix sûr ({pluriel(nombre, 'annonce')})")
            continue
        print(f"  {nom:<10} prix médian {euros(reference.mediane)}, fourchette habituelle "
              f"{euros(reference.bas)} à {euros(reference.haut)}, {pluriel(reference.nb, 'annonce')}")
        if reference.prix != reference.mediane:
            print(f"  {'':<10} prix de référence ajusté par vos ventes : {euros(reference.prix)}")
    print(f"  Vitesse    {dire_vitesse(calcul.vitesse(numero))}")
    annonces = base.lignes("""
        SELECT a.*, EXISTS (SELECT 1 FROM alertes WHERE annonce_id = a.id AND genre = 'avertissement') AS louche
        FROM annonces a JOIN annonce_sets s ON s.annonce_id = a.id
        WHERE s.numero = ? AND a.nature = ? AND a.statut = ? AND a.derniere_vue >= ? ORDER BY a.prix LIMIT 10""",
        numero, SET, EN_LIGNE, int(maintenant - 7 * JOUR))
    if annonces:
        print("  Les moins chères en ce moment :")
    for a in annonces:
        reserves = (", incomplet" if a["incomplet"] else "") + (", ⚠ drapeau rouge" if a["louche"] else "")
        print(f"    {euros(a['prix']):>12}  {(a['etat'] or 'état non précisé').lower()}{reserves}  {a['lien']}")
    return TERMINEE


def brouillon(atelier: Atelier, options) -> int:
    base, cfg, maintenant = atelier.base, atelier.cfg, atelier.horloge()
    annonce_id, numero = _lire_quoi(options.quoi)
    if annonce_id:
        annonce = base.annonce(annonce_id)
        if annonce is None:
            raise achats.ErreurSaisie(f"je n'ai jamais vu l'annonce {annonce_id}")
        evaluation = Evaluateur(base, cfg, maintenant).evaluer(annonce)
        if evaluation.marge is None:
            raise achats.ErreurSaisie("le prix habituel de cette annonce est inconnu : pas de brouillon possible")
        chemin = brouillons.enregistrer(evaluation, base, cfg.frais, cfg.dossier)
    else:
        reference = Prix(base, cfg.reperage, maintenant).reference(numero, NEUF if options.neuf else OCCASION)
        if reference is None:
            raise achats.ErreurSaisie(f"le prix habituel du set {numero} est inconnu : pas assez d'annonces vues")
        achat = base.ligne("SELECT prix + frais AS mise FROM achats WHERE numero = ? AND termine = 0 ORDER BY id DESC", numero)
        chemin = cfg.dossier / "brouillons" / f"{numero}.md"
        ecrire_fichier(chemin, brouillons.rediger_set(numero, options.neuf, reference, achat["mise"] if achat else None,
                                                      base, cfg.frais))
    print(chemin.read_text(encoding="utf-8"))
    print(f"Enregistré dans {chemin}")
    return TERMINEE


def faire_bilan(atelier: Atelier, options) -> int:
    maintenant = atelier.horloge()
    semaine = options.semaine or semaine_de(maintenant - (7 * JOUR if options.passee else 0))
    try:
        bornes_semaine(semaine)
    except ValueError as e:
        raise achats.ErreurSaisie(str(e)) from None
    chemin = bilan.enregistrer(atelier.base, atelier.cfg, semaine.upper(), maintenant)
    print(chemin.read_text(encoding="utf-8"))
    print(f"Enregistré dans {chemin}")
    return TERMINEE


# --- Achats et ventes -------------------------------------------------------------------------

def _lire_quoi(texte: str | None) -> tuple[int | None, str | None]:
    """Lien ou numéro d'annonce -> (annonce, None) ; numéro de set -> (None, set)."""
    lien = re.search(r"/items/(\d+)", texte or "")
    nombre = lien.group(1) if lien else re.sub(r"\D", "", texte or "")
    if not nombre:
        raise achats.ErreurSaisie(f"« {texte} » n'est ni un numéro de set, ni un numéro ou un lien d'annonce")
    # Un numéro de set a sept chiffres au plus ; celui d'une annonce en a davantage.
    return (int(nombre), None) if lien or len(nombre) > 7 else (None, nombre)


def _montant(texte: str) -> int:
    lu = centimes(texte)
    if lu is None or texte.strip().startswith("-"):
        raise ValueError("écrivez un montant, par exemple 45,50")
    return lu


def _oui_non(texte: str) -> bool:
    mot = normaliser(texte)
    if mot in ("o", "oui", "y", "yes"):
        return True
    if mot in ("n", "non", "no"):
        return False
    raise ValueError("répondez par oui ou non")


def _demander(question: str, lire, office=None, affiche: str | None = None):
    """Pose une question jusqu'à une réponse valable ; Entrée garde la proposition."""
    if not sys.stdin.isatty():
        if office is None:
            raise achats.ErreurSaisie(f"il manque une réponse à « {question} » : donnez-la en option (voir --help)")
        return office
    while True:
        reponse = input(f"{question}{f' [{affiche}]' if affiche else ''} : ").strip()
        if not reponse:
            if office is not None:
                return office
            continue
        try:
            return lire(reponse)
        except ValueError as e:
            print(f"  {e}")


def _option(texte: str | None, lire, question: str, office=None, affiche: str | None = None):
    if texte is None:
        return _demander(question, lire, office, affiche)
    try:
        return lire(texte)
    except ValueError as e:
        raise achats.ErreurSaisie(str(e)) from None


def achat(atelier: Atelier, options) -> int:
    base, cfg, maintenant = atelier.base, atelier.cfg, atelier.horloge()
    quoi = options.quoi or _demander("Numéro ou lien de l'annonce, ou numéro du set", str)
    annonce_id, numero = _lire_quoi(quoi)
    if annonce_id and base.valeur("SELECT 1 FROM achats WHERE annonce_id = ?", annonce_id):
        raise achats.ErreurSaisie(f"l'annonce {annonce_id} est déjà dans vos achats")
    p = achats.proposer(base, cfg, maintenant, annonce_id, options.set or numero)
    if annonce_id and not p.libelle:
        print("Je n'ai jamais vu cette annonce : je note l'achat avec ce que vous me dites.")
        p.numero = _demander("Numéro du set (0 si c'est un lot)", _lire_set, "0", "0")
        p = achats.proposer(base, cfg, maintenant, annonce_id, None if p.numero == "0" else p.numero)
    p.libelle = options.libelle or p.libelle or "lot de LEGO"
    print(texte_sur(p.libelle, 80))
    if options.neuf or (p.numero and p.famille is None and _demander("Set neuf ? (oui/non)", _oui_non, False, "non")):
        p.famille = NEUF
        p = _reproposer(base, cfg, maintenant, p)
    p.famille = p.famille or OCCASION
    p.prix = _option(options.prix, _montant, "Prix payé pour l'article", p.prix, euros(p.prix) if p.prix else None)
    estimes = p.frais
    if estimes is None:
        estimes = achats.frais_d_achat(p.prix, cfg.frais)
    p.frais = _option(options.frais, _montant, "Frais Vinted et port", estimes, euros(estimes))
    achete_le = _option(options.date, lire_date, "Date d'achat", int(maintenant), jour(maintenant))
    numero_achat = achats.noter_achat(base, p, achete_le)
    print(f"Achat n° {numero_achat} noté : {euros(p.prix + p.frais)} en tout"
          + (f". Revente conseillée : {euros(p.conseille)}." if p.conseille else "."))
    print(f"Quand ce sera vendu : python3 chasse.py vente {numero_achat}")
    _rafraichir_bilan(atelier, achete_le)
    return TERMINEE


def _lire_set(texte: str) -> str:
    if not re.fullmatch(r"0|\d{3,7}", texte.strip()):
        raise ValueError("un numéro de set a 3 à 7 chiffres ; tapez 0 s'il n'y en a pas")
    return texte.strip()


def _reproposer(base: Base, cfg: Configuration, maintenant: float, p: achats.Proposition) -> achats.Proposition:
    """Le prix de référence change quand le set est neuf."""
    if p.numero:
        reference = Prix(base, cfg.reperage, maintenant).reference(p.numero, p.famille, sauf=p.annonce_id)
        p.mediane, p.conseille = (reference.mediane, reference.prix) if reference else (None, None)
    return p


def vente(atelier: Atelier, options) -> int:
    base, cfg, maintenant = atelier.base, atelier.cfg, atelier.horloge()
    numero_achat = options.achat
    if numero_achat is None:
        en_cours = achats.liste(base, seulement_en_cours=True)
        if not en_cours:
            print("Aucun achat à revendre. Notez d'abord l'achat : python3 chasse.py achat")
            return INCIDENT
        print("\n".join(en_cours))
        numero_achat = _demander("Numéro de l'achat vendu", _entier)
    achat = base.ligne("SELECT * FROM achats WHERE id = ?", numero_achat)
    if achat is None:
        raise achats.ErreurSaisie(f"je ne trouve pas l'achat n° {numero_achat} (liste : python3 chasse.py achats)")
    print(texte_sur(achat["libelle"], 80))
    numero, reste = options.set, options.reste
    if achat["numero"] is None:                       # un lot se revend en plusieurs fois
        if numero is None and sys.stdin.isatty():
            lu = _demander("Numéro du set vendu (0 si c'est du vrac ou tout le lot)", _lire_set, "0", "0")
            numero = None if lu == "0" else lu
        if not reste and sys.stdin.isatty():
            reste = _demander("Reste-t-il quelque chose à vendre dans ce lot ? (oui/non)", _oui_non, False, "non")
    prix_vente = _option(options.prix, _montant, "Prix de vente obtenu")
    office = cfg.frais.revente_fixe + round(prix_vente * cfg.frais.revente_pourcent / 100)
    frais = _option(options.frais, _montant, "Vos frais (emballage, cotisations)", office, euros(office))
    vendu_le = _option(options.date, lire_date, "Date de vente", int(maintenant), jour(maintenant))
    achats.noter_vente(base, cfg, numero_achat, prix_vente, frais, vendu_le, maintenant, numero, reste)
    gain = achats.gain_reel(base, achat)
    print(f"Vente notée. Gain net réel{' pour l’instant' if reste else ''} : {euros(gain, signe=True)}")
    numero = numero or achat["numero"]
    if numero:
        reference = Prix(base, cfg.reperage, maintenant).reference(numero, achat["famille"] or OCCASION)
        if reference:
            print(f"Prix de référence du set {numero}, ajusté par vos ventes : {euros(reference.prix)}")
    _rafraichir_bilan(atelier, vendu_le)
    return TERMINEE


def _entier(texte: str) -> int:
    if not texte.strip().isdigit():
        raise ValueError("écrivez le numéro affiché à gauche")
    return int(texte)


def _rafraichir_bilan(atelier: Atelier, instant: float) -> None:
    """Un achat noté après coup doit figurer dans le bilan déjà écrit de cette semaine-là."""
    semaine = semaine_de(instant)
    if bilan.chemin_bilan(atelier.cfg.dossier, semaine).exists():
        bilan.enregistrer(atelier.base, atelier.cfg, semaine, atelier.horloge())


def lister_achats(atelier: Atelier, options) -> int:
    print("\n".join(achats.liste(atelier.base)) or "Aucun achat noté. Pour en noter un : python3 chasse.py achat")
    return TERMINEE


# --- Ligne de commande --------------------------------------------------------------------------

_FRANCAIS = {
    "usage: ": "Usage : ", "positional arguments": "Quoi", "options": "Options", "optional arguments": "Options",
    "show this help message and exit": "affiche cette aide",
    "%(prog)s: error: %(message)s\n": "Erreur : %(message)s\n",
    "the following arguments are required: %s": "il manque %s",
    "unrecognized arguments: %s": "je ne comprends pas « %s »",
    "argument %(argument_name)s: %(message)s": "%(argument_name)s : %(message)s",
    "expected one argument": "il faut une valeur",
    "invalid %(type)s value: %(value)r": "valeur incorrecte %(value)r",
    "invalid choice: %(value)r (choose from %(choices)s)": "« %(value)s » n'existe pas (la liste : --help)",
    "invalid choice: %(value)r, maybe you meant %(suggestion)r? (choose from %(choices)s)":
        "« %(value)s » n'existe pas. Vouliez-vous écrire « %(suggestion)s » ?",
    "%(heading)s:": "%(heading)s :",
}


def _analyseur(defaut: Path) -> argparse.ArgumentParser:
    argparse._ = lambda message: _FRANCAIS.get(message, message)
    analyseur = argparse.ArgumentParser(prog="python3 chasse.py", add_help=False)
    analyseur.format_help = lambda: AIDE
    analyseur.add_argument("-h", "--help", action="help")
    analyseur.add_argument("--version", action="version", version=f"Chasse-briques {VERSION}")
    analyseur.add_argument("--config", type=Path, default=defaut)
    commandes = analyseur.add_subparsers(dest="commande", metavar="COMMANDE")

    def ajouter(nom: str, faire, description: str) -> argparse.ArgumentParser:
        commande = commandes.add_parser(nom, description=description)
        commande.set_defaults(faire=faire)
        return commande

    ajouter("tournee", tournee, "Fait une tournée : quelques recherches, puis les alertes.")
    ajouter("surveiller", surveiller, "Enchaîne les tournées, espacées au hasard, jusqu'à Ctrl+C.")
    ajouter("verifier", verifier, "Contrôle les réglages, puis lit deux vraies pages Vinted.")
    ajouter("etat", etat, "Dit où en est l'outil.")
    ajouter("reprendre", reprendre, "Autorise la surveillance après un arrêt.")
    c = ajouter("importer", importer, "Analyse des pages Vinted enregistrées depuis votre navigateur.")
    c.add_argument("fichiers", nargs="+", type=Path, metavar="FICHIER", help="page enregistrée (.html), ou dossier qui en contient")
    c = ajouter("prix", prix, "Prix habituels et vitesse de revente, pour tous les sets ou un seul.")
    c.add_argument("numero", nargs="?", metavar="SET", help="numéro de set, par exemple 75192")
    c = ajouter("brouillon", brouillon, "Prépare une annonce de revente.")
    c.add_argument("quoi", metavar="QUOI", help="numéro de set, ou numéro ou lien d'annonce")
    c.add_argument("--neuf", action="store_true", help="le set est neuf")
    c = ajouter("achat", achat, "Note un achat. Ce qui n'est pas donné en option est demandé.")
    c.add_argument("quoi", nargs="?", metavar="QUOI", help="numéro ou lien de l'annonce, ou numéro de set")
    c.add_argument("--prix", metavar="EUROS", help="prix payé pour l'article")
    c.add_argument("--frais", metavar="EUROS", help="frais Vinted et port")
    c.add_argument("--date", metavar="JJ/MM/AAAA", help="date d'achat (aujourd'hui si rien n'est dit)")
    c.add_argument("--set", metavar="NUMERO", help="numéro du set, si le titre ne le dit pas")
    c.add_argument("--neuf", action="store_true", help="le set est neuf")
    c.add_argument("--libelle", metavar="TEXTE", help="nom de l'achat dans vos listes")
    c = ajouter("vente", vente, "Note une vente. Ce qui n'est pas donné en option est demandé.")
    c.add_argument("achat", nargs="?", type=int, metavar="ACHAT", help="numéro de l'achat (voir la commande achats)")
    c.add_argument("--prix", metavar="EUROS", help="prix de vente obtenu")
    c.add_argument("--frais", metavar="EUROS", help="vos frais de vente")
    c.add_argument("--date", metavar="JJ/MM/AAAA", help="date de vente (aujourd'hui si rien n'est dit)")
    c.add_argument("--set", metavar="NUMERO", help="pour un lot : le set vendu")
    c.add_argument("--reste", action="store_true", help="pour un lot : il reste des choses à vendre")
    ajouter("achats", lister_achats, "Liste vos achats et ce qu'ils ont rapporté.")
    c = ajouter("bilan", faire_bilan, "Écrit et affiche le bilan de la semaine en cours.")
    c.add_argument("--passee", action="store_true", help="la semaine passée")
    c.add_argument("--semaine", metavar="AAAA-SNN", help="une autre semaine, par exemple 2026-S52")
    ajouter("demo", None, "Montre le résultat sur de fausses annonces, sans Internet.")
    return analyseur


def principal(arguments: list[str] | None = None, racine: Path = Path("."), **outils) -> int:
    """Lance une commande. Code de sortie : 0 tout va bien, 1 un problème, 3 arrêt demandé par Vinted."""
    options = _analyseur(racine / "configuration.ini").parse_args(arguments)
    if options.commande is None:
        print(AIDE)
        return TERMINEE
    if options.commande == "demo":
        return demonstration.lancer(racine / "demo")
    atelier = None
    try:
        atelier = Atelier(options.config, **outils)
        return options.faire(atelier, options)
    except (ErreurConfiguration, achats.ErreurSaisie) as e:
        print(f"Erreur : {e}", file=sys.stderr)
    except (KeyboardInterrupt, EOFError):
        print("\nInterrompu.")
    except BrokenPipeError:                          # affichage coupé : voir chasse.py
        raise
    except Exception as e:
        if atelier is None:
            raise
        atelier.journal.exception("Erreur imprévue (%s). Le détail est dans %s", e, atelier.cfg.dossier / "journal.log")
    finally:
        if atelier is not None:
            atelier.fermer()
    return INCIDENT
