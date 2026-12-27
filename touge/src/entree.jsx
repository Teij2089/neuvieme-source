// Avant la course : l'accueil, le code, le pseudo, le garage, le solo, le salon d'attente.
import { useEffect, useMemo, useRef, useState } from 'preact/hooks';
import { COLS } from '../donnees/cols.js';
import { FANTOMES, GOMMES, JOUEURS_MAX, JOUEURS_MIN, REGLAGES } from '../donnees/reglages.js';
import { MYSTERE, PAYS, VOITURES } from '../donnees/voitures.js';
import { AUTOCOLLANTS } from '../donnees/autocollants.js';
import { LACETS, affiche } from './affiche.js';
import { emulateur, serveur } from './base.js';
import { COULEURS_JOUEURS } from './couleurs.js';
import { enSVG } from './trace.js';
import { NOTES, Auto, Bouton, CodeQR, Entete, Horizon, Icone, Jeton, Kanji, Lien, Logo, Monture, Nom, Notes, Plaque, Pneu, classes, nomAuto } from './elements.jsx';
import { PLAQUE_MAX, nettoyerPlaque, actifs, colDe, estPresent, longueur, preparer, voitureDe } from './jeu.js';
import { M, aller, changerVoiture, chercher, creer, dernierePlace, dialogue, dire, garderProfil, lancer, lancerSolo, lienSalle, maj, profil, regler, rejoindre, reprendrePlace, reprendreSolo, retour, retourGarage, situation, soloEnCours, sortir } from './partie.js';
import { colsGagnes, mystereOuvert, choixSolo, garderCol, garderMode, ouvert, records, victoires } from './progression.js';
import { MAX_PSEUDO, enumerer, nettoyerPseudo, pluriel } from './textes.js';

export function Accueil() {
  const place = dernierePlace(); const course = soloEnCours(); const p = profil(); const { l, h, svg } = useMemo(() => affiche(p.voiture, p.couleur), [p.voiture, p.couleur]);
  return (
    <main class="ecran accueil">
      <header class="affiche"><Horizon col={LACETS} /><svg class="colline" viewBox={`0 0 ${l} ${h}`} preserveAspectRatio="xMaxYMin slice" aria-hidden="true" dangerouslySetInnerHTML={{ __html: svg }} /><div class="titre"><Logo taille={84} /><h1>Touge</h1></div></header>
      <p class="accroche">La course de col au tour par tour, chacun sur son téléphone.</p>
      <ol class="etapes">
        <li><span class="vignette"><Auto voiture={p.voiture} couleur={p.couleur} metre={15} /></span><p>Choisis ta <b>voiture</b>, tes pneus et ton réglage.</p></li>
        <li><span class="vignette tampons">{['prudent', 'normal', 'attaque'].map((a, i) => <i key={a} class={`cible ${a}`}>{'›'.repeat(i + 1)}</i>)}</span><p>À chaque tour, choisis ton <b>allure</b> en secret&nbsp;: plus vite, plus risqué.</p></li>
        <li><span class="vignette"><Icone nom="damier" taille={30} /></span><p>Monte, puis redescends&nbsp;: le premier <b>en&nbsp;bas</b> gagne.</p></li>
      </ol>
      <div class="choix">
        {place && <Bouton sorte="clair" icone="rejouer" disabled={M.occupe} onClick={() => chercher(place.code)}>Revenir dans la partie {place.code}</Bouton>}
        {!place && course && <Bouton sorte="clair" icone="rejouer" onClick={reprendreSolo}>Reprendre la course en solo</Bouton>}
        <Bouton onClick={() => aller('pseudo', 'creer')}>Créer une partie</Bouton>
        <div class="deux"><Bouton sorte="noir" onClick={() => aller('code', 'rejoindre')}>Rejoindre</Bouton><Bouton sorte="clair" onClick={() => aller('solo', 'solo')}>Solo</Bouton></div>
        <div class="liens"><Lien icone="livre" onClick={() => dialogue('regles')}>Toutes les règles</Lien><Lien icone="reglages" onClick={() => dialogue('envies')}>Réglages</Lien></div>
      </div>
    </main>
  );
}

// On peut taper le code, ou coller toute l'invitation reçue.
export function Code() {
  const [code, setCode] = useState(''); const champ = useRef(); useEffect(() => { champ.current?.focus(); }, []);
  const saisir = (ev) => { const v = ev.currentTarget.value.toUpperCase(); const lien = v.match(/#([A-Z]{4})\b/); setCode(lien ? lien[1] : v.replace(/[^A-Z]/g, '').slice(0, 4)); };
  return (
    <main class="ecran simple">
      <Entete retour={retour}>Rejoindre</Entete>
      <form onSubmit={(ev) => { ev.preventDefault(); if (code.length === 4) chercher(code); }}>
        <label class="question" for="code">Le code de la partie</label>
        <div class="saisie-code"><input id="code" ref={champ} value={code} onInput={saisir} autocomplete="off" autocapitalize="characters" autocorrect="off" spellcheck={false} enterkeyhint="go" />
          <div class="plaque" aria-hidden="true"><i><Kanji taille={24} /></i>{[0, 1, 2, 3].map((i) => <b key={i} class={classes(!code[i] && 'vide', i === Math.min(3, code.length) && 'curseur')}>{code[i] || '–'}</b>)}<i /></div></div>
        <p class="aide">Quatre lettres, sur l’écran de celui qui a créé la partie.</p>
        <Bouton type="submit" disabled={code.length !== 4 || M.occupe}>{M.occupe ? 'On cherche…' : 'Rejoindre'}</Bouton>
      </form>
    </main>
  );
}

// Un interrupteur : son titre, ce qu'il change, oui ou non.
export const Bascule = ({ oui, change, titre, icone, children, ...p }) => <button type="button" class="bascule" role="switch" aria-checked={!!oui} aria-label={titre} onClick={change} {...p}>{icone && <Icone nom={icone} />}<span><b>{titre}</b><small>{children}</small></span><i class="levier">{oui ? 'Oui' : 'Non'}</i></button>;
const Police = ({ oui, change, ...p }) => <Bascule icone="gyro" titre="Mode police" oui={oui} change={change} {...p}>Un pilote pourchasse tous les autres</Bascule>;

export function Pseudo() {
  const [nom, setNom] = useState(profil().nom); const pret = !!nettoyerPseudo(nom); const la = M.code && M.salle ? actifs(M.salle) : []; const champ = useRef(); useEffect(() => { if (!nom) champ.current?.focus(); }, []);
  return (
    <main class="ecran simple">
      <Entete retour={retour}>{M.code ? `Partie ${M.code}` : 'Nouvelle partie'}</Entete>
      {la.length > 0 && <div class="deja"><span class="grappe">{la.map((j) => <Jeton key={j.id} j={j} />)}</span><p>{enumerer(la.map((j) => j.nom))} {la.length > 1 ? 'sont' : 'est'} déjà là.{M.salle.etat.pilotes && M.salle.etat.phase !== 'podium' && ' Une course est en cours\u00a0: tu prendras le départ de la prochaine.'}</p></div>}
      <form onSubmit={(ev) => { ev.preventDefault(); if (!pret) return; garderProfil({ nom: nettoyerPseudo(nom) }); aller('garage'); }}>
        <label class="question" for="pseudo">Ton pseudo</label>
        <input id="pseudo" class="champ" ref={champ} value={nom} maxLength={MAX_PSEUDO} placeholder="Léa, Papi…" onInput={(ev) => setNom(ev.currentTarget.value)} autocomplete="nickname" autocapitalize="words" autocorrect="off" spellcheck={false} enterkeyhint="next" />
        {M.but === 'creer' && <Police oui={M.police} change={() => { M.police = !M.police; maj(); }} />}
        <Bouton type="submit" disabled={!pret}>Choisir ma voiture</Bouton>
      </form>
    </main>
  );
}

// La voiture en grand, son nom et ses trois notes.
function Vitrine({ voiture, couleur, notes = true }) {
  const v = voitureDe(voiture);
  return (
    <section class="vitrine" aria-live="polite">
      <div class="scene"><Horizon col={COLS[0]} /><i class="sol" /><Auto key={v.id} voiture={voiture} couleur={couleur} metre={46} /><h2><small>{v.marque}</small> {v.modele}</h2></div>
      {notes && <Notes voiture={voiture} />}
    </section>
  );
}
// Le garage : une carte à collectionner par voiture. Son numéro, son dessin, son caractère, et ses points en trois barres.
const COURT = { acceleration: 'Accél.', tenue: 'Tenue', freinage: 'Frein' };
function CarteAuto({ v, n, couleur, choisie, choisir }) {
  return <li><button type="button" class="carte-auto" aria-pressed={choisie} aria-label={nomAuto(v.id)} onClick={choisir}>
    <span class="tableau-auto"><i class="numero">{n}</i>{choisie && <i class="ok"><Icone nom="coche" taille={16} /></i>}<Auto voiture={v.id} couleur={couleur} metre={29} /></span>
    <span class="titre-auto"><small>{v.marque}</small><b>{v.modele}</b></span><span class="esprit">{v.esprit}</span>
    <span class="barres">{NOTES.map(([cle]) => <span key={cle}><small>{COURT[cle]}</small><i class="barre-auto"><i style={{ width: `${20 * v[cle]}%` }} /></i></span>)}</span></button></li>;
}
export function Garage() {
  const p = profil(); const [id, setId] = useState(p.voiture); const [pays, setPays] = useState(null); const liste = useRef(); const ouverte = mystereOuvert(); const faits = colsGagnes().length;
  useEffect(() => { liste.current?.querySelector('[aria-pressed=true]')?.scrollIntoView({ block: 'center' }); }, []); const la = Object.entries(PAYS).filter(([cle]) => VOITURES.some((v) => v.pays === cle)); const v = voitureDe(id);
  return (
    <main class="ecran garage">
      <Entete retour={retour}>Ta voiture</Entete>
      <nav class="onglets" aria-label="Pays">{[[null, 'Toutes'], ...la].map(([cle, nom]) => <button type="button" key={nom} aria-pressed={pays === cle} onClick={() => { setPays(cle); scrollTo?.(0, 0); }}>{nom}</button>)}</nav>
      <section class="catalogue" ref={liste}>{la.filter(([cle]) => !pays || pays === cle).map(([cle, nom]) => { const l = VOITURES.filter((x) => x.pays === cle); return <div key={cle}><h3>{nom} <small>{pluriel(l.length, 'voiture')}</small></h3><ul>{l.map((x) => <CarteAuto key={x.id} v={x} n={VOITURES.indexOf(x) + 1} couleur={p.couleur} choisie={x.id === id} choisir={() => setId(x.id)} />)}</ul></div>; })}
        {!pays && <div class="mystere"><h3>Mystère</h3><ul>{ouverte ? <CarteAuto v={MYSTERE} n="?" couleur={p.couleur} choisie={id === MYSTERE.id} choisir={() => setId(MYSTERE.id)} /> : <li><div class="carte-auto fermee"><span class="tableau-auto"><i class="numero">?</i><Auto voiture={MYSTERE.id} metre={29} /><Icone nom="cadenas" taille={30} /></span><span class="titre-auto"><small>???</small><b>Voiture mystère</b></span><span class="esprit">Gagne au moins une fois sur chaque col pour la découvrir.</span><span class="barres"><span><small>Cols</small><i class="barre-auto"><i style={{ width: `${(100 * faits) / COLS.length}%` }} /></i><small>{faits}/{COLS.length}</small></span></span></div></li>}</ul></div>}</section>
      <footer class="pied"><p class="choix-auto">{v.marque} <b>{v.modele}</b></p><Bouton onClick={() => { garderProfil({ voiture: id }); aller('deco'); }}>Prendre celle-ci</Bouton></footer>
    </main>
  );
}

// La décoration : la couleur, un autocollant, une plaque. Une couleur déjà prise dans la partie ne l'est qu'une fois.
export function Deco() {
  const p = profil(); const prises = M.salle && !M.solo ? actifs(M.salle).filter((j) => j.id !== M.id).map((j) => j.couleur) : []; const couleur = prises.includes(p.couleur) ? COULEURS_JOUEURS.findIndex((_, i) => !prises.includes(i)) : p.couleur; const prendre = (x) => { garderProfil(x); maj(); };
  return (
    <main class="ecran garage deco">
      <Entete retour={retour}>Ta décoration</Entete>
      <Vitrine voiture={preparer(p)} couleur={couleur} notes={false} />
      <section><h2>Couleur</h2><div class="nuancier" role="radiogroup" aria-label="Couleur">{COULEURS_JOUEURS.map((c, i) => <button type="button" key={i} role="radio" aria-checked={i === couleur} aria-label={c.nom + (prises.includes(i) ? ', déjà prise' : '')} disabled={prises.includes(i)} style={{ background: c.fond, color: c.encre }} onClick={() => prendre({ couleur: i })}>{i === couleur ? <Icone nom="coche" taille={20} /> : prises.includes(i) && <Icone nom="croix" taille={18} />}</button>)}</div></section>
      <section><h2>Autocollant</h2><div class="autocollants" role="radiogroup" aria-label="Autocollant">{[{ id: null, nom: 'Aucun' }, ...AUTOCOLLANTS].map((a) => <button type="button" key={a.nom} role="radio" aria-checked={p.autocollant === a.id} aria-label={a.nom} onClick={() => prendre({ autocollant: a.id })}>{a.traces ? <svg viewBox="-1 -1 26 26" width="30" height="30" aria-hidden="true" dangerouslySetInnerHTML={{ __html: enSVG(a.traces) }} /> : <Icone nom="croix" taille={20} />}</button>)}</div></section>
      <section class="ma-plaque"><label for="plaque"><span class="question">Ta plaque</span><small>{PLAQUE_MAX} lettres ou chiffres, si tu veux</small></label><input id="plaque" value={p.plaque} placeholder="TOFU86" maxLength={PLAQUE_MAX + 4} onInput={(ev) => { const x = nettoyerPlaque(ev.currentTarget.value); ev.currentTarget.value = x; prendre({ plaque: x }); }} autocomplete="off" autocapitalize="characters" autocorrect="off" spellcheck={false} enterkeyhint="done" /></section>
      <footer class="pied"><Bouton onClick={() => { garderProfil({ couleur }); aller('depart'); }}>Continuer</Bouton></footer>
    </main>
  );
}

// Avant le départ : deux questions, deux réponses chacune. Le point que donne le réglage s'allume aussitôt en rouge sur les notes de la voiture.
const PREPARATIFS = [['gomme', 'Tes pneus', GOMMES], ['reglage', 'Ton réglage', REGLAGES]];
export function Depart() {
  const p = profil(); const prendre = (cle, x) => { garderProfil({ [cle]: x }); maj(); };
  const [libelle, action] = { creer: ['Créer la partie', creer], rejoindre: ['Entrer dans la partie', () => rejoindre()], changer: ['C’est prêt', changerVoiture] }[M.but] || ['Au départ\u00a0!', lancerSolo];
  return (
    <main class="ecran garage depart">
      <Entete retour={retour}>Avant le départ</Entete>
      <Vitrine voiture={preparer(p)} couleur={p.couleur} />
      <div class="preparatifs">{PREPARATIFS.map(([cle, titre, liste]) => <section key={cle} role="radiogroup" aria-label={titre}><h2>{titre}</h2><div class="deux">{Object.entries(liste).map(([k, x]) => (
        <button type="button" key={k} role="radio" aria-checked={p[cle] === k} onClick={() => prendre(cle, k)}><b>{!x.icone && <Pneu gomme={k} />}{x.nom}</b><small>{x.icone && <Icone nom={x.icone} taille={17} />}{x.texte}</small></button>))}</div></section>)}</div>
      <footer class="pied"><Bouton disabled={M.occupe} onClick={action}>{M.occupe ? 'Un instant…' : libelle}</Bouton></footer>
    </main>
  );
}

// Un col en vignette : son horizon, et la lune s'il se court en partie de nuit, ou un cadenas.
const Vue = ({ col, ferme }) => <span class={classes('vue', ferme && 'ferme')}><Horizon col={col} />{(ferme || col.nuit) && <Icone nom={ferme ? 'cadenas' : 'lune'} taille={ferme ? 24 : 15} />}</span>;
// La liste des cols. `choisir` absent : rien à choisir, on regarde.
export function ListeCols({ valeur, choisir }) {
  const n = victoires(); const r = records();
  return <ul class="cols">{COLS.map((c) => { const libre = ouvert(c, n); const manque = c.victoires - n; return (
    <li key={c.id}><button type="button" aria-pressed={c.id === valeur} disabled={!libre} onClick={() => choisir(c.id)}>
      <Vue col={c} ferme={!libre} />
      <span><b>{c.nom}</b><small>{libre ? `${c.lieu} · ${longueur(colDe(c.id))}\u00a0tronçons` : `Gagne encore ${pluriel(manque, 'course')} pour l’ouvrir`}</small></span>
      {libre && r[c.id] && <em><small>Record</small>{pluriel(r[c.id].tours, 'tour')}</em>}</button></li>
  ); })}</ul>;
}

export function Solo() {
  const { mode, col } = choixSolo(); const change = (f) => (x) => { f(x); maj(); };
  return (
    <main class="ecran solo">
      <Entete retour={retour}>Solo</Entete>
      <div class="segments" role="group" aria-label="Type de course">{[['course', 'Course'], ['chrono', 'Contre-la-montre']].map(([cle, nom]) => <button type="button" key={cle} aria-pressed={mode === cle} onClick={() => change(garderMode)(cle)}>{nom}</button>)}</div>
      <p class="aide">{mode === 'course' ? `Contre ${FANTOMES} pilotes fantômes. Gagne des courses pour ouvrir de nouveaux cols.` : 'Seul sur la route\u00a0: monte et redescends en moins de tours que ton record.'}</p>
      {mode === 'course' && <Police oui={M.police} change={() => { M.police = !M.police; maj(); }} />}
      <ListeCols valeur={col} choisir={change(garderCol)} />
      <footer class="pied"><Bouton onClick={() => aller('garage', 'solo')}>Choisir ma voiture</Bouton></footer>
    </main>
  );
}

// Arrivé par un code ou un QR code dans une partie où l'on ne peut pas entrer tout de suite.
export function Porte({ entrer }) {
  if (M.autrePlace) return (
    <main class="ecran simple"><Entete retour={() => sortir()}>Partie {M.code}</Entete>
      <div class="deja"><Jeton j={M.autrePlace} taille="grand" /><p>Ce téléphone joue déjà dans cette partie, dans un autre onglet&nbsp;: <b>{M.autrePlace.nom}</b>.</p></div>
      <Bouton disabled={M.occupe} onClick={reprendrePlace}>Continuer avec {M.autrePlace.nom}</Bouton>
      <Bouton sorte="clair" onClick={() => { M.autrePlace = null; maj(); }}>Entrer comme un autre joueur</Bouton></main>
  );
  const la = actifs(M.salle);
  if (la.length >= JOUEURS_MAX && la.every((j) => estPresent(M.salle, j.id, serveur()))) return (
    <main class="ecran arret"><Icone nom="porte" taille={64} /><h1>La partie est pleine</h1><p>{JOUEURS_MAX} pilotes sont déjà dans la partie {M.code}&nbsp;: c’est le maximum. Attends qu’une place se libère, ou crée ta propre partie.</p><Bouton onClick={() => sortir()}>Retour à l’accueil</Bouton></main>
  );
  return entrer;
}

export async function inviter() {
  const url = lienSalle(); const text = `Viens courir à Touge\u00a0! Code de la partie\u00a0: ${M.code}`;
  if (navigator.share) { try { await navigator.share({ title: 'Touge', text, url }); return; } catch (e) { if (e.name === 'AbortError') return; } }
  try { await navigator.clipboard.writeText(`${text}\n${url}`); dire('Invitation copiée\u00a0: colle-la dans un message.'); } catch { dire(`Donne le code ${M.code} à tes amis.`); }
}
const adresse = () => (emulateur() ? lienSalle().split('#')[0] : location.host + location.pathname.replace(/\/$/, '')).replace(/^https?:\/\//, '');
export const Invitation = () => <div class="invitation"><Plaque code={M.code} /><CodeQR texte={lienSalle()} /><p>Scanne ce QR code avec l’appareil photo de ton téléphone, ou va sur <b class="adresse">{adresse()}</b> et tape le code.</p><Bouton sorte="noir" icone="partager" onClick={inviter}>Envoyer l’invitation</Bouton></div>;

export function Salon() {
  const { s, t, hote, jeSuisHote, joueurs, presents, col } = situation(); const manque = JOUEURS_MIN - presents.length; const patron = s.joueurs[hote];
  return (
    <main class="ecran salon">
      <header class="entete"><button type="button" class="rond" aria-label="Quitter la partie" onClick={() => dialogue('quitter')}><Icone nom="retour" /></button><h1>Au paddock</h1><button type="button" class="rond" aria-label="Les règles" onClick={() => dialogue('regles')}><Icone nom="livre" /></button></header>
      <section class="convier"><div><Plaque code={M.code} /><Bouton sorte="noir petit" icone="partager" onClick={inviter}>Inviter</Bouton></div>
        <button type="button" class="vers-qr" aria-label="Agrandir le QR code" onClick={() => dialogue('inviter')}><CodeQR texte={lienSalle()} /></button></section>
      <section><h2>Pilotes <small>{joueurs.length} sur {JOUEURS_MAX}</small></h2>
        <ul class="pilotes">{joueurs.map((j) => { const la = estPresent(s, j.id, t); return (
          <li key={j.id} class={la ? '' : 'absent'}><span class="place"><Auto voiture={j.voiture} couleur={j.couleur} metre={15} /></span>
            <span class="qui"><span class="nom">{j.nom}{j.id === hote && <Icone nom="couronne" taille={18} />}</span>{la ? <Monture voiture={j.voiture} /> : <small>Déconnecté</small>}</span>
            {j.id === M.id ? <button type="button" class="mini-bouton" onClick={retourGarage}>Changer</button> : jeSuisHote && <button type="button" class="rond mini" aria-label={`Retirer ${j.nom}`} onClick={() => dialogue('retirer:' + j.id)}><Icone nom="croix" taille={16} /></button>}</li>
        ); })}{manque > 0 && <li class="libre"><span class="place" /><span class="qui"><Nom>Place libre</Nom><small>Envoie le code à un ami</small></span></li>}</ul></section>
      <section><h2>Le col {!jeSuisHote && <small>choisi par {patron?.nom}</small>}</h2>
        <button type="button" class="col-choisi" disabled={!jeSuisHote} onClick={() => dialogue('cols')}><Vue col={col} /><span><b>{col.nom}</b><small>{col.lieu}</small></span>{jeSuisHote && <i class="mini-bouton">Changer</i>}</button>
        <Police oui={s.reglages.police} disabled={!jeSuisHote} change={() => regler({ police: !s.reglages.police })} /></section>
      <footer class="pied">{jeSuisHote
        ? <Bouton disabled={manque > 0 || M.occupe} onClick={lancer}>{manque > 0 ? 'En attente d’un autre pilote' : 'Au départ\u00a0!'}</Bouton>
        : <p class="patiente">C’est {patron?.nom} qui donne le départ.</p>}</footer>
    </main>
  );
}
