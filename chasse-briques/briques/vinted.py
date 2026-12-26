"""Consultation lente et polie des pages publiques de Vinted.

Ce module ne sait faire qu'une chose : demander une page, comme un visiteur
sans compte. Il se présente sous son vrai nom, respecte le fichier robots.txt
du site, attend entre deux pages, et s'arrête au premier signe de blocage. Il
n'y a volontairement rien ici pour contourner un refus.
"""

from __future__ import annotations

import gzip
import http.client
import http.cookiejar
import io
import math
import random
import re
import time
import urllib.error
import urllib.parse
import urllib.request
import urllib.robotparser
import zlib
from dataclasses import dataclass, field

from . import VERSION
from .base import DISPARUE, Base, Fiche
from .configuration import RACINE, Recherche
from .outils import JOUR
from .pages import PageBloquee, PageInattendue, PageRecherche, lire_fiche, lire_recherche

IDENTITE = f"chasse-briques/{VERSION} (outil personnel de veille, lecture seule)"
TAILLE_MAX = 20 * 1024 * 1024
DELAI_REPONSE = 45


class AccesBloque(Exception):
    """Vinted refuse ou contrôle : on s'arrête, on n'insiste pas."""


class ErreurReseau(Exception):
    """Pas de réponse exploitable (connexion coupée, panne passagère)."""


class LimiteAtteinte(Exception):
    """Le nombre de pages permis est atteint."""


@dataclass
class Reponse:
    statut: int
    adresse: str = ""
    texte: str = ""
    entetes: dict = field(default_factory=dict)


class _MemeSite(urllib.request.HTTPRedirectHandler):
    """Ne suit une redirection que si elle reste sur le même site."""

    def redirect_request(self, requete, reponse, code, message, entetes, nouvelle):
        ancienne = urllib.parse.urlsplit(requete.full_url)
        suivante = urllib.parse.urlsplit(nouvelle)
        if (suivante.scheme, suivante.netloc) != (ancienne.scheme, ancienne.netloc):
            raise AccesBloque(f"renvoi vers un autre site ({suivante.hostname})")
        return super().redirect_request(requete, reponse, code, message, entetes, nouvelle)


class Transport:
    """Demande une page par HTTPS, avec la bibliothèque standard de Python."""

    def __init__(self) -> None:
        # Cookies techniques d'un visiteur anonyme, oubliés à la fin du programme.
        self._ouvreur = urllib.request.build_opener(
            urllib.request.HTTPCookieProcessor(http.cookiejar.CookieJar()), _MemeSite())

    def __call__(self, adresse: str) -> Reponse:
        requete = urllib.request.Request(adresse, method="GET", headers={
            "User-Agent": IDENTITE,
            "Accept": "text/html,application/xhtml+xml;q=0.9,*/*;q=0.5",
            "Accept-Language": "fr-FR,fr;q=0.9",
            "Accept-Encoding": "gzip",
        })
        try:
            try:
                reponse = self._ouvreur.open(requete, timeout=DELAI_REPONSE)
            except urllib.error.HTTPError as e:      # 403, 404, 429… : une réponse quand même
                reponse = e
            with reponse:
                corps = reponse.read(TAILLE_MAX + 1)
                if len(corps) > TAILLE_MAX:
                    raise ErreurReseau("page anormalement grosse")
                if (reponse.headers.get("Content-Encoding") or "").lower() == "gzip":
                    corps = gzip.GzipFile(fileobj=io.BytesIO(corps)).read(TAILLE_MAX)
                return Reponse(reponse.status if hasattr(reponse, "status") else reponse.code,
                               reponse.geturl() or adresse, corps.decode("utf-8", errors="replace"),
                               {nom.lower(): valeur for nom, valeur in reponse.headers.items()})
        except (OSError, http.client.HTTPException, EOFError, zlib.error) as e:
            raise ErreurReseau(str(getattr(e, "reason", None) or e) or type(e).__name__) from None


class Vinted:
    """Visiteur anonyme, avec ses pauses, ses limites et son carnet de passage."""

    def __init__(self, base: Base, rythme, transport=None, horloge=time.time, dormir=time.sleep,
                 hasard: random.Random | None = None, racine: str = RACINE):
        self.base, self.rythme, self.racine = base, rythme, racine
        self.transport = transport or Transport()
        self.horloge, self.dormir = horloge, dormir
        self.hasard = hasard or random.Random()
        self.pages = 0                                # pages demandées pendant cette tournée
        self.derniere_page = ""                       # son texte, pour pouvoir en garder une copie
        self._regles: urllib.robotparser.RobotFileParser | None = None

    # --- Limites et pauses ----------------------------------------------------

    def pages_restantes(self) -> int:
        """Pages encore permises, pour cette tournée et pour les dernières 24 heures."""
        aujourdhui = self.base.valeur("SELECT COUNT(*) FROM consultations WHERE faite_le > ?",
                                      int(self.horloge() - JOUR))
        return max(0, min(self.rythme.pages_max_par_tournee - self.pages,
                          self.rythme.pages_max_par_jour - aujourdhui))

    def _attendre_son_tour(self) -> None:
        derniere = self.base.valeur("SELECT MAX(faite_le) FROM consultations")
        if derniere is None:
            return
        pause = self.hasard.uniform(self.rythme.pause_min, self.rythme.pause_max)
        reste = derniere + pause - self.horloge()
        if reste > 0:                                 # une horloge reculée ne bloque pas des heures
            self.dormir(min(reste, pause))

    # --- Une page ----------------------------------------------------------------

    def _demander(self, adresse: str) -> Reponse:
        if self.pages_restantes() <= 0:
            raise LimiteAtteinte("nombre de pages permis atteint")
        self._attendre_son_tour()
        self.pages += 1
        resultat = "coupure"
        try:
            reponse = self.transport(adresse)
            resultat = str(reponse.statut)
        except AccesBloque:
            resultat = "bloqué"
            raise
        finally:
            with self.base.cx:
                self.base.cx.execute("INSERT INTO consultations (faite_le, adresse, resultat) VALUES (?, ?, ?)",
                                     (math.ceil(self.horloge()), adresse, resultat))
        self._controler(reponse)
        self.derniere_page = reponse.texte
        return reponse

    @staticmethod
    def _controler(reponse: Reponse) -> None:
        if "cf-mitigated" in reponse.entetes:
            raise AccesBloque("contrôle anti-robot")
        if reponse.statut in (401, 403, 407, 429, 451):
            raise AccesBloque(f"accès refusé (code {reponse.statut})")
        chemin = urllib.parse.urlsplit(reponse.adresse).path
        if re.search(r"/(?:member/)?(?:signup|login|register)\b|/auth\b", chemin):
            raise AccesBloque("Vinted demande de se connecter à un compte")
        if reponse.statut >= 500:
            if re.search(r"captcha|cf-chl|challenge-platform", reponse.texte[:60_000]):
                raise AccesBloque(f"contrôle anti-robot (code {reponse.statut})")
            raise ErreurReseau(f"Vinted répond par une erreur passagère (code {reponse.statut})")

    # --- robots.txt : ce que le site permet aux programmes -------------------------

    def _verifier_permission(self, adresse: str) -> None:
        if self._regles is None:
            lu_le = self.base.note("robots_lu_le", 0)
            texte = self.base.note("robots_texte")
            if texte is None or self.horloge() - lu_le > JOUR:
                reponse = self._demander(f"{self.racine}/robots.txt")
                texte = reponse.texte if reponse.statut == 200 else ""
                self.base.noter("robots_texte", texte)
                self.base.noter("robots_lu_le", int(self.horloge()))
            self._regles = urllib.robotparser.RobotFileParser()
            self._regles.parse(texte.splitlines())
        if not self._regles.can_fetch(IDENTITE, adresse):
            raise AccesBloque("le fichier robots.txt de Vinted n'autorise plus cette page")

    # --- Les deux lectures permises -----------------------------------------------

    def rechercher(self, recherche: Recherche) -> PageRecherche:
        """Page de résultats d'une recherche."""
        self._verifier_permission(recherche.adresse)
        adresse = recherche.adresse.replace(RACINE, self.racine, 1)
        reponse = self._demander(adresse)
        if reponse.statut != 200:
            raise _inattendue(f"code {reponse.statut} pour une recherche", reponse.texte)
        return _lire(lambda: lire_recherche(reponse.texte), reponse.texte)

    def fiche(self, numero: int, lien: str) -> Fiche:
        """Page d'une annonce. Une annonce retirée est une information, pas une erreur."""
        self._verifier_permission(lien)
        reponse = self._demander(lien.replace(RACINE, self.racine, 1))
        if reponse.statut in (404, 410):
            return Fiche(statut=DISPARUE)
        chemin = urllib.parse.urlsplit(reponse.adresse).path
        if str(numero) not in chemin:
            if chemin.startswith("/catalog"):         # renvoyé vers le catalogue : annonce retirée
                return Fiche(statut=DISPARUE)
            raise _inattendue(f"l'annonce renvoie vers {chemin}", reponse.texte)
        if reponse.statut != 200:
            raise _inattendue(f"code {reponse.statut} pour une annonce", reponse.texte)
        return _lire(lambda: lire_fiche(reponse.texte, numero, self.horloge()), reponse.texte)


def _inattendue(raison: str, texte: str) -> PageInattendue:
    erreur = PageInattendue(raison)
    erreur.html = texte
    return erreur


def _lire(lecture, texte: str):
    try:
        return lecture()
    except PageBloquee as e:
        raise AccesBloque(str(e)) from None
    except PageInattendue as e:
        raise _inattendue(str(e), texte) from None
