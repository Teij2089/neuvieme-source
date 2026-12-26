"""Le bilan hebdomadaire : ce qui a été repéré, acheté, revendu, et ce qu'on en apprend."""

from __future__ import annotations

import statistics
from pathlib import Path

from .achats import gain_reel
from .base import Base
from .outils import bornes_semaine, date_heure, ecrire_fichier, euros, jour, pluriel, texte_sur
from .prix import VENTES_MIN_CORRECTION, Prix, nom_probable


def _tableau(entetes: list[str], lignes: list[list[str]]) -> str:
    rangs = [entetes, ["---"] * len(entetes), *lignes]
    return "\n".join("| " + " | ".join(str(c) for c in rang) + " |" for rang in rangs)


def rediger(base: Base, configuration, semaine: str, maintenant: float) -> str:
    debut, fin = bornes_semaine(semaine)
    # Une annonce signalée deux fois (prix baissé) ne compte qu'une fois, dans son dernier état.
    alertes = base.lignes("""
        SELECT * FROM alertes WHERE id IN (SELECT MAX(id) FROM alertes WHERE cree_le >= ? AND cree_le < ?
                                           GROUP BY COALESCE(annonce_id, -id))
        ORDER BY gain DESC""", debut, fin)
    par_genre = {g: [a for a in alertes if a["genre"] == g]
                 for g in ("affaire", "avertissement", "lot", "vendeur", "arret")}
    achats = base.lignes("SELECT * FROM achats WHERE achete_le >= ? AND achete_le < ? ORDER BY achete_le", debut, fin)
    ventes = base.lignes("""SELECT v.*, a.libelle, a.prix AS prix_achat, a.frais AS frais_achat, a.conseille, a.termine
                            FROM ventes v JOIN achats a ON a.id = v.achat_id
                            WHERE v.vendu_le >= ? AND v.vendu_le < ? ORDER BY v.vendu_le""", debut, fin)
    signalees = par_genre["affaire"] + par_genre["lot"]
    morceaux = [
        f"# Bilan de la semaine {int(semaine[-2:])}, du {jour(debut)} au {jour(fin - 1)}",
        f"Rédigé le {date_heure(maintenant)}." + (" La semaine n'est pas finie." if maintenant < fin else ""),
        "## En bref",
        "\n".join([
            f"- {pluriel(len(par_genre['affaire']), 'bonne affaire repérée', 'bonnes affaires repérées')}, "
            f"{pluriel(len(par_genre['lot']), 'lot intéressant', 'lots intéressants')}, "
            f"{pluriel(len(par_genre['avertissement']), 'avertissement')}, "
            f"{pluriel(len(par_genre['vendeur']), 'vendeur qui brade', 'vendeurs qui bradent')}",
            f"- Gain net estimé de l'ensemble : {euros(sum(a['gain'] or 0 for a in signalees), signe=True)}",
            f"- {pluriel(len(achats), 'achat noté', 'achats notés')} "
            f"({euros(sum(a['prix'] + a['frais'] for a in achats))} dépensés), "
            f"{pluriel(len(ventes), 'vente notée', 'ventes notées')} ({euros(sum(v['prix'] for v in ventes))} encaissés)",
        ]),
        "## Affaires repérées",
        _affaires(base, signalees),
    ]
    if par_genre["avertissement"]:
        morceaux += ["## Avertissements", "\n".join(
            f"- {jour(a['cree_le'])} · {euros(a['prix'])} · [{texte_sur(a['titre'], 70)}]({a['lien']})"
            for a in par_genre["avertissement"])]
    morceaux += ["## Vos achats et vos ventes", _operations(base, achats, ventes)]
    morceaux += ["## Ce que vos ventes apprennent à l'outil", _apprentissage(base, configuration, maintenant)]
    morceaux += ["## Activité de l'outil", _activite(base, debut, fin, par_genre["arret"])]
    return "\n\n".join(morceaux) + "\n"


def _affaires(base: Base, alertes) -> str:
    if not alertes:
        return "Aucune cette semaine."
    achetees = {l[0] for l in base.lignes("SELECT annonce_id FROM achats WHERE annonce_id IS NOT NULL")}
    lignes = []
    for a in alertes:
        quoi = "lot" if a["genre"] == "lot" else (a["numeros"] or "")
        lignes.append([jour(a["cree_le"])[:5], quoi, f"[{texte_sur(a['titre'], 45)}]({a['lien']})", euros(a["prix"]),
                       euros(a["reference"]), euros(a["gain"], signe=True), a["score"],
                       "oui" if a["annonce_id"] in achetees else ""])
    return _tableau(["Date", "Set", "Annonce", "Prix", "Revente conseillée", "Gain net estimé", "Score", "Achetée"], lignes)


def _operations(base: Base, achats, ventes) -> str:
    if not achats and not ventes:
        return ("Rien de noté cette semaine. Pour noter un achat : `python3 chasse.py achat`. "
                "Pour noter une vente : `python3 chasse.py vente`.")
    morceaux = []
    if achats:
        morceaux.append(_tableau(["Achat n°", "Quoi", "Prix", "Frais", "Revente conseillée"], [
            [a["id"], texte_sur(a["libelle"], 45), euros(a["prix"]), euros(a["frais"]),
             euros(a["conseille"]) if a["conseille"] else "inconnue"] for a in achats]))
    if ventes:
        morceaux.append(_tableau(["Achat n°", "Vendu", "Prix de vente", "Prix conseillé", "Écart"], [
            [v["achat_id"], texte_sur(f"set {v['numero']}" if v["numero"] else v["libelle"], 45), euros(v["prix"]),
             *_comparaison(v)] for v in ventes]))
        finis = [a for a in base.lignes("SELECT * FROM achats WHERE termine = 1")
                 if a["id"] in {v["achat_id"] for v in ventes}]
        if finis:
            total = sum(gain_reel(base, a) for a in finis)
            morceaux.append(f"**Gain net réel sur les achats entièrement revendus cette semaine : "
                            f"{euros(total, signe=True)}** ({pluriel(len(finis), 'achat')}).")
    en_cours = base.lignes("SELECT * FROM achats WHERE termine = 0")
    if en_cours:
        morceaux.append(f"Encore à revendre : {pluriel(len(en_cours), 'achat')}, "
                        f"{euros(sum(a['prix'] + a['frais'] for a in en_cours))} engagés.")
    return "\n\n".join(morceaux)


def _comparaison(vente) -> list[str]:
    # Pour un lot, le prix conseillé est celui de tout le lot : on ne compare pas.
    if not vente["conseille"] or not vente["termine"] or not vente["mediane"]:
        return ["", ""]
    return [euros(vente["conseille"]), f"{(vente['prix'] / vente['conseille'] - 1) * 100:+.0f} %"]


def _apprentissage(base: Base, configuration, maintenant: float) -> str:
    prix = Prix(base, configuration.reperage, maintenant)
    ventes = base.lignes("SELECT * FROM ventes WHERE mediane > 0")
    if not base.valeur("SELECT 1 FROM ventes"):
        return ("Aucune vente notée pour l'instant. Dès la première, le prix de référence du set vendu se rapproche "
                f"du prix réellement obtenu ; après {VENTES_MIN_CORRECTION} ventes, tous les prix conseillés en profitent.")
    lignes = []
    if ventes:
        rapport = statistics.median(v["prix"] / v["mediane"] for v in ventes)
        lignes.append(f"Vos ventes se font à {rapport * 100:.0f} % du prix médian des annonces "
                      f"({pluriel(len(ventes), 'vente')}).")
    correction = prix.correction()
    if abs(correction - 1) >= 0.005:
        lignes.append(f"Correction appliquée aux sets que vous n'avez jamais vendus : {(correction - 1) * 100:+.0f} %.")
    elif len(ventes) < VENTES_MIN_CORRECTION:
        lignes.append(f"Correction générale des prix : à partir de {VENTES_MIN_CORRECTION} ventes.")
    tableau = []
    for ligne in base.lignes("SELECT DISTINCT numero, famille FROM ventes WHERE numero IS NOT NULL ORDER BY numero"):
        reference = prix.reference(ligne["numero"], ligne["famille"] or "occasion")
        if reference:
            tableau.append([ligne["numero"], texte_sur(nom_probable(base, ligne["numero"]), 40),
                            euros(reference.mediane), euros(reference.prix), reference.nb_ventes])
    texte = "\n".join(f"- {l}" for l in lignes)
    if tableau:
        texte += "\n\n" + _tableau(["Set", "Nom", "Médiane des annonces", "Prix de référence ajusté", "Ventes réelles"], tableau)
    return texte.strip()


def _activite(base: Base, debut: int, fin: int, arrets) -> str:
    pages = base.valeur("SELECT COUNT(*) FROM consultations WHERE faite_le >= ? AND faite_le < ?", debut, fin)
    nouvelles = base.valeur("SELECT COUNT(*) FROM annonces WHERE premiere_vue >= ? AND premiere_vue < ?", debut, fin)
    parties = base.valeur("SELECT COUNT(*) FROM annonces WHERE disparue_le >= ? AND disparue_le < ?", debut, fin)
    lignes = [f"- {pluriel(pages, 'page consultée', 'pages consultées')}, "
              f"{pluriel(nouvelles, 'nouvelle annonce enregistrée', 'nouvelles annonces enregistrées')}, "
              f"{pluriel(parties, 'annonce partie', 'annonces parties')}"]
    lignes += [f"- Arrêt le {date_heure(a['cree_le'])} : {a['titre']}" for a in arrets]
    return "\n".join(lignes)


def chemin_bilan(dossier: Path, semaine: str) -> Path:
    return dossier / "bilans" / f"bilan-{semaine}.md"


def enregistrer(base: Base, configuration, semaine: str, maintenant: float) -> Path:
    chemin = chemin_bilan(configuration.dossier, semaine)
    ecrire_fichier(chemin, rediger(base, configuration, semaine, maintenant))
    return chemin
