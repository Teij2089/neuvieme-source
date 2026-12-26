"""Lecture des titres d'annonces.

Un titre Vinted est écrit à la main : « Lego Star wars 75192 neuf scellé »,
« Lot lego vrac 3kg + 12 figurines », « Notice lego 75192 ». Ce module dit ce
que l'annonce vend vraiment, et ce qu'il ne faut surtout pas comparer au prix
d'un set complet (une notice à 10 € n'est pas un set à −98 %).
"""

from __future__ import annotations

import re
from dataclasses import dataclass

from .outils import normaliser

SET = "set"                # un set identifié par son numéro
LOT = "lot"                # plusieurs sets, du vrac, un groupe de figurines
PARTIEL = "partiel"        # notice, boîte vide, figurine seule, pièce détachée…
ACCESSOIRE = "accessoire"  # éclairage, vitrine, vêtement, jeu vidéo…
AUTRE = "autre"            # pas du LEGO, ou une copie
INCONNU = "inconnu"        # du LEGO, mais sans numéro lisible

NEUF, OCCASION = "neuf", "occasion"

PIECES_MAX = 12000         # le plus gros set compte 11 695 pièces
TITRE_MAX = 300            # au-delà, un titre n'est plus un titre
DESCRIPTION_MAX = 5000


@dataclass(frozen=True)
class Analyse:
    nature: str
    numeros: tuple[str, ...] = ()
    incomplet: bool = False
    poids_g: int | None = None
    nb_pieces: int | None = None
    nb_figurines: int | None = None


# --- Quantités : elles contiennent des nombres qui ne sont pas des sets ------

_DEBUT = r"(?<![\d.,])"
_KILOS = re.compile(_DEBUT + r"(\d{1,3}(?:[.,]\d{1,3})?)\s*(?:kgs?|kilos?|kilogrammes?)(?:(\d{1,3})(?!\d))?(?![a-z])")
_GRAMMES = re.compile(_DEBUT + r"(\d{2,5})\s*(?:g|gr|grs|grammes?)(?![a-z0-9])")
_PIECES = re.compile(
    _DEBUT + r"(\d{1,3}(?:[ .]\d{3})+|\d{1,6})\s*\+?\s*(?:petites?\s+)?"
    r"(?:pieces?|pcs|pces|pc|briques?|elements?|teile|pezzi|piezas|stuks|parts|bricks)(?![a-z])")
_FIGURINES_NB = re.compile(
    _DEBUT + r"(\d{1,3})\s*(?:x\s*)?(?:petites?\s+)?"
    r"(?:mini[\s-]*figurines?|mini[\s-]*figs?|mini[\s-]*figures?|figurines?|figures?|"
    r"personnages?|bonhommes?|omini|minifiguren)(?![a-z])")
_PRIX = re.compile(_DEBUT + r"\d{1,5}(?:[.,]\d{1,2})?\s*(?:€|euros?|eur)(?![a-z])")
_MESURES = re.compile(
    _DEBUT + r"\d{1,4}(?:[.,]\d+)?(?:\s*x\s*\d{1,4}(?:[.,]\d+)?)*\s*(?:cm|mm|metres?|litres?|volts?|mah|ans)(?![a-z0-9])")
_SETS_NB = re.compile(_DEBUT + r"(\d{1,3})\s*(?:x\s*)?(?:sets?|boites?|coffrets?|polybags?)(?![a-z])")

# --- Numéros de set ----------------------------------------------------------

_NOMBRE = re.compile(r"(?<!\d)(\d{3,7})(?!\d)")
_ANNEE = re.compile(r"19[5-9]\d|20[0-4]\d")
_ANNONCE_NUMERO = re.compile(r"(?:\b(?:sets?|refs?|references?|numeros?|num|no?|art|article|modele)\s*[:.°]?|n\s*[°º]|#)\s*$")
_LETTRES_COLLEES = re.compile(r"([a-z]+)$")
_COLLAGES_ADMIS = {"lego", "legos", "set", "sets", "ref", "reference", "n", "no", "num", "numero"}

# --- Ce que vend l'annonce ----------------------------------------------------

_LEGO = re.compile(r"legos?(?![a-z])|\blegoland\b|\bduplo\b")
_COPIE = re.compile(
    r"\bcompatibles?\b|\b(?:type|style|genre|facon|comme|imitation|similaire|equivalent)\s+(?:a |de |du |aux? )?legos?\b"
    r"|\blepin\b|\bmould ?king\b|\bcobi\b|\bsluban\b|\bbluebrixx\b|\bcada\b|\bxingbao\b|\bwange\b|\bqman\b|\bsembo\b"
    r"|\bplaymobils?\b|\bmega ?(?:blo[ck]+s?|bloks|construx)\b|\b(?:pas|non|faux)\s+(?:du |des |de )?legos?\b"
    r"|\bcopies?\b|\bcontrefacons?\b|\breplique\b|\bcustom\b|\bmoc\b")
_ACCESSOIRES = re.compile(
    r"\b(?:kits? (?:d'|de )?(?:led|eclairage|lumieres?)|eclairages?|leds?|light(?:ing)? kit|lightailing|briksmax"
    r"|vitrines?|presentoirs?|supports?|socles?|stands?|plexi(?:glas)?|acryliques?|organiseurs?"
    r"|(?:(?:boites?|bacs?|caisses?|sacs?|tetes?|tapis|meubles?) de )?rangements?"
    r"|porte[- ]cles?|t[- ]?shirts?|tee[- ]?shirts?|pyjamas?|sweat(?:shirt)?s?|pulls?|chaussettes?|chaussures?"
    r"|baskets|sneakers|casquettes?|bonnets?|deguisements?|costumes?|montres?|reveils?|lampes?|veilleuses?"
    r"|jeux? video|ps[345]|xbox|switch|wii|3ds|psp|dvd|blu[- ]?ray|puzzles?|posters?|affiches?|cartes? a \w+"
    r"|trading cards?|peluches?|sacs? a dos|cartables?|trousses?|gourdes?|lunch ?box|mugs?|tasses?|coussins?"
    r"|housses? de couette|parures? de lit|cahiers?|stylos?)\b")
_LIVRES = re.compile(r"\b(?:livres?|albums?|magazines?|encyclopedies?|catalogues?|bandes? dessinees?|bd)\b")
_POUR_LEGO = re.compile(r"\b(?:pour|for|per|fur|voor|para)\s+(?:le |la |les |set |votre |ton )*legos?\b")
_NOTICE = re.compile(
    r"\b(?:notices?|instructions?|livrets?|manuels?|manuals?|istruzioni|instrucciones|(?:bau)?anleitung(?:en)?"
    r"|handleiding(?:en)?|booklets?|plans? de montage|autocollants?|stickers?|aufkleber|adesivi)\b")
_NOTICE_APRES_NUMERO = re.compile(r"\d\W*(?:la |les )?" + _NOTICE.pattern)
_BOITE = r"\b(?:boites?|boxe?s?|cartons?|emballages?|scatole?|cajas?|doos|karton)\b"
_BOITE_VIDE = re.compile(
    _BOITE + r"(?:(?!\b(?:pas|non)\b).)*\b(?:vides?|seules?|uniquement|only|empty|vuot[ae]|vacias?|lege|leer)\b"
    r"|\b(?:empty|lege|leere?|nur|solo|just|juste|que) (?:la |le |il |die )?(?:boites?|box|doos|karton|scatola|caja)\b"
    r"|" + _BOITE + r".*\bsans (?:les? |ses? |aucun )?(?:legos?|briques?|set|contenu|pieces?)\b")
_BOITE_ET_NOTICE = re.compile(r"^\W*(?:legos?\W+)?boites?\s*(?:et|\+|&|,|/)\s*(?:la |sa )?notices?\b")
_FIGURINE = re.compile(
    r"\b(?:mini[\s-]*)?(?:figurines?|figs?|figures?)\b|\bminifiguren\b|\bpersonnages?\b|\bbonhommes?\b|\bomini\b")
_DETACHEES = re.compile(
    r"\bpieces? (?:detachees?|de rechange)\b|\bspare parts?\b"
    r"|\b(?:briques?|plaques?|plates?|tiles?|bricks?|slopes?|tuiles?|pentes?|poutres?|pneus?|roues?|jantes?)\b"
    r".*\b\d{1,2}\s?x\s?\d{1,2}\b")
_A_L_UNITE = re.compile(r"\bl'unite\b|\bau choix\b|\bprix (?:unitaire|par|a la piece)\b|\bchacune?\b|/\s?(?:unite|piece)\b")
_PAS_A_VENDRE = re.compile(r"\b(?:re)?cherche\b|\breserve?e?s?\b|\bne pas acheter\b|\bdeja vendue?\b|\breserved\b")
_SEUL = re.compile(r"^\W*(?:seule?s?|uniquement|seulement|only)\b")
_SEUL_AVANT = re.compile(r"\b(?:seulement|uniquement|juste|only|just|solo|nur|alleen)\s+(?:les? |la |il |the )?$")
_INCLUS = re.compile(
    r"(?:\b(?:avec|et|plus|sans|ni|inclu\w*|complet\w*|with|con|mit|met|e|y|und|and)|[+&])\s*"
    r"(?:(?:les?|la|ses|sa|son|leurs?|toutes?|tous|une?|the|\d{1,3})\s+|l')*$")
_RASSURE = re.compile(
    r"\bcomplet|\bavec\b|\binclu|\bboites?\b|\bneuf|\bneuve|\bscelle|\bset\b|\bfigurines?\b|\bminifigs?\b|\bet\b|[+&]")
_LOT = re.compile(
    r"\blots?\b|\bvrac\b|\bbundle\b|\bjob ?lot\b|\blotto\b|\blote\b|\bkonvolut\b|\bpartij\b|\bmelange\b|\ben gros\b"
    r"|\bensemble de (?!construction|jeu|briques)|\bplusieurs\b")
_CONTENANT = re.compile(
    r"\b(?:caisses?|bacs?|sacs?|cartons?|paniers?|seaux?|malles?|valises?|tonneaux?|tas)\s+(?:plein\w*\s+|rempli\w*\s+)?"
    r"(?:de\s+|d')?(?:legos?|briques?|pieces?)\b")

# --- État réel, d'après les mots du vendeur ------------------------------------

_RIEN_NE_MANQUE = re.compile(
    r"\b(?:aucune?s?|sans|zero|0|pas de|ni)\s+(?:pieces?\s+|elements?\s+)?manquante?s?\b"
    r"|\b(?:il\s+)?(?:ne\s+|n'(?:y\s+)?)?manque\s+(?:rien|aucune?)\b|\brien ne manque\b|\bne manque (?:rien|pas)\b"
    r"|\baucune? (?:piece|element|figurine) ne manque\b|\b(?:nothing|no parts?|no pieces?) missing\b")
_MANQUE_LA_BOITE = re.compile(                      # le set lui-même est entier
    r"\b(?:notices?|boites?|autocollants?|stickers?|emballages?)\s+(?:est |sont )?manquante?s?\b"
    r"|\bmanque\s+(?:juste |seulement |uniquement |que )?(?:la |les? |l')?(?:notices?|boites?|autocollants?|stickers?|emballages?)\b")
_INCOMPLET = re.compile(
    r"\bincomplet\w*\b|\bunvollstandig\w*\b|\bmanqu(?:e|ent|ants?|antes?)\b|\bmissing\b|\ba completer\b"
    r"|\b(?:pas|non|presque|quasi(?:ment)?)\s+(?:entierement\s+)?complet\w*\b"
    r"|\bsans\s+(?:les\s+|ses\s+|la\s+|le\s+|aucune?\s+)?(?:mini[\s-]*)?(?:figurines?|figs?|personnages?|bonhommes?)\b"
    r"|\b(?:no|without|senza|sin|ohne|zonder|geen) (?:las |le |die )?(?:mini)?(?:fig\w*|omini)\b")
_JAMAIS_SERVI = re.compile(
    r"\b(?:jamais|non|pas|ni)\s+(?:ete\s+|encore\s+)?(?:monte|ouvert|construit|assemble|utilise|expose|deballe)\w*")
_DEJA_MONTE = re.compile(
    r"\b(?:monte|construit|assemble|expose|deballe|ouvert|utilise)(?:e?s?)\b|\boccasion\b|\bsans (?:sa |la )?boites?\b"
    r"|\bused\b|\busato\b|\busado\b|\bgebraucht\b|\bgebruikt\b")
_ABIME = re.compile(r"\b(?:casse|jauni|use|abime|fissure)e?s?\b")
_BOITE_ABIMEE = re.compile(_BOITE + r"\s+(?:\w+\s+){0,2}(?:abime|use|ecrase|dechire|enfonce)\w*")
_SCELLE = re.compile(r"\bscelle\w*\b|\bsealed\b|\bmisb\b|\bbnib\b|\bnisb\b|\bsigillat\w+\b|\bprecintad\w+\b|\bversiegelt\b")


def _nombre(texte: str) -> float:
    return float(texte.replace(",", "."))


def _entier(texte: str) -> int:
    return int(re.sub(r"\D", "", texte))


def _lire_numeros(texte: str, connus: frozenset[str], en_lot: bool) -> tuple[list[str], int | None]:
    """Numéros de set du texte (quantités déjà retirées) et position du premier."""
    numeros: list[str] = []
    premier = None
    for trouve in _NOMBRE.finditer(texte):
        numero = trouve.group(1)
        avant, apres = texte[:trouve.start()], texte[trouve.end():]
        if numero[0] == "0" or re.search(r"\d[.,]$", avant) or re.match(r"[.,]\d", apres):
            continue
        annonce = bool(_ANNONCE_NUMERO.search(avant))
        colle = _LETTRES_COLLEES.search(avant)
        if colle and colle.group(1) not in _COLLAGES_ADMIS:
            continue                                    # sw0585 : une figurine
        if len(numero) < 5 and re.match(r"[a-z]", apres) and not apres.startswith("lego"):
            continue                                    # 1080p, 1500w
        longueur = len(numero)
        if numero in connus or (annonce and longueur <= 5):
            retenu = True
        elif longueur == 5:
            retenu = True
        elif longueur == 4:
            retenu = not _ANNEE.fullmatch(numero) and not (en_lot and numero.endswith("00"))
        else:                                           # cadeaux 500xxxx, séries 910xxx
            retenu = (longueur == 7 and numero.startswith("500")) or (longueur == 6 and numero.startswith("910"))
        if retenu:
            if premier is None:
                premier = trouve.start()
            if numero not in numeros:
                numeros.append(numero)
    return numeros, premier


def _sans_nombre_isole(numeros: list[str], texte: str) -> list[str]:
    """« Lego 42056 porsche 2704 » : 2704 est un nombre de pièces sans unité.

    Deux sets vendus ensemble sont reliés (« + », « et », « , », « / ») ou
    écrits de la même façon (75300 75301).
    """
    longs = [n for n in numeros if len(n) >= 5]
    if len(longs) != 1 or len(numeros) < 2:
        return numeros
    if re.search(r"\d\s*(?:[+&,/]|et\b)[^\d]*\d|\d[^\d]*(?:[+&,/]|\bet)\s*\d", texte):
        return numeros
    return longs


def _retirer_quantites(texte: str) -> tuple[str, dict[str, int | None]]:
    """Sépare poids, pièces, figurines et prix des vrais numéros de set."""
    lu: dict[str, int | None] = {"poids_g": None, "nb_pieces": None, "nb_figurines": None, "nb_sets": None}

    def retirer(motif: re.Pattern, lire) -> None:
        nonlocal texte

        def remplacer(trouve: re.Match) -> str:
            return " § " if lire(trouve) else trouve.group()
        texte = motif.sub(remplacer, texte)

    def kilos(m):
        grammes = _nombre(m.group(1)) * 1000
        if m.group(2):                                  # « 3kg5 », « 1kg200 »
            grammes += int(m.group(2).ljust(3, "0"))
        lu["poids_g"] = lu["poids_g"] or round(grammes)
        return True

    def grammes(m):
        if int(m.group(1)) < 50:
            return False
        lu["poids_g"] = lu["poids_g"] or int(m.group(1))
        return True

    def pieces(m):
        nombre = _entier(m.group(1))
        if nombre > PIECES_MAX:                         # « 75192 pièces » : un numéro
            return False
        if nombre > 1:
            lu["nb_pieces"] = lu["nb_pieces"] or nombre
        return True

    def figurines(m):
        lu["nb_figurines"] = lu["nb_figurines"] or int(m.group(1))
        return True

    def sets(m):
        lu["nb_sets"] = lu["nb_sets"] or int(m.group(1))
        return True

    retirer(_KILOS, kilos)
    retirer(_GRAMMES, grammes)
    retirer(_PIECES, pieces)
    retirer(_FIGURINES_NB, figurines)
    retirer(_PRIX, lambda m: True)
    retirer(_MESURES, lambda m: True)
    retirer(_SETS_NB, sets)
    return texte, lu


def analyser(titre: str, marque: str | None = None, connus: frozenset[str] = frozenset()) -> Analyse:
    """Dit ce que vend une annonce, d'après son titre."""
    texte = normaliser(titre[:TITRE_MAX])
    marque_lego = bool(_LEGO.search(normaliser(marque)))
    if _COPIE.search(texte) or not (_LEGO.search(texte) or marque_lego):
        return Analyse(AUTRE)

    en_lot = bool(_LOT.search(texte))
    sans_quantites, lu = _retirer_quantites(texte)
    if en_lot and lu["nb_pieces"] is None:              # « lot de 2000 lego »
        trouve = re.search(_DEBUT + r"(\d{2,4}0)\s*legos?\b", sans_quantites)
        if trouve:
            lu["nb_pieces"] = int(trouve.group(1))
            sans_quantites = sans_quantites[:trouve.start()] + " § " + sans_quantites[trouve.end():]
    numeros, premier = _lire_numeros(sans_quantites, connus, en_lot)
    if not en_lot:
        numeros = _sans_nombre_isole(numeros, sans_quantites)
    commun = dict(
        numeros=tuple(numeros),
        incomplet=est_incomplet(texte),
        poids_g=lu["poids_g"], nb_pieces=lu["nb_pieces"], nb_figurines=lu["nb_figurines"],
    )
    en_vrac = bool((lu["poids_g"] or 0) >= 300 or (en_lot and (lu["nb_pieces"] or 0) >= 50))

    def seul_objet(motif: re.Pattern) -> bool:
        """Le mot désigne-t-il l'objet vendu, plutôt qu'un « avec notice » ?"""
        for trouve in motif.finditer(sans_quantites):
            avant, apres = sans_quantites[:trouve.start()], sans_quantites[trouve.end():]
            if _SEUL.match(apres) or _SEUL_AVANT.search(avant):
                return True
            if _INCLUS.search(avant):
                continue
            if premier is None or trouve.start() < premier:
                return True
        return False

    if _A_L_UNITE.search(texte) or _PAS_A_VENDRE.search(texte):
        return Analyse(PARTIEL, **commun)
    if not en_vrac:
        if (_BOITE_VIDE.search(texte)
                or (_BOITE_ET_NOTICE.search(texte) and not re.search(r"\bcomplet|\bfigurines?|\bbriques?|\bset\b", texte))
                or seul_objet(_NOTICE)
                or (_NOTICE_APRES_NUMERO.search(sans_quantites) and not _RASSURE.search(texte))
                or _DETACHEES.search(texte)):
            return Analyse(PARTIEL, **commun)
        if seul_objet(_ACCESSOIRES) or (_POUR_LEGO.search(texte) and _ACCESSOIRES.search(texte)):
            return Analyse(ACCESSOIRE, **commun)
        if not numeros and _LIVRES.search(texte):
            return Analyse(ACCESSOIRE, **commun)
    if (en_lot or en_vrac or len(numeros) >= 2 or (lu["nb_sets"] or 0) >= 2
            or (not numeros and ((lu["nb_figurines"] or 0) >= 2 or _CONTENANT.search(texte)))):
        return Analyse(LOT, **commun)
    if seul_objet(_FIGURINE):
        return Analyse(PARTIEL, **commun)
    return Analyse(SET if numeros else INCONNU, **commun)


def analyser_description(texte: str, connus: frozenset[str] = frozenset()) -> Analyse:
    """Complète un lot avec sa description : numéros, poids, pièces, figurines."""
    propre = normaliser(texte[:DESCRIPTION_MAX])
    sans_quantites, lu = _retirer_quantites(propre)
    numeros, _ = _lire_numeros(sans_quantites, connus, en_lot=True)
    return Analyse(LOT, tuple(numeros[:40]), est_incomplet(propre),
                   lu["poids_g"], lu["nb_pieces"], lu["nb_figurines"])


def est_incomplet(texte: str) -> bool:
    propre = _MANQUE_LA_BOITE.sub(" ", _RIEN_NE_MANQUE.sub(" ", normaliser(texte)))
    return bool(_INCOMPLET.search(propre))


def est_abime(texte: str) -> bool:
    """Pièces cassées, jaunies… Une boîte abîmée ne compte pas."""
    return bool(_ABIME.search(_BOITE_ABIMEE.sub(" ", normaliser(texte))))


def est_deja_monte(texte: str) -> bool:
    return bool(_DEJA_MONTE.search(_JAMAIS_SERVI.sub(" ", normaliser(texte))))


def est_scelle(texte: str) -> bool:
    return bool(_SCELLE.search(normaliser(texte)))


def famille_etat(etat: str | None, *textes: str | None) -> str | None:
    """« neuf » ou « occasion » : on ne compare un set qu'à ses semblables.

    Un set annoncé neuf mais déjà monté se revend au prix de l'occasion.
    """
    dit = normaliser(etat)
    texte = " ".join(t for t in textes if t)
    if dit.startswith("neuf"):
        return OCCASION if est_deja_monte(texte) else NEUF
    if dit:
        return OCCASION
    if est_scelle(texte):
        return NEUF
    return OCCASION if est_deja_monte(texte) else None


def mentions(texte: str) -> dict[str, bool | None]:
    """Ce que le vendeur dit de la boîte, de la notice et du contenu."""
    propre = normaliser(texte)

    def presence(mots: str) -> bool | None:
        if re.search(rf"\b(?:sans|ni|pas de|pas d'|no|senza|sin|ohne)\s+(?:la |sa |les? |ses |d')?(?:{mots})\b", propre):
            return False
        return True if re.search(rf"\b(?:{mots})\b", propre) else None

    complet = None
    if est_incomplet(propre):
        complet = False
    elif re.search(r"\bcomplet\w*\b", propre) or _RIEN_NE_MANQUE.search(propre):
        complet = True
    return {
        "boite": presence("boites?|box|emballage|carton"),
        "notice": presence("notices?|instructions?|livrets?|manuels?"),
        "complet": complet,
        "scelle": True if est_scelle(propre) else None,
    }
