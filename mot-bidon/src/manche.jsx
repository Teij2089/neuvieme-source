// Le cœur d'une manche : l'annonce, l'écriture, le vote.
import { useRef, useState } from 'preact/hooks';
import { serveur } from './base.js';
import { Attendus, Barre, Bouton, CarteMot, Chrono, DosCarte, Icone, Lien, classes, useTic } from './elements.jsx';
import { CHRONO_ECLAIR, OFFICIELLE, aEcrit, auteurs, estEclair, estFinale, estPresent, finChrono } from './jeu.js';
import { M, brouillon, cloreVote, corriger, ecrire, envoyer, revoter, situation, voter } from './partie.js';
import { MAX_LETTRES, MAX_MOTS, compterMots, enumerer, mettreEnForme, pluriel } from './textes.js';

// L'annonce de la manche : quatre secondes, dos de carte visible. Le mot se retourne juste avant que le chrono parte, partout en même temps.
export function Annonce() {
  useTic(100); const { e, carte } = situation(); const reste = e.debut + e.intro - serveur(); const eclair = estEclair(e); const finale = estFinale(e);
  return (
    <main class={classes('ecran annonce', eclair && 'eclair', finale && 'finale')}>
      <p class="numero">Manche {e.manche} <span>sur {e.total}</span></p>
      <div class={classes('retourne', reste < 900 && 'vu')}><DosCarte /><div class="face">{reste < 1000 && <CarteMot carte={carte} />}</div></div>
      {eclair ? <><h1><Icone nom="eclair" taille={44} />Manche éclair&nbsp;!</h1><p>Plus que <b>{CHRONO_ECLAIR}&nbsp;secondes</b> pour écrire.</p></>
        : finale ? <><h1>Manche finale</h1><p>Tous les points comptent <b>double</b>.</p></>
          : <><h1>{e.manche === 1 ? 'C’est parti\u00a0!' : 'Un nouveau mot…'}</h1><p>Prépare ta meilleure définition bidon.</p></>}
    </main>
  );
}

// De quoi se lancer : des débuts de phrase, comme dans un dictionnaire.
const AMORCES = ['Petit objet qui…', 'Se dit d’une personne qui…', 'Action de…', 'Animal qui…', 'Plat que l’on mange quand…', 'Bruit que fait…', 'Ancien métier qui…', 'Sensation que l’on a quand…'];

export function Ecriture() {
  const { e, t, presents, carte, manche } = situation(); const [clavier, setClavier] = useState(false); const champ = useRef();
  const fin = finChrono(e); const mienne = manche.textes[M.id]; const texte = brouillon(); const n = compterMots(texte); const trop = n - MAX_MOTS; const temps = t >= fin;
  const manquants = presents.filter((j) => !manche.textes[j.id] && j.id !== M.id);
  const compact = clavier && !mienne && typeof matchMedia === 'function' && matchMedia('(pointer: coarse)').matches;
  const partir = () => { champ.current?.blur(); envoyer(); };
  return (
    <main class={classes('ecran ecriture', compact && 'compact')}>
      <Barre e={e}><Chrono fin={fin} duree={e.duree} sorte={estEclair(e) && 'eclair'} /></Barre>
      <CarteMot carte={carte} />
      {mienne ? (
        <section class="envoyee">
          {aEcrit(mienne) ? <><h1><Icone nom="coche" taille={28} />C’est envoyé&nbsp;!</h1><blockquote>{mettreEnForme(mienne.t)}</blockquote>{!temps && <Lien icone="crayon" onClick={corriger}>Modifier ma définition</Lien>}</>
            : <><h1>Tu passes cette manche</h1><p>Le chrono est arrivé au bout sans définition valable. Tu te rattraperas à la prochaine&nbsp;!</p></>}
          <p class="attente">{temps || !manquants.length ? 'On ramasse les copies…' : `On attend ${enumerer(manquants.map((j) => j.nom))}.`}</p>
          <Attendus joueurs={presents} fini={(id) => !!manche.textes[id]} />
        </section>
      ) : (
        <form class="copie" onSubmit={(ev) => { ev.preventDefault(); partir(); }}>
          <label class="question" for="definition">Ta définition</label>
          <textarea id="definition" ref={champ} rows={3} maxLength={MAX_LETTRES} value={texte} disabled={temps} placeholder={AMORCES[(e.partie * 3 + e.manche) % AMORCES.length]} aria-describedby="compteur" enterkeyhint="send" autocapitalize="sentences"
            onInput={(ev) => ecrire(ev.currentTarget.value)} onFocus={() => setClavier(true)} onBlur={() => setTimeout(() => setClavier(false), 200)} onKeyDown={(ev) => { if (ev.key === 'Enter' && !ev.isComposing) { ev.preventDefault(); partir(); } }} />
          <p id="compteur" class={classes('compteur', trop > 0 ? 'trop' : n > 0 && 'bon')} aria-live="polite"><b>{n}&nbsp;/&nbsp;{MAX_MOTS} mots</b><span>{trop > 0 ? `Enlève ${pluriel(trop, 'mot')} pour pouvoir envoyer.` : 'Drôle, mais crédible.'}</span></p>
          {/* Appuyer sur le bouton ne ferme pas le clavier : sinon la page bouge sous le doigt, et le tap tombe à côté. */}
          <Bouton type="submit" onMouseDown={(ev) => ev.preventDefault()} disabled={n < 1 || trop > 0 || temps}>{temps ? 'Temps écoulé\u00a0!' : trop > 0 ? `${pluriel(trop, 'mot')} de trop` : 'Envoyer ma définition'}</Bouton>
          <p class="mention">{pluriel(presents.filter((j) => manche.textes[j.id]).length, 'joueur')} sur {presents.length} {presents.filter((j) => manche.textes[j.id]).length > 1 ? 'ont' : 'a'} déjà fini.</p>
        </form>
      )}
    </main>
  );
}

const DELAI = 30000; // l'hôte peut clore le vote sans attendre un étourdi, mais pas avant une demi-minute
export const lettre = (i) => String.fromCharCode(65 + i);
export const texteDe = (x, manche, carte) => mettreEnForme(x === OFFICIELLE ? carte.definition : manche.textes[x]?.t);

export function Vote() {
  const { s, e, t, jeSuisHote, carte, manche } = situation(); const [choix, setChoix] = useState(null);
  const miens = manche.votes[M.id] || {}; const joue = e.ordre.includes(M.id); const etape = !joue ? 0 : !miens.vrai ? 1 : !miens.drole ? 2 : 3;
  const votants = auteurs(e.ordre).filter((id) => s.joueurs[id] && estPresent(s, id, t)).map((id) => ({ id, ...s.joueurs[id] })).sort((a, b) => a.arrivee - b.arrivee);
  const fini = (id) => !!(manche.votes[id]?.vrai && manche.votes[id]?.drole); const manquants = votants.filter((j) => !fini(j.id)); const active = etape === 1 || etape === 2;
  const valider = () => { if (choix == null) return; voter(etape === 1 ? 'vrai' : 'drole', e.ordre[choix]); setChoix(null); scrollTo({ top: 0, behavior: 'smooth' }); };
  return (
    <main class={classes('ecran vote', active && 'actif')}>
      <Barre e={e}><Chrono fin={finChrono(e)} duree={e.duree} /></Barre>
      <CarteMot carte={carte} petite />
      <div class="consigne">
        {etape === 0 && <><h1>Tu regardes cette manche</h1><p>Pas de définition envoyée, pas de vote. Laquelle est la vraie, à ton avis&nbsp;?</p></>}
        {etape === 1 && <><h1>Laquelle est la vraie&nbsp;?</h1><p>Une seule est la définition officielle.</p></>}
        {etape === 2 && <><h1>Et la plus drôle&nbsp;?</h1><p>Elle peut faire gagner un point à son auteur.</p></>}
        {etape === 3 && <><h1><Icone nom="coche" taille={28} />A voté&nbsp;!</h1><p>{manquants.length ? `On attend ${enumerer(manquants.map((j) => j.nom))}.` : 'On dépouille…'}</p><Attendus joueurs={votants} fini={fini} /></>}
      </div>
      <ol class="definitions" role={active ? 'radiogroup' : undefined} aria-label={active ? (etape === 1 ? 'Laquelle est la vraie ?' : 'Laquelle est la plus drôle ?') : undefined}>{e.ordre.map((x, i) => {
        const mienne = x === M.id; const corps = <><span class="lettre">{lettre(i)}</span><span class="texte">{texteDe(x, manche, carte)}
          {mienne && <small>C’est la tienne</small>}{etape > 1 && miens.vrai === x && <small class="vrai"><Icone nom="cible" taille={16} />Ta réponse</small>}{etape > 2 && miens.drole === x && <small class="drole"><Icone nom="rire" taille={16} />La plus drôle</small>}</span></>;
        return <li key={i}>{active && !mienne ? <button type="button" class={classes('definition', choix === i && 'choisie')} role="radio" aria-checked={choix === i} onClick={() => setChoix(i)}>{corps}</button> : <div class={classes('definition', mienne && 'mienne')}>{corps}</div>}</li>;
      })}</ol>
      <footer class="pied">
        {active && <div class="duo">{etape === 2 && <button type="button" class="rond" aria-label="Revenir à la première question" onClick={() => { revoter(); setChoix(null); }}><Icone nom="retour" /></button>}
          <Bouton disabled={choix == null} icone={choix == null ? null : etape === 1 ? 'cible' : 'rire'} onClick={valider}>{choix == null ? 'Touche une définition' : etape === 1 ? `La ${lettre(choix)} est la vraie` : `La ${lettre(choix)} est la plus drôle`}</Bouton></div>}
        {etape === 3 && <Lien icone="crayon" onClick={revoter}>Changer mes votes</Lien>}
        {jeSuisHote && !active && manquants.length > 0 && t - e.debut > DELAI && <Lien icone="fleche" onClick={cloreVote}>Ne pas attendre {manquants.length > 1 ? 'les autres' : manquants[0].nom}</Lien>}
      </footer>
    </main>
  );
}
