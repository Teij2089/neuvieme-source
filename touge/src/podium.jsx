// L'arrivée : le podium, le classement, ce que tu viens de gagner, et l'image à partager.
import { useEffect, useState } from 'preact/hooks';
import { COLS } from '../donnees/cols.js';
import { paysageDe } from '../donnees/paysages.js';
import { JOUEURS_MIN } from '../donnees/reglages.js';
import { Auto, Bouton, Feuille, Horizon, Icone, Jeton, Lien, Monture, Nom, classes } from './elements.jsx';
import { imagePodium, resultat } from './image.js';
import { classement } from './jeu.js';
import { M, aller, dialogue, dire, lancer, quitter, retourSalon, situation, sortir } from './partie.js';
import { bilan } from './progression.js';
import { enumerer, pluriel, rangEcrit } from './textes.js';

// Le titre d'une course avec police : qui a eu qui ?
function titrePolice(rangs, e) {
  const moi = rangs.find((j) => j.id === M.id); const police = rangs.find((j) => j.id === e.police); const libres = rangs.filter((j) => j.gagne && j !== police).map((j) => j.nom);
  if (police?.gagne) return police === moi ? 'Tous rattrapés\u00a0!' : 'La police gagne\u00a0!'; return moi?.gagne ? 'Tu leur échappes\u00a0!' : moi && police === moi ? 'Ils t’ont échappé\u00a0!' : `${enumerer(libres)} ${libres.length > 1 ? 's’échappent' : 's’échappe'}\u00a0!`;
}
export function Podium() {
  const { s, e, col, hote, jeSuisHote, presents } = situation(); const rangs = classement(s); const b = bilan(`${M.code || 'solo'}-${s.cree}-${e.partie}`); const trois = rangs.slice(0, 3); const seul = s.solo === 'chrono';
  const premiers = rangs.filter((j) => j.rang === 1); const manque = M.solo ? 0 : JOUEURS_MIN - presents.length; const nouveau = b?.debloque && COLS.find((c) => c.id === b.debloque);
  const titre = e.police ? titrePolice(rangs, e) : seul ? pluriel(rangs[0]?.fini || e.tour, 'tour') : premiers.some((j) => j.id === M.id) ? (premiers.length > 1 ? 'Ex æquo\u00a0!' : 'Tu gagnes\u00a0!') : premiers.length > 1 ? `Égalité\u00a0: ${enumerer(premiers.map((j) => j.nom))}` : `${premiers[0]?.nom || 'Personne'} gagne\u00a0!`;
  const ailleurs = () => { sortir(); aller('solo', 'solo'); };
  return (
    <main class={classes('ecran podium', paysageDe(col).nuit && 'nocturne')}>
      <Horizon col={col} /><header class="arrivee"><p>{col.nom}</p><h1>{titre}</h1></header>
      <ol class={classes('marches', seul && 'seul')}>{[1, 0, 2].map((i) => trois[i] && (
        <li key={trois[i].id} class={`m${i + 1}`}><Auto voiture={trois[i].voiture} couleur={trois[i].couleur} metre={i ? 21.5 : 25} /><div class="socle"><b>{seul ? <Icone nom="horloge" taille={34} /> : trois[i].rang}</b><Nom>{trois[i].nom}</Nom></div></li>))}</ol>
      <Bouton sorte="clair petit" icone="image" onClick={() => dialogue('image')}>{seul ? 'Partager mon temps' : 'Partager le podium'}</Bouton>
      {b?.record && <p class="gain"><Icone nom="horloge" /><span><b>{b.ancien ? 'Record battu' : 'Premier record'}</b> {pluriel(b.tours, 'tour')}{b.ancien ? `, contre ${b.ancien} avant` : ''}</span></p>}
      {seul && !b?.record && b?.ancien && <p class="gain neutre"><Icone nom="horloge" /><span>Ton record reste à <b>{pluriel(b.ancien, 'tour')}</b>.</span></p>}
      {nouveau && <p class="gain"><Icone nom="montagne" /><span><b>Nouveau col ouvert</b> {nouveau.nom}</span></p>}
      {b?.mystere && <p class="gain mystere"><Icone nom="cadenas" /><span><b>Voiture mystère débloquée&nbsp;!</b> Tu as gagné sur tous les cols. Elle t’attend au garage.</span></p>}
      {!seul && <ol class="classement">{rangs.map((j) => <li key={j.id} class={j.id === M.id && j.nom !== 'Moi' ? 'moi' : ''}><b class="rang">{rangEcrit(j.rang)}</b><Jeton j={j} /><span class="qui"><span class="nom">{j.nom}{j.id === e.police && <Icone nom="gyro" taille={16} />}</span><Monture voiture={j.voiture} /></span><span class="fait">{resultat(j, e, col)}</span></li>)}</ol>}
      <div class="suite">{(M.solo || jeSuisHote) && <Lien icone="montagne" onClick={M.solo ? ailleurs : retourSalon}>Autre col, autre voiture</Lien>}<Lien icone="porte" onClick={quitter}>Quitter</Lien></div>
      <footer class="pied">{M.solo || jeSuisHote ? <Bouton icone="rejouer" disabled={manque > 0 || M.occupe} onClick={lancer}>{manque > 0 ? 'En attente d’un autre pilote' : seul ? 'Battre mon record' : 'Revanche\u00a0!'}</Bouton> : <p class="patiente">{s.joueurs[hote]?.nom} peut lancer la revanche.</p>}</footer>
    </main>
  );
}

// L'image du podium, fabriquée sur le téléphone : à enregistrer, à envoyer.
export function ImagePodium() {
  const [img, setImg] = useState(null); const { s, e, col } = situation();
  useEffect(() => {
    let url = null; let fini = false;
    imagePodium({ rangs: classement(s), col, e, tours: e.tour, solo: s.solo }).then((blob) => { if (fini) return; url = URL.createObjectURL(blob); setImg({ url, fichier: new File([blob], `touge-${col.id}-${new Date().toLocaleDateString('sv')}.png`, { type: 'image/png' }) }); }, () => { dialogue(null); dire('L’image n’a pas pu être créée sur ce téléphone.'); });
    return () => { fini = true; if (url) URL.revokeObjectURL(url); };
  }, []);
  const partageable = img && navigator.canShare?.({ files: [img.fichier] });
  const partager = async () => { try { await navigator.share({ files: [img.fichier], title: 'Touge' }); } catch (err) { if (err.name !== 'AbortError') dire('Le partage n’a pas marché\u00a0: enregistre plutôt l’image.'); } };
  return (
    <Feuille titre="L’image du podium" fermer={() => dialogue(null)}>
      <div class="apercu">{img ? <img src={img.url} alt="Le podium de la course" /> : <p>Un instant, on développe la photo…</p>}</div>
      {img && <div class="choix">{partageable && <Bouton icone="partager" onClick={partager}>Partager l’image</Bouton>}<a class={classes('bouton', partageable ? 'clair' : 'rouge')} href={img.url} download={img.fichier.name}><Icone nom="enregistrer" /><span>Enregistrer l’image</span></a></div>}
    </Feuille>
  );
}
