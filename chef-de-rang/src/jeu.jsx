// La table de jeu : le marché, le menu secret, les garde-mangers, et la fin de partie.
import { useState } from 'preact/hooks';
import { Barre, Bouton, Carte, Confettis, Dessin, Icone, Jeton, Lien, Nom, classes } from './elements.jsx';
import { FAMILLES, INGREDIENTS, MENUS, NIVEAUX, ORDRE_FAMILLES, POURBOIRE, cartesPossibles, classement, compositionJuste, compter, departage, estPresent, familleDe, ordreDeService, pointsDe, tailleMenu } from './jeu.js';
import { M, choisirSens, dialogue, jouerPour, lancer, prendre, retourSalon, reveler, servir, situation } from './partie.js';
import { pluriel } from './textes.js';

const joueurDe = (id) => ({ id, ...(M.salle.joueurs[id] || { nom: '?', couleur: 9 }) });
export const recette = (menu) => Object.entries(MENUS[menu].familles).map(([f, n]) => `${n}\u00a0${n > 1 ? FAMILLES[f].des : FAMILLES[f].un}`).join(' + ');
const parFamille = (garde) => [...garde].sort((a, b) => ORDRE_FAMILLES.indexOf(familleDe(a)) - ORDRE_FAMILLES.indexOf(familleDe(b)));

// Les scores restent en haut de l'écran pendant toute la partie.
const Scores = ({ e, attendu }) => (
  <ul class={classes('scores', e.table.length > 5 && 'deux')} style={{ '--colonnes': e.table.length > 5 ? Math.ceil(e.table.length / 2) : e.table.length }} aria-label="Scores">
    {e.table.map((id) => { const j = joueurDe(id); return (
      <li key={id} class={classes(id === attendu && 'actif', id === M.id && 'moi')}><Jeton j={j} taille="mini" /><b>{e.places[id].points}</b><span class="lu">{pluriel(e.places[id].points, 'point')} pour {j.nom}{id === e.chef ? ', chef de rang' : ''}</span>{id === e.chef && <i class="toque"><Icone nom="toque" taille={16} /></i>}<small aria-hidden="true">{j.nom}</small></li>); })}
  </ul>
);

// Le menu secret : une case par carte demandée, cochée quand le garde-manger l'a déjà.
export function MonMenu({ place }) {
  const m = MENUS[place.menu]; const a = compter(place.garde); const cases = Object.entries(m.familles).flatMap(([f, n]) => Array.from({ length: n }, (_, i) => ({ f, ok: (a[f] || 0) > i }))); const manque = cases.filter((c) => !c.ok).length;
  return (
    <section class="menu-secret" key={place.menu} aria-label="Ton menu secret">
      <p class="niveau"><span>{NIVEAUX[m.niveau].nom}</span><b>{pointsDe(place.menu)}&nbsp;points</b></p>
      <h2>{m.nom}</h2><p class="recette">{recette(place.menu)}</p>
      <ul class="cases">{cases.map((c, i) => <li key={i} class={classes('f' + c.f, c.ok && 'pleine')}><Dessin famille={c.f} taille={30} />{c.ok && <i class="ok"><Icone nom="coche" taille={13} /></i>}<span class="lu">{FAMILLES[c.f].un}{c.ok ? ', en réserve' : ', à trouver'}</span></li>)}</ul>
      <p class="secret">{manque ? `Il te manque ${pluriel(manque, 'carte')}. Ce menu est secret\u00a0: toi seul le vois.` : 'Il est déjà complet\u00a0! Tu le serviras juste après avoir pris ta prochaine carte.'}</p>
    </section>
  );
}
const GardeManger = ({ garde }) => (garde.length ? <ul class="garde">{parFamille(garde).map((c) => <li key={c}><Carte id={c} petite /></li>)}</ul> : <p class="vide">Vide pour l’instant.</p>);

// Les garde-mangers de tous, dans l'ordre du service quand il est connu.
function Tablee({ e, s, t }) {
  const enService = e.phase === 'service' || e.phase === 'choix'; const ordre = enService ? e.ordre : ordreDeService(e.table, e.chef, 'horaire');
  return (
    <section class="tablee"><h2>Les garde-mangers</h2>
      <ul>{ordre.map((id, i) => { const j = joueurDe(id); return (
        <li key={id} class={classes(id === M.id && 'moi', enService && i === e.tour && 'actif')}>
          <p class="qui"><Jeton j={j} taille="mini" /><Nom>{j.nom}</Nom>{id === e.chef && <span class="etiquette chef"><Icone nom="toque" taille={14} />Chef de rang</span>}{j.parti ? <span class="etiquette">Parti</span> : !estPresent(s, id, t) && <span class="etiquette">Déconnecté</span>}
            {enService && <span class={classes('etiquette', i === e.tour && 'tour')}>{i < e.tour ? 'Servi' : i === e.tour ? 'À son tour' : `${i + 1}ᵉ`}</span>}</p>
          <GardeManger garde={e.places[id].garde} /></li>); })}</ul></section>
  );
}

// Ce qui s'est passé dans la manche : les cartes prises, les menus servis, les pourboires.
function Journal({ e, titre }) {
  if (!e.coups.length) return null; const nom = (id) => (id === M.id ? 'Toi' : joueurDe(id).nom);
  return (
    <section class="journal"><h2>{titre}</h2>
      <ul>{e.coups.map((c) => (
        <li key={c.j}><Jeton j={joueurDe(c.j)} taille="mini" /><p><b>{nom(c.j)}</b>&nbsp;: {INGREDIENTS[c.c].nom}
          {c.m && <span class="servi"><b>{MENUS[c.m].nom}</b> servi, <b class="plus">+{pointsDe(c.m)}</b><small>avec {c.u.map((x) => INGREDIENTS[x].nom).join(', ')}</small>{c.p && <small>Pourboire de {nom(c.p)}&nbsp;: <b class="plus">+{POURBOIRE}</b></small>}</span>}</p></li>))}</ul>
      {e.reste && <p class="mention">{INGREDIENTS[e.reste].nom}, la carte restante, part à la défausse.</p>}</section>
  );
}

function SensDuService({ e }) {
  return (
    <section class="sens"><h2>Dans quel sens va le service&nbsp;?</h2>
      {[['horaire', 'Sens des aiguilles d’une montre'], ['antihoraire', 'L’autre sens']].map(([sens, titre]) => (
        <button type="button" key={sens} class="option" disabled={M.occupe} onClick={() => choisirSens(sens)}><Icone nom={sens} taille={34} /><span><b>{titre}</b><small>{ordreDeService(e.table, e.chef, sens).map((id) => (id === M.id ? 'toi' : joueurDe(id).nom)).join(' → ')}</small></span></button>))}
    </section>
  );
}

// Le menu est complet et il y a le choix : le joueur désigne les cartes exactes qui le composent.
function ChoixCartes({ place }) {
  const possibles = parFamille(cartesPossibles(place.menu, place.garde)); const { familles } = MENUS[place.menu]; const n = compter(possibles);
  const [prises, setPrises] = useState(() => possibles.filter((c) => n[familleDe(c)] === familles[familleDe(c)])); // sans choix possible, la carte est déjà prise
  const toucher = (c) => { const f = familleDe(c); if (n[f] === familles[f]) return; const memes = prises.filter((x) => familleDe(x) === f); const autres = prises.filter((x) => familleDe(x) !== f); setPrises(memes.includes(c) ? prises.filter((x) => x !== c) : [...autres, ...[...memes, c].slice(-familles[f])]); };
  return (
    <section class="choix-cartes"><p class="niveau"><span>{NIVEAUX[MENUS[place.menu].niveau].nom}</span><b>{pointsDe(place.menu)}&nbsp;points</b></p>
      <h2>{MENUS[place.menu].nom}</h2><p>Ton menu est complet. Choisis les cartes que tu sers&nbsp;; les autres restent dans ton garde-manger.</p>
      {Object.entries(familles).map(([f, x]) => <div key={f} role="group" aria-label={FAMILLES[f].des}><h3>{x}&nbsp;{x > 1 ? FAMILLES[f].des : FAMILLES[f].un}</h3><div class="cartes">{possibles.filter((c) => familleDe(c) === f).map((c) => <Carte key={c} id={c} choisie={prises.includes(c)} onClick={() => toucher(c)} />)}</div></div>)}
      <Bouton icone="toque" disabled={M.occupe || !compositionJuste(place.menu, place.garde, prises)} onClick={() => servir(prises)}>{prises.length < tailleMenu(place.menu) ? `Encore ${pluriel(tailleMenu(place.menu) - prises.length, 'carte')}` : 'Servir ce menu'}</Bouton></section>
  );
}

// Une phrase dit toujours qui doit faire quoi.
function Consigne({ e, attendu, moi }) {
  const nom = joueurDe(attendu).nom;
  const [titre, suite] = {
    marche: moi ? ['Tu es chef de rang', 'Révèle le marché de cette manche.'] : [`${nom} est chef de rang`, 'Le marché va être révélé.'],
    sens: moi ? ['Choisis le sens du service', 'Dans les deux cas, tu prends ta carte en premier.'] : [`${nom} choisit le sens du service`, 'Regarde bien le marché en attendant.'],
    service: moi ? ['À toi\u00a0! Prends une carte', 'Touche une carte du marché.'] : [`${nom} prend une carte`, e.ordre.indexOf(M.id) > e.tour ? (e.ordre.indexOf(M.id) === e.tour + 1 ? 'Tu es juste après.' : `Tu passes dans ${e.ordre.indexOf(M.id) - e.tour} tours.`) : ''],
    choix: moi ? ['Tu sers ton menu', 'Choisis tes cartes.'] : [`${nom} sert un menu`, 'Ses cartes sont en cours de choix.']
  }[e.phase];
  return <div class={classes('consigne', moi && 'a-moi')} role="status"><h1>{titre}</h1>{suite && <p>{suite}</p>}</div>;
}

export function Table() {
  const { s, t, e, attendu, jeSuisHote, joue } = situation(); const moi = attendu === M.id; const maPlace = e.places[M.id]; const absent = attendu !== M.id && !estPresent(s, attendu, t) && !s.joueurs[attendu]?.parti;
  const marche = (e.phase === 'service' || e.phase === 'sens' || e.phase === 'choix') && e.marche.length > 0;
  return (
    <main class="ecran table">
      <div class="haut"><Barre titre={`Manche ${e.manche}`} /><Scores e={e} attendu={attendu} /></div>
      <Consigne e={e} attendu={attendu} moi={moi} />
      {absent && <div class="bulle"><p>Le téléphone de <b>{joueurDe(attendu).nom}</b> ne répond plus. {jeSuisHote ? 'Attends son retour, ou débloque la table.' : 'On attend son retour.'}</p>{jeSuisHote && <><Bouton sorte="clair petit" disabled={M.occupe} onClick={() => jouerPour(attendu)}>Jouer ce coup à sa place</Bouton><Lien onClick={() => dialogue('retirer:' + attendu)}>Retirer ce joueur</Lien></>}</div>}
      {!joue && <p class="bulle">Tu regardes cette partie. Tu joueras la prochaine.</p>}
      {e.court && <p class="bulle">Il n’y a plus assez d’ingrédients pour remplir le marché&nbsp;: c’est la dernière manche.</p>}
      {moi && e.phase === 'marche' && <Bouton icone="toque" disabled={M.occupe} onClick={reveler}>Révéler le marché</Bouton>}
      {moi && e.phase === 'choix' && <ChoixCartes key={maPlace.menu} place={maPlace} />}
      {marche && !(moi && e.phase === 'choix') && <section class="marche"><h2>Le marché <small>{pluriel(e.marche.length, 'carte')}</small></h2><div class="cartes">{e.marche.map((c) => (moi && e.phase === 'service' ? <Carte key={c} id={c} disabled={M.occupe} onClick={() => prendre(c)} /> : <Carte key={c} id={c} />))}</div></section>}
      {moi && e.phase === 'sens' && <SensDuService e={e} />}
      {joue && !(moi && e.phase === 'choix') && <><MonMenu place={maPlace} /><section class="mon-garde"><h2>Ton garde-manger</h2><GardeManger garde={maPlace.garde} /></section></>}
      <Journal e={e} titre={e.phase === 'marche' ? 'La manche précédente' : 'Dans cette manche'} />
      <Tablee e={e} s={s} t={t} />
    </main>
  );
}

export function Podium() {
  const { e, jeSuisHote, hote, joueurs, jeune } = situation(); const l = classement(e); const [premier] = l; const pret = joueurs.length >= 3 && jeune;
  if (!premier) return null; const nom = joueurDe(premier.id).nom;
  return (
    <main class="ecran podium"><Confettis />
      <Barre titre="Fin de partie" />
      <div class="consigne"><Icone nom="toque" taille={60} /><h1>{premier.id === M.id ? 'Tu gagnes la partie\u00a0!' : `${nom} gagne la partie\u00a0!`}</h1>
        {departage(l) && <p>Égalité à {pluriel(premier.points, 'point')}&nbsp;: {premier.id === M.id ? 'tu as pris ta carte' : `${nom} a pris sa carte`} avant les autres à la dernière manche. C’est ce qui départage.</p>}
        {!departage(l) && e.court && <p>Il n’y avait plus assez d’ingrédients pour remplir le marché.</p>}</div>
      <ol class="classement">{l.map((j) => <li key={j.id} class={classes('r' + j.rang, j.id === M.id && 'moi')}><span class="rang">{j.rang}</span><Jeton j={joueurDe(j.id)} /><span class="qui"><Nom>{joueurDe(j.id).nom}</Nom><small>{j.servis ? pluriel(j.servis, 'menu') + (j.servis > 1 ? ' servis' : ' servi') : 'Aucun menu servi'}</small></span><b class="score">{j.points}<span class="lu"> {j.points > 1 ? 'points' : 'point'}</span></b></li>)}</ol>
      <Journal e={e} titre="La dernière manche" />
      <footer class="pied">{jeSuisHote ? <>{pret && <Bouton icone="rejouer" disabled={M.occupe} onClick={lancer}>Rejouer</Bouton>}<Bouton sorte="clair" disabled={M.occupe} onClick={retourSalon}>Revenir au salon</Bouton></> : <p class="patiente">C’est {joueurDe(hote).nom} qui relance une partie.</p>}</footer>
    </main>
  );
}
