"""Vos achats et vos ventes réels : ils corrigent les prix de référence."""

from __future__ import annotations

from dataclasses import dataclass

from .affaires import Evaluateur, calculer_marge
from .base import Base
from .outils import euros, texte_sur
from .prix import Prix, nom_probable
from .titres import LOT, OCCASION, SET


class ErreurSaisie(Exception):
    """Ce qui a été tapé ne permet pas d'enregistrer ; le message dit pourquoi."""


@dataclass
class Proposition:
    """Ce que l'outil sait déjà d'une annonce achetée, pour éviter de le retaper."""
    annonce_id: int | None = None
    numero: str | None = None
    famille: str | None = None
    libelle: str = ""
    prix: int | None = None
    frais: int | None = None
    mediane: int | None = None
    conseille: int | None = None


def frais_d_achat(prix: int, frais, prix_total: int | None = None, en_lot: bool = False) -> int:
    """Frais Vinted et port, estimés comme dans les alertes."""
    marge = calculer_marge(prix, 0, frais, prix_total, en_lot)
    return marge.frais_vinted + marge.port


def proposer(base: Base, configuration, maintenant: float, annonce_id: int | None = None,
             numero: str | None = None) -> Proposition:
    p = Proposition(annonce_id=annonce_id, numero=numero)
    annonce = base.annonce(annonce_id) if annonce_id else None
    if annonce:
        evaluation = Evaluateur(base, configuration, maintenant).evaluer(annonce)
        numeros = evaluation.numeros
        if numero is None and annonce["nature"] == SET:
            p.numero = numeros[0]
        p.famille, p.libelle, p.prix = annonce["famille"], annonce["titre"], annonce["prix"]
        p.frais = frais_d_achat(annonce["prix"], configuration.frais, annonce["prix_total"], annonce["nature"] == LOT)
        if evaluation.marge:
            p.conseille = evaluation.marge.revente
    if p.numero:
        reference = Prix(base, configuration.reperage, maintenant).reference(
            p.numero, p.famille or OCCASION, sauf=annonce_id)
        if reference:
            p.mediane, p.conseille = reference.mediane, reference.prix
        if not p.libelle:
            p.libelle = f"LEGO {p.numero} {nom_probable(base, p.numero)}".strip()
    return p


def noter_achat(base: Base, p: Proposition, achete_le: int) -> int:
    if p.prix is None or p.prix <= 0:
        raise ErreurSaisie("il faut un prix d'achat supérieur à zéro")
    if p.frais is None or p.frais < 0:
        raise ErreurSaisie("il faut le montant des frais (0 s'il n'y en a pas)")
    if p.annonce_id and base.valeur("SELECT 1 FROM achats WHERE annonce_id = ?", p.annonce_id):
        raise ErreurSaisie(f"l'annonce {p.annonce_id} est déjà dans vos achats")
    with base.cx:
        return base.cx.execute("""
            INSERT INTO achats (annonce_id, numero, famille, libelle, achete_le, prix, frais, mediane, conseille)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)""",
            (p.annonce_id, p.numero, p.famille, p.libelle or "achat LEGO", achete_le, p.prix, p.frais,
             p.mediane, p.conseille)).lastrowid


def noter_vente(base: Base, configuration, achat_id: int, prix: int, frais: int, vendu_le: int,
                maintenant: float, numero: str | None = None, reste: bool = False) -> int:
    """Une vente. « reste » : l'achat était un lot, et tout n'est pas encore revendu."""
    achat = base.ligne("SELECT * FROM achats WHERE id = ?", achat_id)
    if achat is None:
        raise ErreurSaisie(f"je ne trouve pas l'achat n° {achat_id} (la commande « achats » donne la liste)")
    if achat["termine"]:
        raise ErreurSaisie(f"l'achat n° {achat_id} est déjà entièrement revendu")
    if prix <= 0:
        raise ErreurSaisie("il faut un prix de vente supérieur à zéro")
    if frais < 0:
        raise ErreurSaisie("les frais ne peuvent pas être négatifs")
    if vendu_le < achat["achete_le"] - 86400:
        raise ErreurSaisie("la vente serait plus ancienne que l'achat : vérifiez la date")
    numero_vendu, mediane = numero or achat["numero"], None
    if numero_vendu == achat["numero"]:
        mediane = achat["mediane"]
    if mediane is None and numero_vendu:
        reference = Prix(base, configuration.reperage, maintenant).reference(numero_vendu, achat["famille"] or OCCASION)
        mediane = reference.mediane if reference else None
    with base.cx:
        vente = base.cx.execute("""
            INSERT INTO ventes (achat_id, numero, famille, vendu_le, prix, frais, mediane) VALUES (?, ?, ?, ?, ?, ?, ?)""",
            (achat_id, numero_vendu, achat["famille"], vendu_le, prix, frais, mediane)).lastrowid
        if not reste:
            base.cx.execute("UPDATE achats SET termine = 1 WHERE id = ?", (achat_id,))
    return vente


def gain_reel(base: Base, achat) -> int:
    """Ce que l'achat a rapporté jusqu'ici (négatif tant qu'il n'est pas remboursé)."""
    encaisse = base.valeur("SELECT COALESCE(SUM(prix - frais), 0) FROM ventes WHERE achat_id = ?", achat["id"])
    return encaisse - achat["prix"] - achat["frais"]


def liste(base: Base, seulement_en_cours: bool = False) -> list[str]:
    """Deux lignes par achat : ce que c'est, puis où il en est."""
    lignes = []
    for achat in base.lignes("SELECT * FROM achats WHERE termine = 0 OR ? ORDER BY termine, id", not seulement_en_cours):
        gain = gain_reel(base, achat)
        nb_ventes = base.valeur("SELECT COUNT(*) FROM ventes WHERE achat_id = ?", achat["id"])
        if achat["termine"]:
            suite = f"revendu, gain réel {euros(gain, signe=True)}"
        elif nb_ventes:
            suite = f"revendu en partie, {euros(gain, signe=True)} pour l'instant"
        else:
            suite = "à revendre" + (f", prix conseillé {euros(achat['conseille'])}" if achat["conseille"] else "")
        lignes.append(f"n° {achat['id']:<4}{texte_sur(achat['libelle'], 70)}\n"
                      f"       payé {euros(achat['prix'] + achat['frais'])}, {suite}")
    return lignes
