// L'accueil : combien de joueurs, leurs prénoms, et c'est parti.
import { useState } from 'preact/hooks';
import { Bouton, COULEURS, Route, classes } from './elements.jsx';
import { MANCHES, MAX_JOUEURS, MAX_PRENOM, MIN_JOUEURS, doublon, prenoms } from './jeu.js';
import { ecrire, lire } from './memoire.js';

export function Accueil({ enCours, reprendre, commencer, regles }) {
  const [garde] = useState(() => { const g = lire('prenoms'); return Array.isArray(g) && g.length >= MIN_JOUEURS && g.length <= MAX_JOUEURS && g.every((n) => typeof n === 'string') ? g : null; });
  const [n, setN] = useState(garde?.length || 4); const [saisis, setSaisis] = useState(() => Array.from({ length: MAX_JOUEURS }, (_, i) => garde?.[i] || '')); const [erreur, setErreur] = useState(null);
  const valider = (e) => {
    e.preventDefault(); const l = saisis.slice(0, n); const noms = prenoms(l); const d = doublon(noms);
    if (d >= 0) { setErreur({ place: d, texte: `Il y a deux « ${noms[d]} ». Change un des deux prénoms, par exemple avec une initiale.` }); document.getElementById(`prenom-${d}`).focus(); return; }
    ecrire('prenoms', l); commencer(noms);
  };
  const saisir = (i) => (e) => { const v = e.currentTarget.value; setErreur(null); setSaisis((l) => l.map((x, k) => (k === i ? v : x))); };
  // « Suivant » sur le clavier va au prénom d'après ; au dernier, il ferme le clavier.
  const suivant = (i) => (e) => { if (e.key !== 'Enter') return; e.preventDefault(); if (i + 1 < n) document.getElementById(`prenom-${i + 1}`).focus(); else e.currentTarget.blur(); };
  return (
    <main class="ecran accueil">
      <header class="affiche"><h1 tabIndex={-1}>C’est pour&nbsp;ça&nbsp;!</h1><Route /><p>Le jeu des explications les plus tordues</p></header>
      {enCours && <section class="reprise"><p>Une partie est en cours : {enCours}.</p><Bouton sorte="jaune" onClick={reprendre}>Reprendre la partie</Bouton></section>}
      <form onSubmit={valider}>
        <fieldset><legend>Combien de joueurs ?</legend>
          <div class="nombres">{Array.from({ length: MAX_JOUEURS - MIN_JOUEURS + 1 }, (_, i) => i + MIN_JOUEURS).map((k) => <label key={k} class={classes(k === n && 'choisi')}><input type="radio" name="nombre" value={k} checked={k === n} onChange={() => { setN(k); setErreur(null); }} />{k}</label>)}</div></fieldset>
        <fieldset><legend>Vos prénoms, dans l’ordre autour de la table</legend>
          <ol class="saisie">{saisis.slice(0, n).map((v, i) => (
            <li key={i}><i class="pastille" style={{ background: COULEURS[i] }} aria-hidden="true">{i + 1}</i>
              <input id={`prenom-${i}`} aria-label={`Prénom du joueur ${i + 1}`} value={v} placeholder={`Joueur ${i + 1}`} maxLength={MAX_PRENOM} onInput={saisir(i)} onKeyDown={suivant(i)} aria-invalid={erreur?.place === i} autocomplete="off" autocapitalize="words" autocorrect="off" spellcheck={false} enterkeyhint={i + 1 < n ? 'next' : 'done'} /></li>
          ))}</ol>
          <p class="erreur" role="alert">{erreur?.texte}</p></fieldset>
        <Bouton type="submit">Commencer la partie</Bouton>
      </form>
      <Bouton sorte="clair" onClick={regles}>Lire les règles</Bouton>
      <p class="mention">{MANCHES} manches, 15 à 30 minutes, dès 8 ans. Un seul téléphone, sans compte. Rien ne quitte ce téléphone.</p>
    </main>
  );
}
