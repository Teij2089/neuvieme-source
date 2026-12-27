// L'écran de course : la barre du haut, le profil du col, la piste, et le tableau de bord du bas qui change avec le moment du tour.
import { useMemo, useRef } from 'preact/hooks';
import { paysageDe } from '../donnees/paysages.js';
import { ALLURES, ESSENCE, PNEUS, RACCOURCI, CASES } from '../donnees/reglages.js';
import { COULEURS_JOUEURS } from './couleurs.js';
import { Chrono, Horizon, Icone, Jeton, Nom, Note, classes, useTic } from './elements.jsx';
import { IMPREVU, attendus, carteAuBout, classement, deNuit, doitChoisir, enDuel, finChrono, ligne, longueur, numero, options, tronconNumero, voitureDe } from './jeu.js';
import { M, basculerTurbo, choisir, dialogue, heure, passerRecit, prendreCote, situation } from './partie.js';
import { DEPART, Piste, ROULE, SURPRISE } from './piste.jsx';
import { records } from './progression.js';
import { etape, hasard } from './terrain.js';
import { enumerer, initiale, pluriel, rangEcrit } from './textes.js';
import { enSVG } from './trace.js';
import { eclairer, melange } from './voiture.js';

const pct = (x) => `${Math.round(x)}\u00a0%`;
const cases = (n) => pluriel(n, 'case');

// Pendant le récit, rien ne doit dévoiler la suite avant que les voitures roulent.
const parties = ({ e, t }) => e.phase !== 'recit' || t > e.debut + DEPART;

// Le profil du col : la montagne qu'on gravit, vue de loin, avec tout le parcours sur sa crête et un point par voiture.
const PENTES = { droite: 1, tunnel: 0.4, courbe: 1.6, virages: 2.6, epingle: 4 }; // plus un tronçon est sinueux, plus il monte
function Profil({ sit }) {
  const { s, e, col } = sit; const n = longueur(col); const total = ligne(col);
  const crete = useMemo(() => { const l = Array.from({ length: n }, (_, i) => PENTES[tronconNumero(col, i + 1).cle] || 1); const somme = l.reduce((a, b) => a + b, 0); let h = 0; return [0, ...l.map((x) => (h += x / somme))]; }, [col]);
  // En pourcentage de la largeur et de la hauteur du bandeau.
  const X = (u) => 4 + 90 * u; const Y = (u) => { const i = Math.min(n - 1, Math.floor(u * n)); return 70 - 46 * (crete[i] + (crete[i + 1] - crete[i]) * (u * n - i)); };
  const mont = useMemo(() => {
    // Des facettes : sous chaque tronçon, une grande face, claire ou sombre selon sa pente, et une petite entre deux.
    const { pente } = paysageDe(col); const alea = hasard(col.id + 'profil'); const P = (i) => (i < 0 ? [0, Y(0) + 5] : i > n ? [100, Y(1) + 13] : [X(i / n), Y(i / n)]); const pied = Array.from({ length: n + 2 }, (_, i) => [i > n ? 100 : (P(i - 1)[0] + P(i)[0]) / 2 + (alea() - 0.5) * 2.4, 100]); const lots = [];
    const face = (l, i, clarte) => { const c = eclairer(etape(pente, i / n), clarte); const k = deNuit(col, Math.max(1, Math.min(n, i))) ? melange(c, '#0f1738', 0.62) : c; lots.push({ d: `M${l.map((q) => q.map((v) => Math.round(v * 10) / 10).join(' ')).join('L')}Z`, fond: k, trait: k, large: 0.3 }); };
    face([[0, 100], P(-1), pied[0]], 0, 1); for (let i = 0; i <= n + 1; i++) { const [a, b] = [P(i - 1), P(i)]; face([a, b, pied[i]], i, a[1] - b[1] > 2.6 ? 0.84 : 1.05); if (i <= n) face([b, pied[i], pied[i + 1]], i, 0.94); } return enSVG(lots);
  }, [col]);
  const pt = (i) => `${X(i / n)} ${Y(i / n)}`; const route = `M${Array.from({ length: n + 1 }, (_, i) => pt(i)).join('L')}`;
  const enRoute = !parties(sit) && e.recit; const la = Object.entries(s.joueurs).map(([id, j]) => ({ id, ...j, u: Math.min(enRoute?.[id]?.de ?? e.pilotes?.[id]?.pos ?? 0, total) / total })).filter((j) => e.pilotes?.[j.id] && !j.parti).sort((a, b) => (a.id === M.id) - (b.id === M.id));
  const places = []; for (const j of la) { const x = X(j.u); j.pres = places.filter((q) => Math.abs(q - x) < 3.5).length; places.push(x); }
  return (
    <div class="profil" role="img" aria-label={`Avancée des voitures : ${la.map((j) => `${j.nom} ${Math.round(100 * j.u)} %`).join(', ')}`}>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><g dangerouslySetInnerHTML={{ __html: mont }} /><path class="crete-bord" d={route} vector-effect="non-scaling-stroke" /><path class="crete" d={route} vector-effect="non-scaling-stroke" /></svg>
      <Icone nom="damier" taille={18} />
      {la.map((j) => { const c = COULEURS_JOUEURS[j.couleur]; return <span key={j.id} class={classes('point', j.id === M.id && 'moi')} style={{ left: `${X(j.u)}%`, top: `${Y(j.u)}%`, marginLeft: `${j.pres * 8}px`, background: c.fond, color: c.encre }}>{initiale(j.nom)}</span>; })}
    </div>
  );
}

const Jauge = ({ nom, icone, reste, plein }) => (
  <div class={classes('jauge', reste <= 3 && 'basse')} role="meter" aria-label={nom} aria-valuemin="0" aria-valuemax={plein} aria-valuenow={reste}>
    <Icone nom={icone} taille={20} /><span class="crans">{Array.from({ length: plein }, (_, i) => <i key={i} class={i < reste ? 'oui' : ''} />)}</span></div>
);
const Jauges = ({ p }) => <div class="jauges"><Jauge nom="Pneus" icone="pneu" reste={p.pneus} plein={PNEUS} /><Jauge nom="Essence" icone="pompe" reste={p.essence} plein={ESSENCE} /></div>;

// ---------- Choisir son allure ----------
export function calculer({ s, e, cle, moi }) {
  const voiture = voitureDe(moi.voiture); const o = options(e, M.id, voiture); const p = e.pilotes[M.id]; const fait = s.choix?.[cle]?.[M.id] || null; const turbo = fait ? !!fait.turbo : M.turbo;
  const auBout = (a) => ({ ...a, carte: a.permise ? carteAuBout(e, p.pos, p.pos + a.avance, a.cle) : null, choisie: fait?.allure === a.cle });
  const allures = o.allures.map((a) => auBout({ ...a, avance: a.avance + (turbo ? o.turbo.bonus : 0), stand: p.pneus - a.pneus <= 0 || p.essence - a.essence <= 0 }));
  const raccourci = o.raccourci ? auBout({ cle: 'raccourci', nom: RACCOURCI.nom, avance: RACCOURCI.troncons * CASES, permise: true }) : null;
  const cibles = [...allures.filter((a) => a.permise), ...(raccourci ? [raccourci] : [])].map((a) => ({ cle: a.cle, nom: a.nom, pos: p.pos + a.avance, choisie: a.choisie, eteinte: !!fait && !a.choisie }));
  return { voiture, o, p, fait, turbo, allures, raccourci, cibles };
}
// Ce qui attend au bout d'un choix : la même étiquette que sur la route, avec l'effet au lieu du nom.
const Etiquette = ({ carte }) => carte && <span class={classes('carte', carte.bon ? 'bonne' : 'mauvaise')}><Icone nom={carte.icone} taille={14} />{carte.court}</span>;
function Allures({ sit, k }) {
  const { s, t } = sit; const { voiture, o, p, fait, turbo, allures, raccourci } = k; const reste = attendus(s, t).filter((j) => j.id !== M.id);
  const info = fait ? <p class="info attente" role="status">{!reste.length ? 'C’est noté. Tout le monde a choisi\u00a0!' : `C’est noté. On attend ${reste.length > 2 ? `${reste.length} pilotes` : enumerer(reste.map((j) => j.nom))}…`}</p>
    : p.limite ? <p class="info alerte"><Icone nom="panneau" taille={18} /><span>{p.limite === 'prudent' ? 'Route encombrée\u00a0: Prudent obligatoire' : 'On n’y voit rien\u00a0: pas d’Attaque'}</span></p>
      : p.risque ? <p class="info alerte"><Icone nom="flocon" taille={18} /><span>Ça glisse&nbsp;: {pct(p.risque)} de risque en plus</span></p>
        : <p class="info"><Icone nom={o.troncon.cle} taille={18} /><b>{o.troncon.nom}</b><span class="atout">{o.troncon.lance ? 'Accélération' : 'Freinage'} <Note n={o.troncon.lance ? voiture.acceleration : voiture.freinage} /></span></p>;
  return <>
    {info}
    <div class="reserves"><Jauges p={p} />
      <button type="button" class="turbo" aria-pressed={turbo} disabled={!!fait || !(p.turbos > 0)} onClick={basculerTurbo}><Icone nom="turbo" taille={22} /><span>Turbo<small>{p.turbos > 0 || turbo ? (turbo ? `+${o.turbo.bonus} case${o.turbo.bonus > 1 ? 's' : ''}` : `reste ${p.turbos}`) : 'épuisé'}</small></span></button></div>
    {raccourci && <button type="button" class={classes('raccourci', raccourci.choisie && 'choisie', fait && !raccourci.choisie && 'eteinte')} onClick={() => choisir('raccourci')}><Icone nom="raccourci" /><span><b>{RACCOURCI.nom} +{raccourci.avance}</b><small>Tu te perds 1 fois sur 3</small></span><Etiquette carte={raccourci.carte} /></button>}
    <div class="allures">{allures.map((a) => (
      <button type="button" key={a.cle} class={classes('allure', a.cle, a.choisie && 'choisie', fait && !a.choisie && 'eteinte')} disabled={!a.permise} onClick={() => choisir(a.cle)}>
        <Etiquette carte={a.carte} /><b>{a.nom}</b><strong>+{a.avance}{a.choisie && <i class="ok"><Icone nom="coche" taille={16} /></i>}</strong><small>{!a.permise ? 'pas ce tour-ci' : a.cle === 'prudent' ? 'évite les pièges' : `${pct(a.risque)} de sortie`}</small><small class="cout">{!a.permise ? '' : a.stand ? 'puis stand' : <><Icone nom="pneu" taille={13} />{a.pneus ? `−${a.pneus}` : '0'}<Icone nom="pompe" taille={13} />{a.essence ? `−${a.essence}` : '0'}</>}</small></button>
    ))}</div>
  </>;
}
function Attente({ sit, icone, titre, children }) {
  return <div class="message-tableau"><Icone nom={icone} taille={40} /><div><h2>{titre}</h2><p>{children}</p></div>{sit.pilote && <Jauges p={sit.pilote} />}</div>;
}

// ---------- Le récit du tour ----------
const LIBELLES = { ...Object.fromEntries(Object.entries(ALLURES).map(([k, a]) => [k, a.nom])), raccourci: RACCOURCI.nom };
// Ce qui est arrivé à un pilote : une phrase courte, et la carte qui a agi.
export function resumer(r) {
  if (r.issue === 'stand') return { texte: 'Tout est neuf', bon: true };
  if (r.issue === 'sortie') return { texte: 'Sortie de route\u00a0!', bon: false };
  if (r.issue === 'perdu') return { texte: 'Perdu, tour raté', bon: false };
  const n = r.vers - r.de; const x = IMPREVU[r.imprevu];
  return !x ? { texte: `+${cases(n)}` } : r.evite ? { texte: `+${n}, ${x.nom.toLowerCase()}\u00a0: évité` } : { texte: `+${n}`, carte: x };
}
function Recit({ sit }) {
  useTic(200); const { s, e } = sit; const t = heure() - e.debut; const arrive = t > DEPART + ROULE;
  const l = Object.entries(e.recit || {}).map(([id, r]) => ({ id, r, j: s.joueurs[id] })).filter((x) => x.j).sort((a, b) => (b.id === M.id) - (a.id === M.id) || a.j.arrivee - b.j.arrivee);
  return <div class="recit"><ul>{l.map(({ id, r, j }) => { const x = resumer(r); return (
    <li key={id}><Jeton j={j} taille="mini" /><Nom>{id === M.id ? 'Toi' : j.nom}</Nom>
      {r.issue === 'stand' ? <span class="cible stand"><Icone nom="stand" taille={14} />Stand</span> : <span class={classes('cible', r.allure)}>{LIBELLES[r.allure]}{r.turbo && <Icone nom="turbo" taille={13} />}</span>}
      <span class={classes('issue', arrive && 'visible', x.bon === false && 'mal', x.bon && 'bien')}>{x.texte}{x.carte && <span class={classes('carte', x.carte.bon ? 'bonne' : 'mauvaise')}><Icone nom={x.carte.icone} taille={15} />{x.carte.nom}</span>}</span></li>); })}</ul>
    {M.solo && <p class="passer">Touche ici pour passer</p>}</div>;
}
// Ce qui t'arrive à toi s'affiche en grand sur la piste.
function Surprise({ sit }) {
  useTic(200); const { e } = sit; const r = e.phase === 'recit' && e.recit?.[M.id]; if (!r) return null; const t = heure() - e.debut; if (t < DEPART + ROULE - 100) return null;
  const x = r.issue === 'sortie' ? { icone: 'virages', nom: 'Sortie de route', texte: 'Tu restes sur place ce tour-ci.', bon: false } : r.issue === 'perdu' ? { icone: 'raccourci', nom: 'Perdu\u00a0!', texte: 'Ce n’était pas le bon chemin. Tu reviens sur la route.', bon: false } : r.imprevu && !r.evite ? IMPREVU[r.imprevu] : null;
  return x && <div class={classes('surprise', x.bon ? 'bonne' : 'mauvaise')} role="status"><Icone nom={x.icone} taille={34} /><div><b>{x.nom}</b><p>{x.texte}</p></div></div>;
}

// ---------- Le duel ----------
const NOMS_COTES = { interieur: 'Intérieur', exterieur: 'Extérieur' };
// Une épingle en relief, sur son mur, et la trajectoire qu'on y prend.
const LACET = 'M3 38H39a13 11.5 0 0 0 0-23H3';
const Virage = ({ cote }) => <svg class="virage" viewBox="0 0 64 56" width="60" height="52" aria-hidden="true"><path class="mur-duel" d={LACET} transform="translate(0 7)" /><path class="bord-duel" d={LACET} /><path class="piste-duel" d={LACET} /><path class="trajectoire" d={cote === 'interieur' ? 'M3 32.500H38a7 6 0 0 0 0-12H8M12.500 16l-5 4.500 5 4.500' : 'M3 43.500H39a19 17 0 0 0 0-34H8M12.500 5l-5 4.500 5 4.500'} /></svg>;
function Duel({ sit }) {
  const { s, e, cle } = sit; const d = enDuel(e, M.id);
  if (!d) return <Attente sit={sit} icone="volant" titre="Duel">{Object.values(e.duels || {}).map((x) => `${s.joueurs[x.fort]?.nom} contre ${s.joueurs[x.autre]?.nom}`).join(', ')}</Attente>;
  const autre = s.joueurs[d.fort === M.id ? d.autre : d.fort]; const fort = d.fort === M.id; const fait = s.cotes?.[cle]?.[M.id];
  return <div class="duel">
    <h2>Duel avec {autre?.nom}&nbsp;!</h2>
    <p>{fort ? <>Prends <b>le même côté</b> que {autre?.nom} pour passer.</> : <>Prends <b>l’autre côté</b> que {autre?.nom} pour passer.</>} Le perdant recule d’un tronçon.</p>
    <div class="cotes">{['interieur', 'exterieur'].map((c) => <button type="button" key={c} class={classes('cote', fait === c && 'choisie', fait && fait !== c && 'eteinte')} aria-pressed={fait === c} onClick={() => prendreCote(c)}><Virage cote={c} /><b>{NOMS_COTES[c]}</b></button>)}</div>
    <p class="info attente" role="status">{fait ? `C’est noté. On attend ${autre?.nom}…` : fort ? 'Ta voiture tient mieux la route.' : 'Sa voiture tient mieux la route.'}</p>
  </div>;
}
function Verdict({ sit }) {
  const { s, e } = sit; const l = Object.values(e.duels || {}); const d = enDuel(e, M.id); const nom = (id) => (id === M.id ? 'Toi' : s.joueurs[id]?.nom);
  return <div class="verdict">
    {d && <h2 class={d.gagnant === M.id ? 'bien' : 'mal'}>{d.gagnant === M.id ? 'Duel gagné\u00a0!' : 'Duel perdu'}</h2>}
    <ul>{l.map((x) => { const perdant = x.gagnant === x.fort ? x.autre : x.fort; return <li key={x.fort}><p><b>{nom(x.fort)}</b> {NOMS_COTES[x.coteFort].toLowerCase()}, <b>{nom(x.autre)}</b> {NOMS_COTES[x.coteAutre].toLowerCase()}</p><small>{x.coteFort === x.coteAutre ? 'Même côté' : 'Côtés différents'}&nbsp;: {perdant === M.id ? 'tu recules' : `${nom(perdant)} recule`} d’un tronçon.</small></li>; })}</ul>
  </div>;
}

export function Course() {
  const sit = situation(); const { s, e, t, pilote, col } = sit; const choix = e.phase === 'choix'; const intro = choix && t < e.debut + (e.intro || 0); const joue = choix && doitChoisir(s, M.id) && !intro;
  const k = joue ? calculer(sit) : null; const rangs = classement(s); const moi = rangs.find((j) => j.id === M.id); const duel = (e.phase === 'duel' || e.phase === 'verdict') && Object.values(e.duels || {})[0];
  const suivi = pilote ? M.id : duel ? duel.gagnant || duel.fort : rangs[0]?.id; const record = s.solo === 'chrono' ? records()[col.id]?.tours : null;
  // Quand la voiture qu'on suit entre dans la nuit, le ciel s'assombrit avec elle.
  const paysage = paysageDe(col); const noir = !paysage.nuit && deNuit(col, numero((parties(sit) ? null : e.recit?.[suivi]?.de) ?? s.etat.pilotes?.[suivi]?.pos ?? 0));
  const temps = !M.solo && (e.phase === 'duel' || choix) && !intro; const place = useRef(''); if (e.phase !== 'recit' || t > e.debut + DEPART + ROULE) place.current = !moi ? 'Spectateur' : e.tour > 1 || !choix ? `${rangEcrit(moi.rang)} sur ${rangs.length}` : '';
  return (
    <main class={classes('course', (noir || paysage.nuit) && 'nocturne')} style={{ '--brume': noir ? '#2b3659' : paysage.brume }}>
      <Horizon col={col}><i class="tombee" style={{ opacity: noir ? 1 : 0 }} /></Horizon>
      <header class="barre"><button type="button" class="rond" aria-label="Menu" onClick={() => dialogue('menu')}><Icone nom="menu" /></button>
        <p><b>Tour {e.tour}</b><span>{s.solo === 'chrono' ? (record ? `Record\u00a0: ${pluriel(record, 'tour')}` : 'Premier essai') : place.current}</span></p>
        {temps ? <Chrono fin={finChrono(e)} duree={e.duree} /> : <span class="nom-col">{col.nom}</span>}</header>
      <Profil sit={sit} />
      <div class="scene-piste"><Piste sit={sit} cibles={k ? k.cibles : []} suivi={suivi} /><Surprise sit={sit} />{intro && <Decompte e={e} />}</div>
      <section class={classes('tableau', k?.raccourci && 'haut')} onClick={passerRecit}>
        {e.phase === 'recit' ? <Recit sit={sit} /> : e.phase === 'duel' ? <Duel sit={sit} key={e.tour} /> : e.phase === 'verdict' ? <Verdict sit={sit} />
          : !pilote ? <Attente sit={sit} icone="horloge" titre="La course est déjà partie">Tu prendras le départ de la prochaine. En attendant, profite du spectacle.</Attente>
            : intro ? <Attente sit={sit} icone="volant" titre="Sur la grille">Premier en haut du {col.nom.replace(/^Col /, 'col ')}&nbsp;: tu gagnes.</Attente>
              : pilote.stand ? <Attente sit={sit} icone="stand" titre="Arrêt au stand">Pneus neufs et plein d’essence. Tu repars au prochain tour.</Attente>
                : <Allures sit={sit} k={k} />}
      </section>
    </main>
  );
}
function Decompte({ e }) { useTic(100); const reste = e.debut + e.intro - heure(); return reste > 0 && <div class="decompte" role="status"><b key={Math.ceil(reste / 1050)}>{Math.min(3, Math.ceil(reste / 1050))}</b></div>; }
