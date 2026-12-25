// Après le vote : la révélation, le classement, le podium.
import { useEffect, useState } from 'preact/hooks';
import { serveur } from './base.js';
import { Barre, Bouton, CarteMot, Confettis, Feuille, Icone, Jeton, Lien, Nom, calme, classes, useCompteur, useTic } from './elements.jsx';
import { imagePodium } from './image.js';
import { MIN_JOUEURS, OFFICIELLE, POINTS, classement, estFinale, mancheDe, pointsManche } from './jeu.js';
import { lettre, texteDe } from './manche.jsx';
import { M, continuer, dialogue, dire, lancer, quitter, retourSalon, situation } from './partie.js';
import { enumerer, pluriel } from './textes.js';
import { titres } from './titres.js';

const PATIENCE = 40000; // si l'hôte ne passe pas à la suite, n'importe qui peut le faire
const Suite = ({ sit, ecoule, pret, children }) => (
  <footer class="pied">{pret && (sit.jeSuisHote || ecoule > PATIENCE) ? <Bouton icone="fleche" disabled={M.occupe} onClick={continuer}>{children}</Bouton>
    : <p class="patiente">{pret ? `${sit.s.joueurs[sit.hote]?.nom} passe à la suite quand tout le monde est prêt.` : '\u00a0'}</p>}</footer>
);
const Votants = ({ ids, joueurs }) => <span class="votants">{ids.map((id) => <span key={id}><Jeton j={joueurs[id]} taille="mini" />{joueurs[id].nom}</span>)}</span>;
const plus = (n) => <b class="plus">+{n}</b>;

export function Revelation() {
  const sit = situation(); const { s, e, carte, manche } = sit; const finale = estFinale(e); const double = finale ? 2 : 1;
  const { joueurs: gains, pour, rires, drolissimes } = pointsManche(manche, finale);
  const connus = (ids) => ids.filter((id) => s.joueurs[id]).sort((a, b) => s.joueurs[a].arrivee - s.joueurs[b].arrivee);
  // La vraie d'abord ; puis les fausses, des plus trompeuses aux plus honnêtes, chacune avec sa lettre du vote.
  const fausses = e.ordre.filter((x) => x !== OFFICIELLE && pour[x] && s.joueurs[x]).sort((a, b) => pour[b].length - pour[a].length || e.ordre.indexOf(a) - e.ordre.indexOf(b));
  const vote = fausses.length > 1; const ecoule = calme() ? 1e9 : serveur() - e.debut; const suspense = 1800; const pas = 800;
  const montrees = Math.floor((ecoule - suspense - 700) / pas); const fini = montrees > fausses.length; useTic(fini ? 1000 : 100);
  const trouve = connus(pour[OFFICIELLE]); const amuses = connus(rires[OFFICIELLE]); const g = gains[M.id];
  return (
    <main class="ecran revelation">
      <Barre e={e} />
      <CarteMot carte={carte}>
        {ecoule < suspense ? <p class="suspense">La vraie définition était…</p> : <div class="officielle"><p class="sceau"><Icone nom="etoile" taille={18} />Définition officielle{vote && ` : la ${lettre(e.ordre.indexOf(OFFICIELLE))}`}</p><p class="texte">{texteDe(OFFICIELLE, manche, carte)}</p></div>}
      </CarteMot>
      {ecoule >= suspense && vote && <p class="trouvee">{trouve.length ? <>{plus(POINTS.trouve * double)}<Votants ids={trouve} joueurs={s.joueurs} /><span>{trouve.length > 1 ? 'l’ont trouvée' : 'l’a trouvée'}&nbsp;!</span></> : 'Personne ne l’a trouvée. Bravo les bluffeurs\u00a0!'}</p>}
      {ecoule >= suspense && vote && amuses.length > 0 && <p class="trouvee qui"><Icone nom="rire" taille={18} /><span>Elle a fait rire</span><Votants ids={amuses} joueurs={s.joueurs} /></p>}
      {fausses.length > 0 && montrees > 0 && <h2 class="sous-titre">{vote ? 'Et qui a inventé quoi\u00a0?' : 'La seule définition inventée'}</h2>}
      <ol class="definitions">{fausses.slice(0, Math.max(0, montrees)).map((x) => {
        const j = s.joueurs[x]; const pieges = connus(pour[x]); const rieurs = connus(rires[x]); const drole = drolissimes.includes(x);
        return <li key={x} class="arrive"><div class={classes('definition', drole && 'hilarante')}>{vote && <span class="lettre">{lettre(e.ordre.indexOf(x))}</span>}<div class="texte"><p>{texteDe(x, manche, carte)}</p>
          <p class="auteur"><Jeton j={j} taille="mini" /><b>{x === M.id ? `${j.nom} (toi)` : j.nom}</b></p>
          {vote && <p class="qui"><Icone nom="cible" taille={18} />{pieges.length ? <><span>A piégé</span><Votants ids={pieges} joueurs={s.joueurs} />{plus(pieges.length * POINTS.bluff * double)}</> : <span>N’a piégé personne</span>}</p>}
          {vote && rieurs.length > 0 && <p class="qui"><Icone nom="rire" taille={18} /><span>A fait rire</span><Votants ids={rieurs} joueurs={s.joueurs} />{drole && <b class="plus drole">La plus drôle +{POINTS.drole * double}</b>}</p>}</div></div></li>;
      })}</ol>
      {fini && vote && drolissimes.includes(OFFICIELLE) && <p class="mention">La définition officielle est élue la plus drôle{drolissimes.length > 1 && ', à égalité'}. Mais elle, elle ne marque pas de point.</p>}
      {fini && <section class="bilan arrive">
        {!vote ? <p>{fausses.length ? 'Avec une seule définition inventée, il n’y avait rien à deviner' : 'Personne n’a envoyé de définition'}&nbsp;: pas de points cette fois.</p>
          : g ? <><p>Ta manche <b class="total">{g.total ? `+${g.total}` : '0'}</b></p><ul>{g.trouve > 0 && <li>Vraie trouvée {plus(g.trouve)}</li>}{g.bluff > 0 && <li>{pluriel(connus(pour[M.id]).length, 'joueur piégé', 'joueurs piégés')} {plus(g.bluff)}</li>}{g.drole > 0 && <li>La plus drôle {plus(g.drole)}</li>}{!g.total && <li>Ça ira mieux au prochain mot&nbsp;!</li>}{finale && g.total > 0 && <li>Points doublés</li>}</ul></>
            : <p>Tu passais cette manche&nbsp;: pas de points.</p>}</section>}
      <Suite sit={sit} ecoule={serveur() - e.debut} pret={fini}>Voir le classement</Suite>
    </main>
  );
}

function Ligne({ j, place, avant, gain, lance, haut }) {
  const v = useCompteur(avant.score, j.score, lance); const monte = lance ? avant.place - place : 0;
  return <li class={classes(j.id === M.id && 'moi', monte > 0 && 'monte')} style={{ height: `${haut - 8}px`, transform: `translateY(${(lance ? place : avant.place) * haut}px)`, zIndex: monte > 0 ? 2 : 1 }}>
    <span class="rang">{lance ? j.rang : avant.rang}</span><Jeton j={j} /><Nom>{j.nom}</Nom>{gain > 0 && <b class="plus">+{gain}</b>}<b class="score">{v}</b></li>;
}
export function Classement() {
  const sit = situation(); const { s, t, e } = sit; const ecoule = serveur() - e.debut; const derniere = e.manche === e.total;
  const [lance, setLance] = useState(() => (ecoule > 4000 || calme() ? 'fini' : false));
  useEffect(() => { if (lance) return undefined; const m = setTimeout(() => setLance(true), 1100); return () => clearTimeout(m); }, []);
  const avant = classement(s, t, e.manche - 1); const apres = classement(s, t); const gains = pointsManche(mancheDe(s), derniere).joueurs;
  const haut = apres.length > 6 ? 58 : 70; // à dix, on serre les rangs pour voir tout le monde bouger
  const place = Object.fromEntries(avant.map((j, i) => [j.id, { place: i, score: j.score, rang: j.rang }]));
  return (
    <main class="ecran classement">
      <Barre e={e} />
      <div class="consigne"><h1>Classement</h1><p>{derniere ? 'Les jeux sont faits\u00a0: place au podium\u00a0!' : e.manche + 1 === e.total ? 'Prochaine manche\u00a0: la dernière, à points doublés.' : `Encore ${pluriel(e.total - e.manche, 'manche')} à jouer.`}</p></div>
      <ol class="lignes" style={{ height: `${apres.length * haut}px` }}>{avant.map(({ id }) => { const i = apres.findIndex((j) => j.id === id); return <Ligne key={id} j={apres[i]} place={i} avant={place[id]} gain={gains[id]?.total || 0} lance={lance} haut={haut} />; })}</ol>
      <Suite sit={sit} ecoule={ecoule} pret={ecoule > 2200 || calme()}>{derniere ? 'Voir le podium' : 'Manche suivante'}</Suite>
    </main>
  );
}

const Marche = ({ j, titre, visible }) => (
  <li class={classes('marche', 'r' + Math.min(3, j.rang), visible && 'visible')}>
    <div class="vedette">{j.rang === 1 && <Icone nom="couronne" taille={44} />}<Jeton j={j} taille="grand" /><Nom>{j.nom}</Nom></div>
    <div class="socle"><span>{j.rang}</span><b>{pluriel(j.score, 'point')}</b></div><span class="lu">{titre}</span></li>
);
export function Podium() {
  useTic(200); const { s, t, e, hote, jeSuisHote, presents } = situation(); const rang = classement(s, t); const honneurs = titres(s, t); const ecoule = calme() ? 1e9 : serveur() - e.debut;
  const champions = rang.filter((j) => j.rang === 1); const trois = rang.slice(0, 3); const manque = MIN_JOUEURS - presents.length; const tout = ecoule > 4300;
  return (
    <main class="ecran podium">
      <Barre e={null} />
      <div class="consigne"><h1>{ecoule < 3000 ? 'Et voici le podium…' : champions.length > 1 ? `Égalité\u00a0: ${enumerer(champions.map((j) => j.nom))}\u00a0!` : `${champions[0]?.nom} l’emporte\u00a0!`}</h1><p>{ecoule < 3000 ? 'Roulement de tambour dans vos têtes.' : champions.length > 1 ? 'Champions du Mot Bidon' : 'Champion du Mot Bidon'}</p></div>
      <ol class="marches">{[1, 0, 2].map((i) => trois[i] && <Marche key={trois[i].id} j={trois[i]} visible={ecoule > [2800, 1500, 300][i]} />)}</ol>
      {ecoule > 2800 && ecoule < 12000 && <Confettis />}
      {tout && <section class="titres arrive"><h2 class="sous-titre">Les titres de la soirée</h2><ul>{rang.map((j) => (
        <li key={j.id} class={j.id === M.id ? 'moi' : ''}><p class="qui"><span class="rang">{j.rang}</span><Jeton j={j} /><Nom>{j.nom}</Nom><b class="score">{pluriel(j.score, 'pt')}</b></p>
          <ul>{honneurs[j.id].map((x) => <li key={x.cle} class={x.cle}><Icone nom={x.icone} taille={22} /><span><b>{x.titre}</b><small>{x.detail}</small></span></li>)}</ul></li>
      ))}</ul></section>}
      {tout && <div class="fin"><Bouton sorte="or" icone="image" onClick={() => dialogue('image')}>Image du podium</Bouton>
        {jeSuisHote && <Lien icone="reglages" onClick={retourSalon}>Changer les réglages</Lien>}<Lien icone="porte" onClick={quitter}>Quitter la salle</Lien></div>}
      <footer class="pied">{jeSuisHote ? <Bouton icone="rejouer" disabled={manque > 0 || M.occupe} onClick={lancer}>{manque > 0 ? `Revanche à ${MIN_JOUEURS} joueurs minimum` : 'Revanche\u00a0!'}</Bouton> : <p class="patiente">{s.joueurs[hote]?.nom} peut lancer la revanche d’un tap.</p>}</footer>
    </main>
  );
}

// L'image du podium, fabriquée sur le téléphone : à enregistrer, à envoyer.
export function ImagePodium() {
  const [img, setImg] = useState(null); const { s, t } = situation();
  useEffect(() => {
    let url = null; let fini = false;
    imagePodium(classement(s, t), titres(s, t)).then((blob) => { if (fini) return; url = URL.createObjectURL(blob); setImg({ url, fichier: new File([blob], `mot-bidon-podium-${new Date().toLocaleDateString('sv')}.png`, { type: 'image/png' }) }); }, () => { dialogue(null); dire('L’image n’a pas pu être créée sur ce téléphone.'); });
    return () => { fini = true; if (url) URL.revokeObjectURL(url); };
  }, []);
  const partageable = img && navigator.canShare?.({ files: [img.fichier] });
  const partager = async () => { try { await navigator.share({ files: [img.fichier], title: 'Mot Bidon\u00a0!' }); } catch (e) { if (e.name !== 'AbortError') dire('Le partage n’a pas marché\u00a0: enregistre plutôt l’image.'); } };
  return (
    <Feuille titre="Image du podium" fermer={() => dialogue(null)} large>
      <div class="apercu">{img ? <img src={img.url} alt="Le podium, les scores et les titres de la partie" /> : <p>Un instant, on accroche les médailles…</p>}</div>
      {img && <div class="actions">{partageable && <Bouton icone="partager" onClick={partager}>Partager l’image</Bouton>}<a class={classes('bouton', partageable ? 'clair' : 'orange')} href={img.url} download={img.fichier.name}><Icone nom="enregistrer" /><span>Enregistrer l’image</span></a></div>}
    </Feuille>
  );
}
