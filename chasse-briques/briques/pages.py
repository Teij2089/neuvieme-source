"""Lecture des pages publiques de Vinted.

Vinted change régulièrement ses pages. On lit donc chaque information par
plusieurs chemins (données JSON contenues dans la page, puis texte visible), on
complète l'un par l'autre, et l'on dit clairement quand une page n'est plus
comprise, plutôt que de deviner.
"""

from __future__ import annotations

import functools
import json
import re
import time
import urllib.parse
from dataclasses import dataclass, field, fields
from datetime import datetime, timezone
from html.parser import HTMLParser

from .base import EN_LIGNE, VENDUE, AnnonceVue, Fiche, Vendeur
from .outils import HEURE, JOUR, centimes, normaliser

RACINE = "https://www.vinted.fr"


class PageInattendue(Exception):
    """La page est arrivée, mais ne ressemble pas à ce qui était attendu."""


class PageBloquee(Exception):
    """Vinted montre un contrôle anti-robot ou refuse l'accès."""


@dataclass
class PageRecherche:
    annonces: list[AnnonceVue] = field(default_factory=list)
    total: int | None = None

    @property
    def complete(self) -> bool:
        """Tous les résultats tiennent-ils sur cette page ?

        Une page en montre 96 au plus. On garde une marge : en cas de doute,
        mieux vaut ne rien conclure de l'absence d'une annonce.
        """
        return self.total is not None and self.total <= min(len(self.annonces), 90)


# --- Découpage du HTML ---------------------------------------------------------

_SANS_FERMETURE = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta",
                   "source", "track", "wbr"}
_REPERE_CARTE = re.compile(r"product-item-id-(\d{1,18})(?:-{1,2}(.*))?$")


class _Decoupe(HTMLParser):
    """Garde ce qui sert : scripts, liens, textes repérés par un attribut."""

    def __init__(self) -> None:
        super().__init__(convert_charrefs=True)
        self.scripts: list[tuple[dict, str]] = []
        self.metas: dict[str, str] = {}
        self.textes: dict[str, str] = {}              # data-testid ou itemprop -> texte
        self.cartes: dict[int, dict[str, str]] = {}   # annonce -> morceaux de sa carte
        self.membres: dict[str, str] = {}             # pseudo -> numéro, d'après les liens de profil
        self.titre = ""
        self._visible: list[str] = []
        self._pile: list[tuple[str, list, int | None]] = []
        self._script: list[str] | None = None
        self._attributs_script: dict = {}

    @property
    def visible(self) -> str:
        return " ".join(" ".join(self._visible).split())

    def _carte(self) -> int | None:
        return self._pile[-1][2] if self._pile else None

    def handle_starttag(self, balise, attributs):
        a = {nom: valeur or "" for nom, valeur in attributs}
        if balise == "script":
            self._script, self._attributs_script = [], a
            return
        if balise == "meta":
            nom = a.get("property") or a.get("name") or a.get("itemprop")
            if nom and nom not in self.metas:
                self.metas[nom] = a.get("content", "")
            return
        if balise == "link" and a.get("rel") == "canonical":
            self.metas.setdefault("canonical", a.get("href", ""))
            return
        carte = self._carte()
        cibles = []
        repere = _REPERE_CARTE.match(a.get("data-testid", ""))
        if repere:
            carte = int(repere.group(1))
            morceau = repere.group(2) or "carte"
            self.cartes.setdefault(carte, {})
            if a.get("title"):
                self.cartes[carte].setdefault("libelle", a["title"])
            cibles.append((self.cartes[carte], morceau))
        elif a.get("data-testid"):
            cibles.append((self.textes, a["data-testid"]))
        if a.get("itemprop"):
            cibles.append((self.textes, "itemprop:" + a["itemprop"]))
        if balise == "a" and a.get("href"):
            carte = self._lien(a, carte)
        if balise == "img" and a.get("alt") and carte is not None:
            self.cartes[carte].setdefault("alt", a["alt"])
        if balise not in _SANS_FERMETURE:
            self._pile.append((balise, [(ou, cle, []) for ou, cle in cibles], carte))

    def _lien(self, a: dict, carte: int | None) -> int | None:
        annonce = re.search(r"/items/(\d{1,18})(?!\d)", a["href"])
        if annonce:
            carte = int(annonce.group(1))
            morceaux = self.cartes.setdefault(carte, {})
            morceaux.setdefault("lien", a["href"])
            if a.get("title"):
                morceaux.setdefault("libelle", a["title"])
            return carte
        membre = re.search(r"/member/(\d+)(?:-([\w.\-]+))?", a["href"])
        if membre:
            self.membres.setdefault(membre.group(2) or "", membre.group(1))
            if carte is not None:
                self.cartes[carte].setdefault("vendeur", membre.group(1) + "|" + (membre.group(2) or ""))
        return carte

    def handle_endtag(self, balise):
        if balise == "script":
            if self._script is not None:
                self.scripts.append((self._attributs_script, "".join(self._script)))
            self._script = None
            return
        if not any(ouverte == balise for ouverte, _, _ in self._pile):
            return
        while self._pile:
            ouverte, tampons, _ = self._pile.pop()
            for ou, cle, morceaux in tampons:
                texte = " ".join(" ".join(morceaux).split())
                if texte:
                    ou.setdefault(cle, texte)
            if ouverte == balise:
                break

    def handle_data(self, texte):
        if self._script is not None:
            self._script.append(texte)
            return
        if not texte.strip():
            return
        if self._pile and self._pile[-1][0] == "title":
            self.titre += texte
            return
        if self._pile and self._pile[-1][0] == "style":
            return
        self._visible.append(texte)
        for _, tampons, _ in self._pile:
            for _, _, morceaux in tampons:
                morceaux.append(texte)


def _decouper(html: str) -> _Decoupe:
    page = _Decoupe()
    try:
        page.feed(html)
        page.close()
    except (AssertionError, ValueError) as e:       # HTML trop abîmé pour l'analyseur
        raise PageInattendue(f"page illisible ({e})") from None
    while page._pile:                               # balises jamais refermées
        page.handle_endtag(page._pile[-1][0])
    return page


# --- Données JSON contenues dans la page ------------------------------------------

_DEBUT_DE_VALEUR = re.compile(r"[0-9a-f]+:([\[{])|(\{)\"id\":")


def _valeurs_json(page: _Decoupe):
    """Toutes les données JSON trouvées dans les scripts de la page."""
    flux = []
    for attributs, contenu in page.scripts:
        contenu = contenu.strip()
        if contenu.startswith("self.__next_f.push("):
            try:
                morceau = json.loads(contenu[contenu.index("(") + 1:contenu.rindex(")")])
            except (ValueError, RecursionError):
                continue
            if isinstance(morceau, list) and len(morceau) > 1 and isinstance(morceau[1], str):
                flux.append(morceau[1])
        elif attributs.get("type", "").endswith("json"):
            try:
                yield json.loads(contenu)
            except (ValueError, RecursionError):
                continue
    # Les morceaux du flux ne sont complets qu'une fois recollés.
    texte = "".join(flux)
    decodeur, fin = json.JSONDecoder(), 0
    for debut in _DEBUT_DE_VALEUR.finditer(texte):
        position = debut.start(1) if debut.group(1) else debut.start(2)
        if position < fin:
            continue
        try:
            valeur, fin = decodeur.raw_decode(texte, position)
        except (ValueError, RecursionError):
            continue
        yield valeur


def _objets(valeurs):
    """Parcourt tous les objets JSON, à n'importe quelle profondeur."""
    pile = list(valeurs)[::-1]
    while pile:
        valeur = pile.pop()
        if isinstance(valeur, dict):
            yield valeur
            pile.extend(reversed(list(valeur.values())))
        elif isinstance(valeur, list):
            pile.extend(reversed(valeur))


def _entier(valeur) -> int | None:
    """Nombre entier JSON, positif et de taille raisonnable (la base refuse les géants)."""
    if isinstance(valeur, bool):
        return None
    if isinstance(valeur, float) and valeur.is_integer():
        valeur = int(valeur)
    if isinstance(valeur, str) and re.fullmatch(r"[0-9]{1,18}", valeur.strip()):
        valeur = int(valeur)
    return valeur if isinstance(valeur, int) and 0 <= valeur < 10**18 else None


def _montant(valeur) -> int | None:
    """Montant JSON : {"amount": "25.0", "currency_code": "EUR"}, "25.0" ou 25."""
    if isinstance(valeur, dict):
        devise = valeur.get("currency_code") or valeur.get("currency") or "EUR"
        if devise != "EUR":
            return None
        valeur = valeur.get("amount")
    if isinstance(valeur, str):
        if not re.fullmatch(r"\s*\d[\d\s.,]*(?:€|EUR)?\s*", valeur):
            return None                              # « à débattre », une date…
        try:
            valeur = float(valeur)
        except ValueError:
            pass                                     # « 25,00 € »
    montant = centimes(valeur)
    return montant if montant and montant > 0 else None


def _instant(valeur) -> int | None:
    """Date JSON : secondes depuis 1970 ou texte ISO."""
    nombre = _entier(valeur)
    if nombre is not None and nombre > 10**11:       # en millisecondes
        nombre //= 1000
    if nombre is None and isinstance(valeur, str):
        texte = valeur.strip().removeprefix("$D").replace("Z", "+00:00")
        texte = re.sub(r"\.\d+", "", texte)
        try:
            lu = datetime.fromisoformat(texte)
        except ValueError:
            return None
        if lu.tzinfo is None:
            lu = lu.replace(tzinfo=timezone.utc)
        nombre = int(lu.timestamp())
    return nombre if nombre is not None and 10**9 < nombre < 4 * 10**9 else None


def _texte(valeur) -> str | None:
    if isinstance(valeur, str):
        propre = " ".join(valeur.split())
        return propre if propre and not propre.startswith("$") else None
    if isinstance(valeur, dict):
        return _texte(valeur.get("title") or valeur.get("name"))
    return None


ETATS = ("Neuf avec étiquette", "Neuf sans étiquette", "Très bon état", "Bon état", "Satisfaisant")


def _etat(*textes: str | None) -> str | None:
    """Reconnaît l'un des états proposés par Vinted, où qu'il soit écrit."""
    for texte in textes:
        propre = normaliser(texte)
        for etat in ETATS:                           # « Très bon état » avant « Bon état »
            if normaliser(etat) in propre:
                return etat
        if re.search(r"\bneuf\b", propre):
            return "Neuf sans étiquette"
    return None


def _vendeur_json(objet) -> Vendeur | None:
    if not isinstance(objet, dict):
        return None
    pseudo = _texte(objet.get("login") or objet.get("username"))
    numero = _entier(objet.get("id") or objet.get("user_id"))
    if not pseudo and numero is None:
        return None
    note = objet.get("feedback_reputation")
    nb_avis = _entier(objet.get("feedback_count"))
    if isinstance(note, bool) or not isinstance(note, (int, float)) or not 0 <= note <= 5 or not nb_avis:
        note = None                                  # une note sans avis ne veut rien dire
    elif note <= 1:
        note = note * 5                              # Vinted la donne entre 0 et 1
    pro = objet.get("business")
    return Vendeur(
        id=str(numero) if numero is not None else None, pseudo=pseudo, nb_avis=nb_avis,
        note=round(float(note), 1) if note is not None else None,
        inscrit_le=_instant(objet.get("created_at") or objet.get("registered_at")),
        pro=pro if isinstance(pro, bool) else None)


def _mise_en_ligne(objet: dict) -> int | None:
    """Date écrite dans l'annonce, sinon celle de sa première photo."""
    photo = objet.get("photo")
    if photo is None and isinstance(objet.get("photos"), list) and objet["photos"]:
        photo = objet["photos"][0]
    photo = photo if isinstance(photo, dict) else {}
    grande = photo.get("high_resolution") if isinstance(photo.get("high_resolution"), dict) else {}
    return _instant(objet.get("created_at_ts") or objet.get("created_at") or grande.get("timestamp")
                    or photo.get("timestamp"))


def _annonce_json(objet: dict) -> AnnonceVue | None:
    numero, titre = _entier(objet.get("id")), _texte(objet.get("title"))
    prix = _montant(objet.get("price", objet.get("price_numeric")))
    lien = objet.get("url") or objet.get("path")
    if numero is None or not titre or prix is None or not isinstance(lien, str) or "/items/" not in lien:
        return None
    boite = objet.get("item_box") if isinstance(objet.get("item_box"), dict) else {}
    total = _montant(objet.get("total_item_price"))
    return AnnonceVue(
        id=numero, titre=titre, prix=prix, lien=lien_annonce(numero, lien),
        prix_total=total if total and total >= prix else None,
        etat=_etat(_texte(objet.get("status")), _texte(boite.get("second_line")),
                   _texte(boite.get("accessibility_label"))),
        marque=_texte(objet.get("brand_title")) or _texte(objet.get("brand")) or _texte(boite.get("first_line")),
        vendeur=_vendeur_json(objet.get("user")),
        publiee_le=_mise_en_ligne(objet))


# --- Texte visible ------------------------------------------------------------------

_MONTANT = re.compile(r"(\d[\d\s.,]*)\s*€")
_ETIQUETTE = re.compile(
    r",\s*(marque|brand|etat|état|condition|taille|size|prix|price|couleur)\s*:\s*", re.IGNORECASE)


def _lire_libelle(libelle: str) -> dict[str, str]:
    """« Titre, marque: LEGO, état: Bon état, 25,00 €, 26,95 € Frais Vinted inclus »."""
    lu: dict[str, str] = {}
    premiere = _ETIQUETTE.search(libelle)
    if premiere:
        coupe = premiere.start()
        for trouve in _ETIQUETTE.finditer(libelle):
            suite = libelle[trouve.end():]
            fin = re.search(r",\s*(?=\D|\d[\d\s.,]*€)", suite)
            nom = normaliser(trouve.group(1))
            lu.setdefault({"brand": "marque", "condition": "etat"}.get(nom, nom),
                          suite[:fin.start()].strip() if fin else suite.strip())
    else:
        prix = re.search(r",\s*\d[\d\s.,]*\s?€", libelle)
        coupe = prix.start() if prix else len(libelle)
    lu["titre"] = libelle[:coupe].strip(" ,")
    lu["prix"] = libelle[coupe:]
    return lu


def _annonce_html(numero: int, carte: dict[str, str]) -> AnnonceVue | None:
    libelle = _lire_libelle(carte.get("libelle") or carte.get("alt") or "")
    lien = carte.get("lien", "")
    titre = libelle.get("titre")
    if not titre:                                   # dernier recours : le nom dans l'adresse
        nom = re.search(r"/items/\d+-([\w%-]+)", lien)
        titre = urllib.parse.unquote(nom.group(1)).replace("-", " ") if nom else None
    montants = [m for m in (centimes(p) for p in _MONTANT.findall(libelle.get("prix", ""))) if m is not None]
    prix = centimes(carte.get("price-text"))
    if prix is None:
        prix = montants[0] if montants else None
    total = centimes(carte.get("total-combined-price"))
    if total is None and len(montants) > 1:
        total = montants[1]
    if not titre or not prix:
        return None
    vendeur = None
    if carte.get("vendeur"):
        identifiant, pseudo = carte["vendeur"].split("|", 1)
        vendeur = Vendeur(id=identifiant, pseudo=pseudo or None)
    return AnnonceVue(
        id=numero, titre=titre, prix=prix, lien=lien_annonce(numero, lien),
        prix_total=total if total is not None and total >= prix else None,
        etat=_etat(libelle.get("etat"), carte.get("description-subtitle"), carte.get("description-title")),
        marque=libelle.get("marque") or carte.get("description-title"), vendeur=vendeur)


def lien_annonce(numero: int, lien: str | None = None) -> str:
    """Adresse de l'annonce, toujours chez Vinted, sans paramètres de suivi."""
    nom = re.search(rf"/items/{numero}(-[\w%-]+)?", lien or "")
    return f"{RACINE}/items/{numero}{nom.group(1) or '' if nom else ''}"


def _completer(premiere, seconde):
    """Remplit les trous de la première lecture avec la seconde."""
    if seconde is None:
        return premiere
    for champ in fields(premiere):
        if getattr(premiere, champ.name) in (None, ""):
            setattr(premiere, champ.name, getattr(seconde, champ.name))
    return premiere


# --- Blocage --------------------------------------------------------------------------

_CONTROLE = re.compile(
    r"captcha-delivery\.com|cf-chl|cf_chl|cf-turnstile|challenge-form|px-captcha|just a moment|un instant\W"
    r"|verif\w+ (?:que vous etes|you are) |are you (?:a )?(?:human|robot)|pas un robot|access denied|acces (?:refuse|bloque)"
    r"|attention required|unusual traffic|trafic inhabituel|temporairement (?:bloque|restreint)")


def verifier_blocage(html: str, page: _Decoupe | None = None) -> None:
    """À appeler quand aucune annonce n'a été reconnue.

    Les pages normales de Vinted contiennent elles aussi des scripts de
    protection : seule une page courte, ou un message visible, compte.
    """
    page = page or _decouper(html)
    visible = normaliser(page.titre + " " + page.visible[:3000])
    if _CONTROLE.search(visible) or (len(html) < 60_000 and _CONTROLE.search(normaliser(html[:60_000]))):
        raise PageBloquee("contrôle anti-robot affiché")


# --- Les deux pages lues --------------------------------------------------------------

def _sans_planter(lire):
    """Une page assez étrange pour dérouter la lecture est une page inattendue, pas une panne."""
    @functools.wraps(lire)
    def lecture(html: str, *precisions):
        try:
            return lire(html, *precisions)
        except (PageInattendue, PageBloquee):
            raise
        except Exception as e:
            raise PageInattendue(f"lecture impossible : {type(e).__name__}, {e}") from e
    return lecture


_AUCUN_RESULTAT = re.compile(
    r"aucun (?:resultat|article|produit)|rien trouve|pas trouve (?:d'article|de resultat)|\b0 resultat|no results|no items")


def adresse_page(html: str) -> int | None:
    """Numéro de l'annonce, si cette page enregistrée est celle d'une seule annonce."""
    enregistree = re.search(r"saved from url=\(\d+\)(\S+)", html[:5000])
    metas = _decouper(html).metas
    for adresse in (enregistree.group(1) if enregistree else "", metas.get("canonical"), metas.get("og:url")):
        if adresse:
            annonce = re.search(r"/items/(\d{1,18})(?!\d)", adresse)
            return int(annonce.group(1)) if annonce else None
    return None


@_sans_planter
def lire_recherche(html: str) -> PageRecherche:
    """Annonces d'une page de résultats, dans l'ordre d'affichage."""
    page = _decouper(html)
    resultat = PageRecherche()
    trouvees: dict[int, AnnonceVue] = {}
    for objet in _objets(_valeurs_json(page)):
        if "total_entries" in objet and resultat.total is None:
            resultat.total = _entier(objet["total_entries"])
        annonce = _annonce_json(objet)
        if annonce:
            deja = trouvees.get(annonce.id)
            trouvees[annonce.id] = _completer(deja, annonce) if deja else annonce
    for numero, carte in page.cartes.items():
        vue = _annonce_html(numero, carte)
        if numero in trouvees:
            _completer(trouvees[numero], vue)
        elif vue:
            trouvees[numero] = vue
    resultat.annonces = list(trouvees.values())
    if resultat.annonces:
        return resultat
    if resultat.total == 0 or _AUCUN_RESULTAT.search(normaliser(page.visible)):
        resultat.total = 0
        return resultat
    verifier_blocage(html, page)
    raise PageInattendue("aucune annonce reconnue sur la page de recherche")


@_sans_planter
def lire_fiche(html: str, numero: int, maintenant: float | None = None) -> Fiche:
    """Page d'une annonce : état des ventes, vendeur, date, description."""
    maintenant = time.time() if maintenant is None else maintenant
    page = _decouper(html)
    fiche = Fiche()
    produit: dict = {}
    membres: list[Vendeur] = []
    vendue = False
    for objet in _objets(_valeurs_json(page)):
        if _entier(objet.get("id")) == numero and ("title" in objet or "price" in objet or "is_closed" in objet):
            produit = {**objet, **{c: v for c, v in produit.items() if v not in (None, "", "$undefined")}}
        if "feedback_count" in objet or "feedback_reputation" in objet:
            membre = _vendeur_json(objet)
            if membre:
                membres.append(membre)
        if objet.get("@type") == "Product":
            offre = objet.get("offers")
            offre = offre[0] if isinstance(offre, list) and offre else offre
            offre = offre if isinstance(offre, dict) else {}
            produit.setdefault("title", objet.get("name"))
            produit.setdefault("description", objet.get("description"))
            produit.setdefault("price", offre.get("price"))
            vendue = vendue or bool(re.search(r"(?i)outofstock|soldout", str(offre.get("availability", ""))))

    textes = page.textes
    etiquette = normaliser(textes.get("item-status--content") or textes.get("item-status"))
    vendue = (vendue or produit.get("is_closed") in (True, 1)
              or produit.get("item_closing_action") == "sold" or "vendu" in etiquette)
    fiche.reservee = produit.get("is_reserved") in (True, 1) or "reserve" in etiquette
    fiche.titre = _texte(produit.get("title")) or _texte(page.metas.get("og:title"))
    fiche.prix = _montant(produit.get("price")) or centimes(textes.get("item-price"))
    fiche.description = (_texte(produit.get("description")) or textes.get("itemprop:description")
                         or _texte(page.metas.get("og:description")))
    fiche.etat = _etat(_texte(produit.get("status")), textes.get("itemprop:status"),
                       textes.get("item-attributes-status"))
    fiche.vendeur = _choisir_vendeur(membres, produit, page)
    fiche.publiee_le = (_mise_en_ligne(produit)
                        or date_relative(textes.get("itemprop:upload_date")
                                         or textes.get("item-attributes-upload_date"), maintenant))
    fiche.statut = VENDUE if vendue else EN_LIGNE
    if not any((fiche.prix, fiche.description, fiche.vendeur, vendue)):
        verifier_blocage(html, page)
        raise PageInattendue("fiche d'annonce non reconnue")
    return fiche


def _choisir_vendeur(membres: list[Vendeur], produit: dict, page: _Decoupe) -> Vendeur | None:
    """Le vendeur de l'annonce, et non celui d'une annonce suggérée plus bas."""
    annonce = _vendeur_json(produit.get("user")) or Vendeur()
    numero = annonce.id or str(_entier(produit.get("user_id") or produit.get("seller_id")) or "")
    pseudo = annonce.pseudo or page.textes.get("profile-username")
    for membre in membres:
        if (numero and membre.id == numero) or (pseudo and membre.pseudo == pseudo):
            return _completer(membre, annonce)
    if annonce.cle:
        return annonce
    if membres and not numero and not pseudo:
        return membres[0]
    return _vendeur_html(page)


def _vendeur_html(page: _Decoupe) -> Vendeur | None:
    pseudo = page.textes.get("profile-username")
    if not pseudo or not re.fullmatch(r"[\w.\-]{1,40}", pseudo):
        return None
    texte = normaliser(page.visible)
    avis = re.search(r"\b(\d{1,3}(?: \d{3}){1,2}|\d{1,6}) (?:evaluations?|avis)\b", texte)
    aucun = re.search(r"(?:aucune evaluation|pas encore d'evaluation|aucun avis)", texte)
    nb_avis = int(avis.group(1).replace(" ", "")) if avis else (0 if aucun else None)
    return Vendeur(id=page.membres.get(pseudo), pseudo=pseudo, nb_avis=nb_avis)


_UNITES = {"seconde": 1, "minute": 60, "heure": HEURE, "jour": JOUR, "semaine": 7 * JOUR,
           "mois": 30 * JOUR, "an": 365 * JOUR, "annee": 365 * JOUR}


def date_relative(texte: str | None, maintenant: float) -> int | None:
    """« il y a 3 jours », « hier », « à l'instant » -> instant approché."""
    propre = normaliser(texte)
    if not propre:
        return None
    if "a l'instant" in propre or "quelques secondes" in propre:
        return int(maintenant)
    if re.search(r"\bavant-hier\b", propre):
        return int(maintenant - 2 * JOUR)
    if re.search(r"\bhier\b", propre):
        return int(maintenant - JOUR)
    trouve = re.search(r"\b(\d{1,3}|une?)\s+(seconde|minute|heure|jour|semaine|mois|annee|an)s?\b", propre)
    if not trouve:
        return None
    nombre = 1 if trouve.group(1).startswith("un") else int(trouve.group(1))
    instant = int(maintenant - nombre * _UNITES[trouve.group(2)])
    return instant if instant > 10**9 else None      # « il y a 300 ans » : une erreur de lecture
