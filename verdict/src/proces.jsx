// L'audience, de la lecture de l'acte d'accusation au verdict, puis le classement.
import { useEffect, useState } from 'preact/hooks';
import { Barre, Bouton, Carte, Chrono, Confettis, Icone, Jeton, Nom, classes } from './elements.jsx';
import { OBJECTIONS, TIRADES, aEntendre, aJoue, classement, duree, egalite, estPresent, gains, objectionPossible, roleDe, texteDe } from './jeu.js';
import { M, appeler, cloreTemoignages, conclure, jouerCarte, lancer, objecter, ouvrirAudience, procesSuivant, retourSalon, situation, temoigner, voter } from './partie.js';
import { enumerer, pluriel } from './textes.js';

const joueurDe = (id) => ({ id, ...(M.salle.joueurs[id] || { nom: '?', couleur: 9 }) });
const nomDe = (id) => joueurDe(id).nom;
const ROLE = { accuse: 'Accusé', juge: 'Juge', procureur: 'Procureur', avocat: 'Avocat', temoin: 'Témoin' };
const TITRES = { charge: 'L’accusation', defense: 'La défense', repliques: 'Le dernier mot' };

// Qui tient quel rôle dans ce procès. Celui qui doit agir est entouré.
const Cour = ({ e, s, t, attendu }) => (
  <ul class="cour" aria-label="La cour">{e.table.map((id) => { const r = roleDe(e, id); const j = joueurDe(id); return (
    <li key={id} class={classes(id === attendu && 'actif', id === M.id && 'moi', (j.parti || !estPresent(s, id, t)) && 'absent')}><Jeton j={j} taille="mini" /><span><b>{j.nom}</b><small><Icone nom={r} taille={13} />{ROLE[r]}</small></span></li>); })}</ul>
);
const MonRole = ({ role }) => (role ? <p class={classes('mon-role', role)}><Icone nom={role} taille={26} /><span>Dans ce procès, tu es <b>{{ accuse: 'l’accusé', juge: 'le juge', procureur: 'le procureur', avocat: 'l’avocat', temoin: 'témoin' }[role]}</b></span></p> : <p class="bulle">Tu regardes ce procès. Tu joues dès la prochaine manche.</p>);
const Acte = ({ e, petit }) => <section class={classes('acte', petit && 'petit')}><p>La cour reproche à <b>{nomDe(e.roles.accuse)}</b> ce qui suit&nbsp;:</p><h2>{texteDe(e.affaire)}</h2></section>;

// Tout ce qui a été montré depuis le début du procès. La pièce la plus récente est dessinée à part, en grand, par l'étape en cours.
function Dossier({ e, sauf }) {
  const pieces = [
    e.jouees.charge && ['charge', TITRES.charge, e.roles.procureur, e.jouees.charge], ...e.presentees.map((id) => ['preuve', 'Pièce à conviction', id, e.preuves[id]]),
    e.jouees.defense && ['defense', TITRES.defense, e.roles.avocat, e.jouees.defense], e.jouees.repliques && ['replique', TITRES.repliques, e.roles.accuse, e.jouees.repliques]
  ].filter((p) => p && p[3] !== sauf);
  if (!pieces.length) return null;
  return <section class="dossier"><h2>Le dossier</h2><ul>{pieces.map(([sorte, titre, id, carte]) => <li key={carte} class={sorte}><small>{titre}, par {nomDe(id)}</small><p>{texteDe(carte)}</p></li>)}</ul></section>;
}
// Ce que ce joueur a en main et que personne d'autre ne voit encore.
function MaMain({ e, role }) {
  const t = Object.values(TIRADES).find((x) => x.role === role); const passe = ['vote', 'verdict'].includes(e.phase);
  if (role === 'temoin' && e.barre !== M.id && e.preuves[M.id] && !e.presentees.includes(M.id) && !e.muets.includes(M.id) && ['lecture', 'accusation', 'temoins'].includes(e.phase)) return <section class="main"><h2>Ta preuve secrète</h2><Carte sorte="preuve">{texteDe(e.preuves[M.id])}</Carte><p class="mention">Garde-la pour toi. Le juge te donnera peut-être la parole.</p></section>;
  if (!t || passe || e.jouees[t.paquet] || TIRADES[e.phase]?.role === role) return null;
  return <section class="main"><h2>Tes cartes, pour tout à l’heure</h2>{e.mains[t.paquet].map((c) => <Carte key={c} sorte={t.paquet}>{texteDe(c)}</Carte>)}</section>;
}

// ---------- Les étapes ----------
// Une phrase dit toujours qui doit faire quoi.
const Consigne = ({ moi, titre, children }) => <div class={classes('consigne', moi && 'a-moi')} role="status"><h1>{titre}</h1>{children && <p>{children}</p>}</div>;

function Lecture({ e, role }) {
  if (role === 'juge') return <><Consigne moi titre="Lis l’acte d’accusation">À voix haute, debout si possible.</Consigne><Acte e={e} /><Bouton icone="juge" disabled={M.occupe} onClick={ouvrirAudience}>C’est lu, place au procureur</Bouton></>;
  return <><Consigne titre={`Silence\u00a0! ${nomDe(e.roles.juge)} préside`}>{role === 'accuse' ? 'L’acte d’accusation va être lu. Il te concerne, hélas.' : `L’acte d’accusation va être lu. Il concerne ${nomDe(e.roles.accuse)}.`}</Consigne><section class="acte scelle"><Icone nom="balance" taille={64} /><p>Dossier sous scellés</p></section></>;
}

function ChoixCarte({ main, paquet, bouton }) {
  const [choix, setChoix] = useState(null);
  return <section class="main choix">{main.map((c) => <Carte key={c} sorte={paquet} choisie={choix === c} onClick={() => setChoix(c)}>{texteDe(c)}</Carte>)}
    <Bouton disabled={!choix || M.occupe} onClick={() => jouerCarte(choix)}>{choix ? bouton : 'Choisis une carte'}</Bouton></section>;
}
// Le procureur, l'avocat puis l'accusé : choisir une carte parmi trois, puis la plaider.
function Tirade({ e, role }) {
  const { role: qui, paquet } = TIRADES[e.phase]; const moi = role === qui; const nom = nomDe(e.roles[qui]); const apres = e.phase === 'replique' ? 'Passer au vote' : 'Passer à la suite';
  if (!aJoue(e)) {
    if (!moi) return <><Consigne titre={{ accusation: `${nom} prépare l’accusation`, defense: `${nom} prépare la défense`, replique: `${nom} a le dernier mot` }[e.phase]}>{{ accusation: 'Le procureur choisit son argument.', defense: 'L’avocat choisit son argument.', replique: 'L’accusé choisit sa réplique.' }[e.phase]}</Consigne><Acte e={e} petit /></>;
    return <><Consigne moi titre={{ accusation: `À toi\u00a0! Accuse ${nomDe(e.roles.accuse)}`, defense: `À toi\u00a0! Défends ${nomDe(e.roles.accuse)}`, replique: 'À toi le dernier mot' }[e.phase]}>Choisis une carte, tu la liras à voix haute.</Consigne><Acte e={e} petit />
      <ChoixCarte main={e.mains[paquet]} paquet={paquet} bouton={{ accusation: 'Jouer cet argument', defense: 'Jouer cet argument', replique: 'Dire cette réplique' }[e.phase]} /></>;
  }
  return <><Consigne moi={moi} titre={moi ? 'Lis ta carte, et brode\u00a0!' : `${nom} a la parole`}>{moi ? 'Ajoute des détails, des gestes, des larmes.' : 'Écoute bien, ou fais semblant.'}</Consigne>
    <Carte sorte={classes('grande', paquet)} titre={TITRES[paquet]}>{texteDe(e.jouees[paquet])}</Carte>
    {moi && <Bouton disabled={M.occupe} onClick={conclure}>J’ai terminé</Bouton>}{role === 'juge' && <Bouton sorte="clair" icone="juge" disabled={M.occupe} onClick={conclure}>{apres}</Bouton>}</>;
}

function Temoins({ e, role }) {
  const attente = aEntendre(e); const derniere = e.presentees[e.presentees.length - 1]; const piece = !e.barre && derniere && <Carte sorte="grande preuve" titre={`Pièce à conviction, par ${nomDe(derniere)}`}>{texteDe(e.preuves[derniere])}</Carte>;
  if (e.barre === M.id) return <><Consigne moi titre="Le juge te donne la parole">Présente ta preuve&nbsp;: elle te rapporte 1&nbsp;point.</Consigne><Carte sorte="grande preuve" titre="Ta preuve secrète">{texteDe(e.preuves[M.id])}</Carte><Bouton icone="temoin" disabled={M.occupe} onClick={() => temoigner(true)}>Présenter ma preuve</Bouton><Bouton sorte="clair" disabled={M.occupe} onClick={() => temoigner(false)}>Je n’ai rien à dire</Bouton></>;
  if (e.barre) return <><Consigne titre={`${nomDe(e.barre)} est à la barre`}>Va-t-on voir une preuve&nbsp;?</Consigne><Acte e={e} petit /></>;
  if (role !== 'juge') return <><Consigne titre={piece ? `${nomDe(derniere)} présente une preuve` : 'Place aux témoins'}>{attente.length ? 'Le juge va donner la parole à un témoin.' : 'Tous les témoins ont été entendus.'}</Consigne>{piece || <Acte e={e} petit />}</>;
  return <><Consigne moi titre={attente.length ? 'Donne la parole à un témoin' : 'Tous les témoins ont parlé'}>{attente.length ? 'Sans choix de ta part, le témoin suivant est appelé à la fin du sablier.' : 'Quand tout est dit, passe à la défense.'}</Consigne>{piece}
    <div class="appels">{attente.map((id) => <button type="button" key={id} class="appel" disabled={M.occupe} onClick={() => appeler(id)}><Jeton j={joueurDe(id)} /><Nom>{nomDe(id)}</Nom><Icone nom="fleche" /></button>)}</div>
    <Bouton sorte={attente.length ? 'clair' : 'plein'} disabled={M.occupe} onClick={cloreTemoignages}>{attente.length ? 'Assez entendu, place à la défense' : 'Place à la défense'}</Bouton></>;
}

function Vote({ e, voix }) {
  const mien = voix[M.id]; const vote = e.table.includes(M.id); const la = e.table.filter((id) => M.salle.joueurs[id] && !M.salle.joueurs[id].parti);
  return <>
    {vote && !mien ? <><Consigne moi titre="Rends ton verdict">Ton vote reste secret jusqu’au dépouillement.</Consigne>
      <div class="urnes"><button type="button" class="urne coupable" disabled={M.occupe} onClick={() => voter('coupable')}><Icone nom="croix" taille={44} />Coupable</button><button type="button" class="urne non" disabled={M.occupe} onClick={() => voter('non')}><Icone nom="coche" taille={44} />Non coupable</button></div></>
      : <Consigne titre={vote ? 'Ton vote est dans l’urne' : 'La cour vote'}>{vote ? `Tu as voté «\u00a0${mien === 'coupable' ? 'coupable' : 'non coupable'}\u00a0». ` : ''}On attend les autres.</Consigne>}
    <ul class="attendus" aria-label="Qui a voté">{la.map((id) => <li key={id} class={voix[id] ? 'fini' : ''}><Jeton j={joueurDe(id)} /><span class="lu">{nomDe(id)}{voix[id] ? ' a voté' : ' réfléchit'}</span>{voix[id] && <i class="ok"><Icone nom="coche" taille={13} /></i>}</li>)}</ul>
    <Acte e={e} petit /></>;
}

function Verdict({ e, jeSuisHote, role, hote }) {
  const coupable = e.verdict === 'coupable'; const camp = (v) => e.table.filter((id) => e.voix[id] === v); const g = gains(e); const dernier = e.manche >= e.total; const abstenus = e.table.filter((id) => !e.voix[id]);
  const liste = (ids) => (ids.length ? enumerer(ids.map(nomDe)) : 'Personne');
  return <>
    <div class={classes('tampon', coupable ? 'coupable' : 'non')} role="status"><p>{nomDe(e.roles.accuse)}, la cour vous déclare</p><h1>{coupable ? 'Coupable' : 'Acquitté'}</h1></div>
    <ul class="voix"><li class="coupable"><b>{camp('coupable').length}</b><span><strong>Coupable</strong>{liste(camp('coupable'))}</span></li><li class="non"><b>{camp('non').length}</b><span><strong>Non coupable</strong>{liste(camp('non'))}</span></li></ul>
    {egalite(e) && <p class="bulle">Égalité&nbsp;! {e.voix[e.roles.juge] ? 'La voix du juge l’emporte.' : 'Le juge n’a pas voté\u00a0: le doute profite à l’accusé.'}</p>}
    {abstenus.length > 0 && <p class="mention">{abstenus.length > 1 ? 'N’ont' : 'N’a'} pas voté&nbsp;: {enumerer(abstenus.map(nomDe))}.</p>}
    <section class="marque"><h2>Les points</h2><ul>{classement(e).map((j) => <li key={j.id} class={j.id === M.id ? 'moi' : ''}><Jeton j={joueurDe(j.id)} taille="mini" /><Nom>{nomDe(j.id)}</Nom><small>{ROLE[roleDe(e, j.id)]}</small>{g[j.id] && <b class="plus">+{g[j.id]}</b>}<b class="total">{j.points}<span class="lu"> {j.points > 1 ? 'points' : 'point'}</span></b></li>)}</ul></section>
    {jeSuisHote || role === 'juge' ? <Bouton icone="fleche" disabled={M.occupe} onClick={procesSuivant}>{dernier ? 'Voir le classement final' : 'Procès suivant'}</Bouton> : <p class="patiente">{`${enumerer([...new Set([hote, e.roles.juge])].map(nomDe))} ${hote === e.roles.juge ? 'peut' : 'peuvent'} passer à la suite.`}</p>}
  </>;
}

export function Proces() {
  const S = situation(); const { s, t, e, role, attendu, objections } = S; const montree = (e.phase in TIRADES && e.jouees[TIRADES[e.phase].paquet]) || (e.phase === 'temoins' && !e.barre && e.preuves[e.presentees[e.presentees.length - 1]]); const Etape = { lecture: Lecture, temoins: Temoins, vote: Vote, verdict: Verdict }[e.phase] || Tirade;
  return (
    <main class={classes('ecran proces', e.phase)}>
      <div class="haut"><Barre titre={`Procès ${e.manche} sur ${e.total}`}><Chrono fin={e.debut + duree(e)} duree={duree(e)} /></Barre></div>
      {(e.phase !== 'verdict' || !role) && <MonRole role={role} />}
      <Etape key={`${e.phase}-${e.manche}`} {...S} />
      <MaMain e={e} role={role} />
      <Dossier e={e} sauf={montree} />
      {e.phase !== 'verdict' && <Cour e={e} s={s} t={t} attendu={attendu} />}
      {role === 'juge' && e.phase !== 'verdict' && <footer class="pied"><Bouton sorte="objection" disabled={!objectionPossible(s, M.id) || M.occupe} onClick={objecter}>{objections < OBJECTIONS ? <>Objection&nbsp;! <small>encore {OBJECTIONS - objections}</small></> : 'Plus d’objection pour ce procès'}</Bouton></footer>}
    </main>
  );
}

// « Objection ! » secoue l'écran de tout le monde pendant deux secondes.
export function Objection() {
  const o = M.objection; useEffect(() => { document.documentElement.classList.toggle('secoue', !!o); }, [o]); if (!o) return null;
  return <div class="alerte" role="alert" key={o.quand}><p>Objection&nbsp;!</p></div>;
}

export function Podium() {
  const { e, jeSuisHote, hote, joueurs } = situation(); const l = classement(e); const premiers = l.filter((j) => j.rang === 1 && j.points > 0); const moi = premiers.some((j) => j.id === M.id); const pret = joueurs.length >= 4;
  const titre = !premiers.length ? 'Personne ne gagne\u00a0!' : premiers.length > 1 ? `${enumerer(premiers.map((j) => nomDe(j.id)))} gagnent ensemble\u00a0!` : moi ? 'Tu gagnes la partie\u00a0!' : `${nomDe(premiers[0].id)} gagne la partie\u00a0!`;
  return (
    <main class="ecran podium">{premiers.length > 0 && <Confettis />}
      <Barre titre="Fin de partie" />
      <div class="consigne">{premiers.length > 0 && <div class="sacre">{premiers.map((j) => <span key={j.id}><Icone nom="couronne" taille={58} /><Jeton j={joueurDe(j.id)} taille="grand" /></span>)}</div>}<h1>{titre}</h1>
        <p>{e.manche < e.total ? `Il ne restait pas assez de joueurs\u00a0: la partie s’arrête après ${pluriel(e.manche, 'procès', 'procès')}.` : `${pluriel(e.manche, 'procès', 'procès')}, aucune erreur judiciaire.`}</p></div>
      <ol class="classement">{l.map((j) => <li key={j.id} class={classes('r' + j.rang, j.id === M.id && 'moi')}><span class="rang">{j.rang}</span><Jeton j={joueurDe(j.id)} /><Nom>{nomDe(j.id)}</Nom><b class="score">{j.points}<span class="lu"> {j.points > 1 ? 'points' : 'point'}</span></b></li>)}</ol>
      <footer class="pied">{jeSuisHote ? <>{pret && <Bouton icone="rejouer" disabled={M.occupe} onClick={lancer}>Rejouer</Bouton>}<Bouton sorte="clair" disabled={M.occupe} onClick={retourSalon}>Revenir au salon</Bouton></> : <p class="patiente">C’est {nomDe(hote)} qui relance une partie.</p>}</footer>
    </main>
  );
}
