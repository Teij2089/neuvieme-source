// Avant la partie : le code d'accès, l'accueil, le pseudo et la couleur, l'entrée dans une salle, le salon d'attente.
import { useState } from 'preact/hooks';
import { essayer } from './acces.js';
import { emulateur, serveur } from './base.js';
import { COULEURS } from './couleurs.js';
import { Barre, Bouton, CodeQR, Entete, Icone, Jeton, Lien, Logo, Nom, TuilesCode, classes } from './elements.jsx';
import { MANCHES, MANCHES_DEFAUT, MAX_JOUEURS, MIN_JOUEURS, actifs, estPresent } from './jeu.js';
import { M, chercher, codeAdresse, creer, dernierePlace, dialogue, dire, lancer, lienSalle, profil, regler, rejoindre, reprendrePlace, situation, sortir } from './partie.js';
import { MAX_PSEUDO, enumerer, nettoyerPseudo, pluriel } from './textes.js';

// Le code d'accès, demandé une seule fois par téléphone. Le lien d'une partie reste dans l'adresse et s'ouvre juste après.
export function Verrou({ ouvrir }) {
  const [code, setCode] = useState(''); const [etat, setEtat] = useState(''); const partie = codeAdresse();
  const valider = async (ev) => {
    ev.preventDefault(); if (etat === 'attente') return; setEtat('attente');
    if (await essayer(code).catch(() => false)) ouvrir(); else setEtat('refus');
  };
  return (
    <main class="ecran accueil verrou">
      <Logo />
      <form onSubmit={valider}>
        <label class="question" for="acces"><Icone nom="verrou" /> Code d’accès du jeu</label>
        <input id="acces" class="champ" value={code} placeholder="MOT-1234" onInput={(ev) => { setCode(ev.currentTarget.value); setEtat(''); }} autocomplete="off" autocapitalize="characters" autocorrect="off" spellcheck={false} enterkeyhint="done" aria-describedby="acces-avis" />
        <p id="acces-avis" class="avis" role="status">{etat === 'refus' && 'Ce code ne marche pas. Vérifie les lettres et les chiffres, puis réessaie.'}</p>
        <Bouton type="submit" disabled={code.trim().length < 4 || etat === 'attente'}>{etat === 'attente' ? 'Vérification…' : 'Débloquer le jeu'}</Bouton>
      </form>
      <p class="mention">{partie ? `On t’attend dans la salle ${partie}\u00a0: tu y entres juste après. ` : ''}Demande le code d’accès à la personne qui t’invite. Chaque joueur l’entre une seule fois sur son téléphone.</p>
    </main>
  );
}

export function Accueil() {
  const [creation, setCreation] = useState(false); const [manches, setManches] = useState(MANCHES_DEFAUT); const [code, setCode] = useState(''); const place = dernierePlace();
  if (creation) return <Profil titre="Nouvelle partie" action="Créer la salle" valider={(nom, couleur) => creer(nom, couleur, manches)} retour={() => setCreation(false)} prises={[]} reglage={<ChoixManches valeur={manches} changer={setManches} />} />;
  // On peut taper le code, ou coller toute l'invitation reçue.
  const saisir = (ev) => { const v = ev.currentTarget.value.toUpperCase(); const lien = v.match(/#([A-Z]{4})\b/); setCode(lien ? lien[1] : v.replace(/[^A-Z]/g, '').slice(0, 4)); };
  const entrer = (ev) => { ev.preventDefault(); if (code.length === 4) chercher(code); };
  return (
    <main class="ecran accueil">
      <Logo />
      <p class="accroche">Accusez n’importe quoi. Plaidez n’importe comment. Et votez !</p>
      {place && <Bouton sorte="or" icone="rejouer" onClick={() => chercher(place.code)}>Reprendre la partie {place.code}</Bouton>}
      <Bouton icone="ajouter" onClick={() => setCreation(true)}>Créer une partie</Bouton>
      <p class="ou"><span>ou entre le code d’une salle</span></p>
      <form class="rejoindre" onSubmit={entrer}>
        <div class="saisie-code"><label class="lu" for="code">Code de la salle, 4 lettres</label>
          <input id="code" value={code} onInput={saisir} autocomplete="off" autocapitalize="characters" autocorrect="off" spellcheck={false} enterkeyhint="go" />
          {[0, 1, 2, 3].map((i) => <b key={i} class={classes(!code[i] && 'vide', i === Math.min(3, code.length) && 'ici')} aria-hidden="true">{code[i] || ''}</b>)}</div>
        <Bouton sorte="fonce" type="submit" disabled={code.length !== 4 || M.occupe}>Rejoindre</Bouton>
      </form>
      <Lien icone="livre" onClick={() => dialogue('regles')}>Comment on joue&nbsp;?</Lien>
      <p class="mention">De {MIN_JOUEURS} à {MAX_JOUEURS} joueurs, en famille ou entre amis. Chacun son téléphone.</p>
    </main>
  );
}

// Le nombre de manches : choisi à la création, encore modifiable par l'hôte au salon.
export const ChoixManches = ({ valeur, changer }) => (
  <fieldset class="manches"><legend class="question">Nombre de manches</legend>
    <div class="segments">{MANCHES.map((n) => <label key={n} class={n === valeur ? 'choisie' : ''}><input type="radio" name="manches" value={n} checked={n === valeur} onChange={() => changer(n)} />{n}</label>)}</div></fieldset>
);

function Profil({ titre, action, valider, retour, prises, reglage, children }) {
  const p = profil(); const [nom, setNom] = useState(p.nom || ''); const [voulue, setVoulue] = useState(() => p.couleur ?? Math.floor(Math.random() * COULEURS.length));
  const couleur = prises.includes(voulue) ? COULEURS.findIndex((_, i) => !prises.includes(i)) : voulue; const pret = !!nettoyerPseudo(nom);
  return (
    <main class="ecran profil">
      <Entete retour={retour}>{titre}</Entete>
      {children}
      <form onSubmit={(ev) => { ev.preventDefault(); if (pret) valider(nom, couleur); }}>
        <label class="question" for="pseudo">Ton pseudo</label>
        <div class="champ-pseudo"><Jeton j={{ nom, couleur: Math.max(0, couleur) }} taille="grand" />
          <input id="pseudo" value={nom} maxLength={MAX_PSEUDO} placeholder="Léa, Papi…" onInput={(ev) => setNom(ev.currentTarget.value)} autocomplete="nickname" autocapitalize="words" autocorrect="off" spellcheck={false} enterkeyhint="done" /></div>
        <fieldset><legend class="question">Ta couleur</legend>
          <div class="nuancier">{COULEURS.map((c, i) => (
            <label key={i} class={classes(couleur === i && 'choisie', prises.includes(i) && 'prise')} style={{ background: c.fond, color: c.encre }}>
              <input type="radio" name="couleur" value={i} checked={couleur === i} disabled={prises.includes(i)} onChange={() => setVoulue(i)} /><span class="lu">{c.nom}{prises.includes(i) ? ', déjà prise' : ''}</span>
              {couleur === i ? <Icone nom="coche" taille={26} /> : prises.includes(i) && <Icone nom="croix" taille={22} />}</label>
          ))}</div></fieldset>
        {reglage}
        <Bouton type="submit" disabled={!pret || M.occupe}>{M.occupe ? 'Un instant…' : action}</Bouton>
      </form>
    </main>
  );
}

// Arrivé par un code ou un QR code : la salle est trouvée, il reste à dire qui on est.
export function Entrer() {
  const [autre, setAutre] = useState(false); const la = actifs(M.salle); const e = M.salle.etat; const sortie = () => sortir();
  if (M.autrePlace && !autre) return (
    <main class="ecran profil"><Entete retour={sortie}>Salle {M.code}</Entete>
      <div class="bulle"><Jeton j={M.autrePlace} taille="grand" /><p>Ce téléphone joue déjà dans cette salle, dans un autre onglet&nbsp;: <b>{M.autrePlace.nom}</b>.</p></div>
      <Bouton disabled={M.occupe} onClick={reprendrePlace}>Continuer avec {M.autrePlace.nom}</Bouton>
      <Bouton sorte="clair" onClick={() => setAutre(true)}>Entrer comme un autre joueur</Bouton></main>
  );
  if (la.length >= MAX_JOUEURS && la.every((j) => estPresent(M.salle, j.id, serveur()))) return (
    <main class="ecran panne salle-pleine"><Icone nom="porte" taille={72} /><h1>La salle est pleine</h1><p>{MAX_JOUEURS} joueurs sont déjà dans la salle {M.code}&nbsp;: c’est le maximum. Attends qu’une place se libère, ou crée ta propre partie.</p><Bouton onClick={sortie}>Retour à l’accueil</Bouton></main>
  );
  return (
    <Profil titre={`Salle ${M.code}`} action="Entrer dans la salle" valider={rejoindre} retour={sortie} prises={la.map((j) => j.couleur)}>
      {la.length > 0 && <div class="bulle"><div class="grappe">{la.map((j) => <Jeton key={j.id} j={j} />)}</div>
        <p>{enumerer(la.map((j) => j.nom))} {la.length > 1 ? 'sont' : 'est'} déjà là.{e.phase !== 'salon' && e.phase !== 'podium' && ` Un procès est en cours (manche ${e.manche} sur ${e.total})\u00a0: tu le regardes, et tu joues dès la manche suivante.`}</p></div>}
    </Profil>
  );
}

export async function inviter() {
  const url = lienSalle(); const text = `Viens jouer au Verdict\u00a0! Code de la salle\u00a0: ${M.code}`;
  if (navigator.share) { try { await navigator.share({ title: 'Le Verdict', text, url }); return; } catch (e) { if (e.name === 'AbortError') return; } }
  try { await navigator.clipboard.writeText(`${text}\n${url}`); dire('Invitation copiée\u00a0: colle-la dans un message.'); } catch { dire(`Donne le code ${M.code} à tes amis.`); }
}
const adresse = () => (emulateur() ? lienSalle().split('#')[0] : location.host + location.pathname.replace(/\/$/, '')).replace(/^https?:\/\//, '');
export const Invitation = () => <div class="invitation"><TuilesCode code={M.code} /><CodeQR texte={lienSalle()} /><p>Scanne ce QR code avec l’appareil photo de ton téléphone, ou va sur <b class="adresse">{adresse()}</b> et tape le code.</p><Bouton sorte="fonce" icone="partager" onClick={inviter}>Envoyer l’invitation</Bouton></div>;

export function Salon() {
  const { s, t, e, hote, jeSuisHote, joueurs } = situation(); const manque = MIN_JOUEURS - joueurs.length; const patron = s.joueurs[hote]; const { manches } = s.reglages;
  return (
    <main class="ecran salon">
      <Barre titre="Le salon"><button type="button" class="puce-code" onClick={() => dialogue('regles')}>Les règles</button></Barre>
      <section class="bloc code"><div><h2>Code de la salle</h2><TuilesCode code={M.code} /><Bouton sorte="clair petit" icone="partager" onClick={inviter}>Inviter</Bouton></div>
        <button type="button" class="vers-qr" aria-label="Agrandir le QR code" onClick={() => dialogue('inviter')}><CodeQR texte={lienSalle()} /><span>Scanne-moi</span></button></section>
      <section class="bloc"><h2>Joueurs <small>{joueurs.length}&nbsp;/&nbsp;{MAX_JOUEURS}</small></h2>
        <ul class="joueurs">{joueurs.map((j) => (
          <li key={j.id} class={estPresent(s, j.id, t) ? '' : 'absent'}><Jeton j={j} /><Nom>{j.nom}</Nom>{j.id === hote && <span class="etiquette hote"><Icone nom="couronne" taille={14} />Hôte</span>}{j.id === M.id && <span class="etiquette moi">Toi</span>}
            {!estPresent(s, j.id, t) && <span class="etiquette">Déconnecté</span>}
            {jeSuisHote && j.id !== M.id && <button type="button" class="rond mini" aria-label={`Retirer ${j.nom}`} onClick={() => dialogue('retirer:' + j.id)}><Icone nom="croix" taille={16} /></button>}</li>
        ))}{manque > 0 && Array.from({ length: manque }, (_, i) => <li key={'v' + i} class="libre"><span class="jeton vide">?</span><span class="nom">Place libre</span></li>)}</ul></section>
      <section class="bloc">{jeSuisHote ? <ChoixManches valeur={manches} changer={(n) => regler({ manches: n })} /> : <h2>{manches} manches</h2>}
        <p class="mention">Les rôles tournent à chaque manche.{joueurs.length >= MIN_JOUEURS && (manches >= joueurs.length ? ' Chacun passera au moins une fois sur le banc des accusés.' : ` Avec ${joueurs.length} manches, chacun serait accusé une fois.`)}{joueurs.length === MIN_JOUEURS && ` À ${MIN_JOUEURS} joueurs, il n’y a pas de témoin\u00a0: invite une cinquième personne pour en avoir un.`}</p></section>
      <footer class="pied">{jeSuisHote
        ? <Bouton icone="juge" disabled={manque > 0 || M.occupe} onClick={lancer}>{manque > 0 ? `Encore ${pluriel(manque, 'joueur')} pour lancer` : 'Ouvrir le premier procès'}</Bouton>
        : <p class="patiente">{manque > 0 ? `Encore ${pluriel(manque, 'joueur')} pour pouvoir jouer.` : `C’est ${patron?.nom} qui lance la partie.`}</p>}</footer>
    </main>
  );
}
