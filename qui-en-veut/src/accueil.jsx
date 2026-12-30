// L'accueil, puis la mise en place : combien de joueurs, leurs prénoms, le mode.
import { useState } from 'preact/hooks';
import { Bouton, COULEURS, Icone, classes } from './elements.jsx';
import { HOTE, MAX_JOUEURS, MAX_PRENOM, MIN_JOUEURS, MODES, doublon, prenoms } from './jeu.js';
import { ecrire, lire } from './memoire.js';

export const Accueil = ({ enCours, reprendre, jouer, ouvrir }) => (
  <main class="ecran accueil">
    <header class="affiche"><div class="pendue"><h1 tabIndex={-1}>Qui en veut&nbsp;?</h1></div><p>Le jeu où l'on chine, marchande et revend.</p></header>
    {enCours && <section class="reprise"><p>Une partie est en cours : {enCours}.</p><Bouton sorte="orange" onClick={reprendre}>Reprendre la partie</Bouton></section>}
    <nav><Bouton onClick={jouer}>Jouer</Bouton><Bouton sorte="clair" onClick={() => ouvrir('regles')}>Règles</Bouton><Bouton sorte="clair" onClick={() => ouvrir('guide')}>Guide de l’hôte</Bouton></nav>
    <p class="mention">De {MIN_JOUEURS} à {MAX_JOUEURS} joueurs, dès 8 ans, 15 à 20 minutes. Un seul téléphone, sans compte. Rien ne quitte ce téléphone.</p>
  </main>
);

export function MiseEnPlace({ retour, commencer }) {
  const [garde] = useState(() => { const g = lire('prenoms'); return Array.isArray(g) && g.length >= MIN_JOUEURS && g.length <= MAX_JOUEURS && g.every((n) => typeof n === 'string') ? g : null; });
  const [n, setN] = useState(garde?.length || 4); const [mode, setMode] = useState('competition'); const [saisis, setSaisis] = useState(() => Array.from({ length: MAX_JOUEURS }, (_, i) => garde?.[i] || '')); const [erreur, setErreur] = useState(null);
  const valider = (e) => {
    e.preventDefault(); const l = saisis.slice(0, n); const noms = prenoms(l); const d = doublon(noms);
    if (d >= 0) { setErreur({ place: d, texte: `Il y a deux « ${noms[d]} ». Change un des deux prénoms, par exemple avec une initiale.` }); document.getElementById(`prenom-${d}`).focus(); return; }
    ecrire('prenoms', l); commencer(noms, mode);
  };
  const saisir = (i) => (e) => { const v = e.currentTarget.value; setErreur(null); setSaisis((l) => l.map((x, k) => (k === i ? v : x))); };
  // « Suivant » sur le clavier va au prénom d'après ; au dernier, il ferme le clavier.
  const suivant = (i) => (e) => { if (e.key !== 'Enter') return; e.preventDefault(); if (i + 1 < n) document.getElementById(`prenom-${i + 1}`).focus(); else e.currentTarget.blur(); };
  return (
    <main class="ecran place">
      <header class="barre"><button type="button" class="petit" onClick={retour}>Accueil</button></header>
      <h1 tabIndex={-1}>Mise en place</h1>
      <form onSubmit={valider}>
        <fieldset><legend>Combien de joueurs ?</legend>
          <div class="nombres">{Array.from({ length: MAX_JOUEURS - MIN_JOUEURS + 1 }, (_, i) => i + MIN_JOUEURS).map((k) => <label key={k} class={classes(k === n && 'choisi')}><input type="radio" name="nombre" value={k} checked={k === n} onChange={() => { setN(k); setErreur(null); }} />{k}</label>)}</div></fieldset>
        <fieldset><legend>Vos prénoms</legend>
          <ol class="saisie">{saisis.slice(0, n).map((v, i) => (
            <li key={i}><i class="pastille" style={{ background: COULEURS[i] }} aria-hidden="true">{i === HOTE ? <Icone nom="hote" /> : i + 1}</i>
              <input id={`prenom-${i}`} aria-label={`Prénom du joueur ${i + 1}${i === HOTE ? ', l’hôte' : ''}`} value={v} placeholder={`Joueur ${i + 1}`} maxLength={MAX_PRENOM} onInput={saisir(i)} onKeyDown={suivant(i)} aria-invalid={erreur?.place === i} autocomplete="off" autocapitalize="words" autocorrect="off" spellcheck={false} enterkeyhint={i + 1 < n ? 'next' : 'done'} /></li>
          ))}</ol>
          <p class="erreur" role="alert">{erreur?.texte}</p>
          <p class="aide">Le premier de la liste est l’hôte : il lit les commandes et vérifie les ventes.</p></fieldset>
        <fieldset><legend>Quel mode ?</legend>
          <div class="modes">{Object.entries(MODES).map(([cle, m]) => <label key={cle} class={classes(cle === mode && 'choisi')}><input type="radio" name="mode" value={cle} checked={cle === mode} onChange={() => setMode(cle)} /><b>{m.nom}</b><span>{m.commandes} commandes. {cle === 'competition' ? 'Chacun pour soi.' : 'Tous dans la même boutique.'}</span></label>)}</div></fieldset>
        <Bouton type="submit">Distribuer les objets</Bouton>
      </form>
    </main>
  );
}
