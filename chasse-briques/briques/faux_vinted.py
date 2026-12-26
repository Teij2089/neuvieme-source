"""Un faux site Vinted, pour la démonstration et les tests.

Tout y est inventé : vendeurs, prix, annonces. Les pages imitent la forme des
vraies (données JSON dans la page, puis texte visible), avec plusieurs
présentations possibles, puisque Vinted change souvent la sienne.
"""

from __future__ import annotations

import html
import json
import re
import urllib.parse
from collections import deque
from dataclasses import dataclass

from .outils import JOUR, arrondi, euros, normaliser
from .vinted import Reponse

RACINE = "https://www.vinted.fr"
PREMIER_NUMERO = 990_000_000_001      # hors de portée des vrais numéros : aucun lien ne mène à une vraie annonce
PAR_PAGE = 96

ROBOTS = """User-agent: *
Disallow: /util
Disallow: /apipie/
Disallow: /admin_alert/new
"""
PAGE_CONTROLE = """<!DOCTYPE html><html lang="fr"><head><title>Just a moment...</title></head>
<body><div id="challenge-form">Vérifions que vous êtes humain. Cela peut prendre quelques secondes.</div>
<script src="/cdn-cgi/challenge-platform/h/b/orchestrate/chl_page/v1"></script></body></html>"""
PAGE_CONTROLE_2 = """<html><head><title>vinted.fr</title></head><body><script>var dd={'rt':'c','host':
'geo.captcha-delivery.com'}</script><script src="https://ct.captcha-delivery.com/c.js"></script></body></html>"""
PAGE_ETRANGE = "<!DOCTYPE html><html><head><title>Vinted</title></head><body><h1>Bienvenue</h1><p>Page refaite.</p></body></html>"


class Horloge:
    """Une horloge que l'on avance à la main : trois semaines passent en une seconde."""

    def __init__(self, depart: float):
        self.instant = float(depart)
        self.sommeils: list[float] = []

    def __call__(self) -> float:
        return self.instant

    def dormir(self, secondes: float) -> None:
        self.sommeils.append(secondes)
        self.instant += secondes

    def avancer(self, secondes: float) -> None:
        self.instant += secondes


@dataclass
class FauxVendeur:
    id: int
    pseudo: str
    nb_avis: int | None = 40
    note: float | None = 4.9
    inscrit_le: float | None = None


@dataclass
class FausseAnnonce:
    id: int
    titre: str
    prix: int
    etat: str | None
    vendeur: FauxVendeur
    publiee_le: float
    description: str = ""
    marque: str | None = "LEGO"
    statut: str = "en_ligne"               # 'en_ligne', 'vendue' ou 'retiree'
    reservee: bool = False

    @property
    def lien(self) -> str:
        nom = re.sub(r"[^a-z0-9]+", "-", normaliser(self.titre)).strip("-")
        return f"{RACINE}/items/{self.id}-{nom}"

    @property
    def total(self) -> int:
        return self.prix + arrondi(70 + self.prix * 0.05)


class FauxVinted:
    """S'utilise à la place du réseau : on lui donne une adresse, il rend une page."""

    def __init__(self, horloge, presentation: str = "complete"):
        self.horloge = horloge
        self.presentation = presentation    # 'complete' (JSON et texte), 'json' ou 'texte'
        self.annonces: dict[int, FausseAnnonce] = {}
        self.vendeurs: dict[str, FauxVendeur] = {}
        self.demandes: list[tuple[float, str]] = []
        self.imprevus: deque = deque()      # réponses ou pannes à servir avant les vraies pages

    # --- Peupler le site -----------------------------------------------------------

    def vendeur(self, pseudo: str, nb_avis: int | None = 40, note: float | None = 4.9,
                age_jours: float | None = None) -> FauxVendeur:
        if pseudo not in self.vendeurs:
            inscrit_le = self.horloge() - age_jours * JOUR if age_jours is not None else None
            self.vendeurs[pseudo] = FauxVendeur(70_000_000 + len(self.vendeurs), pseudo, nb_avis,
                                                note if nb_avis else None, inscrit_le)
        return self.vendeurs[pseudo]

    def publier(self, titre: str, prix: float, etat: str | None = "Très bon état",
                vendeur: FauxVendeur | str = "marie_l", description: str = "", age_jours: float = 0,
                marque: str | None = "LEGO") -> int:
        numero = PREMIER_NUMERO + len(self.annonces)
        if isinstance(vendeur, str):
            vendeur = self.vendeur(vendeur)
        self.annonces[numero] = FausseAnnonce(numero, titre, arrondi(prix * 100), etat, vendeur,
                                              self.horloge() - age_jours * JOUR, description, marque)
        return numero

    # --- Servir une page --------------------------------------------------------------

    def __call__(self, adresse: str) -> Reponse:
        self.demandes.append((self.horloge(), adresse))
        if self.imprevus:
            imprevu = self.imprevus.popleft()
            if isinstance(imprevu, Exception):
                raise imprevu
            if imprevu is not None:
                return Reponse(imprevu.statut, imprevu.adresse or adresse, imprevu.texte, imprevu.entetes)
        morceaux = urllib.parse.urlsplit(adresse)
        if morceaux.path == "/robots.txt":
            return Reponse(200, adresse, ROBOTS)
        if morceaux.path.startswith("/catalog"):
            return Reponse(200, adresse, self.page_recherche(dict(urllib.parse.parse_qsl(morceaux.query))))
        fiche = re.match(r"/items/(\d+)", morceaux.path)
        annonce = self.annonces.get(int(fiche.group(1))) if fiche else None
        if annonce is None or annonce.statut == "retiree":
            return Reponse(404, adresse, "<html><title>Page introuvable</title><body>Page introuvable</body></html>")
        return Reponse(200, adresse, self.page_annonce(annonce))

    def chercher(self, parametres: dict[str, str]) -> list[FausseAnnonce]:
        mots = normaliser(parametres.get("search_text")).split()
        mini, maxi = (float(parametres.get(c, d)) * 100 for c, d in (("price_from", 0), ("price_to", 1e9)))
        trouvees = [a for a in self.annonces.values() if a.statut == "en_ligne" and mini <= a.prix <= maxi
                    and all(m in normaliser(f"{a.titre} {a.description} {a.marque}") for m in mots)]
        return sorted(trouvees, key=lambda a: (-a.publiee_le, -a.id))

    # --- Fabriquer les pages ------------------------------------------------------------

    def page_recherche(self, parametres: dict[str, str]) -> str:
        toutes = self.chercher(parametres)
        montrees = toutes[:PAR_PAGE]
        corps = "" if self.presentation == "json" else (
            "".join(self._carte(a) for a in montrees) or "<h2>Aucun résultat trouvé</h2>")
        donnees = {"catalogItems": {"items": [self._annonce_json(a) for a in montrees],
                                    "pagination": {"current_page": 1, "per_page": PAR_PAGE, "total_entries": len(toutes)}}}
        return self._page("Résultats | Vinted", corps, donnees)

    def page_annonce(self, a: FausseAnnonce) -> str:
        e = html.escape
        etiquette = {"vendue": "Vendu", "en_ligne": "Réservé" if a.reservee else ""}[a.statut]
        avis = "" if a.vendeur.nb_avis is None else (
            f"<span>{a.vendeur.nb_avis} évaluations</span>" if a.vendeur.nb_avis else "<span>Aucune évaluation</span>")
        jours = int((self.horloge() - a.publiee_le) / JOUR)
        corps = (
            (f'<div data-testid="item-status--content">{etiquette}</div>' if etiquette else "")
            + f'<h1>{e(a.titre)}</h1><div data-testid="item-price"><p>{euros(a.prix)}</p></div>'
            f'<div data-testid="item-attributes-status"><span>État</span><span itemprop="status">{e(a.etat or "")}</span></div>'
            f'<div itemprop="upload_date"><span>{f"il y a {jours} jours" if jours > 1 else "hier" if jours else "à l’instant"}</span></div>'
            f'<div itemprop="description"><span>{e(a.description)}</span></div>'
            f'<div><span data-testid="profile-username">{e(a.vendeur.pseudo)}</span>{avis}</div>')
        # Les annonces suggérées viennent d'abord, avec leurs vendeurs : ne pas s'y tromper.
        autres = [{**self._annonce_json(x), "user": self._vendeur_json(x.vendeur)}
                  for x in list(self.annonces.values())[:3] if x.id != a.id]
        donnees = {"similar_items": autres,
                   "item": {**self._annonce_json(a), "description": a.description, "is_closed": a.statut == "vendue",
                            "is_reserved": a.reservee, "user": self._vendeur_json(a.vendeur)}}
        return self._page(f"{e(a.titre)} | Vinted", "" if self.presentation == "json" else corps, donnees,
                          f'<link rel="canonical" href="{a.lien}"/>')

    def _page(self, titre: str, corps: str, donnees: dict, entete: str = "") -> str:
        scripts = ""
        if self.presentation != "texte":
            flux = "1a:" + json.dumps(["$", "div", None, donnees], ensure_ascii=False) + "\n"
            milieu = len(flux) // 2                # les vraies pages coupent leurs données n'importe où
            for morceau in ("0:[\"$\",\"html\",null,{}]\n", flux[:milieu], flux[milieu:]):
                pousse = json.dumps([1, morceau], ensure_ascii=False).replace("</", "<\\/")
                scripts += f"<script>self.__next_f.push({pousse})</script>"
        return (f"<!DOCTYPE html><html lang=\"fr\"><head><title>{titre}</title>{entete}</head>"
                f"<body><main>{corps}</main>{scripts}</body></html>")

    @staticmethod
    def _carte(a: FausseAnnonce) -> str:
        repere, e = f'data-testid="product-item-id-{a.id}', html.escape
        etat = f", état: {a.etat}" if a.etat else ""
        libelle = f"{a.titre}, marque: {a.marque}{etat}, {euros(a.prix)}, {euros(a.total)} Frais Vinted inclus"
        return (f'<div {repere}"><img {repere}--image--img" alt="{e(libelle)}" src="photo.webp">'
                f'<a href="{a.lien}?referrer=catalog" {repere}--overlay-link" title="{e(libelle)}"></a>'
                f'<a href="{RACINE}/member/{a.vendeur.id}-{a.vendeur.pseudo}">{a.vendeur.pseudo}</a>'
                f'<p {repere}--description-title">{e(a.marque or "")}</p>'
                f'<p {repere}--description-subtitle">{e(a.etat or "")}</p>'
                f'<p {repere}--price-text">{euros(a.prix)}</p>'
                f'<span {repere}--total-combined-price">{euros(a.total)}</span></div>')

    @staticmethod
    def _annonce_json(a: FausseAnnonce) -> dict:
        def montant(centimes: int) -> dict:
            return {"amount": f"{centimes / 100:.2f}", "currency_code": "EUR"}
        return {"id": a.id, "title": a.titre, "price": montant(a.prix), "total_item_price": montant(a.total),
                "brand_title": a.marque, "status": a.etat, "url": a.lien, "path": urllib.parse.urlsplit(a.lien).path,
                "user": {"id": a.vendeur.id, "login": a.vendeur.pseudo},
                "photo": {"id": a.id, "high_resolution": {"timestamp": int(a.publiee_le)}}}

    @staticmethod
    def _vendeur_json(v: FauxVendeur) -> dict:
        donnees = {"id": v.id, "login": v.pseudo}
        if v.nb_avis is not None:
            donnees.update(feedback_count=v.nb_avis, feedback_reputation=(v.note or 0) / 5)
        if v.inscrit_le is not None:
            donnees["created_at"] = int(v.inscrit_le)
        return donnees
