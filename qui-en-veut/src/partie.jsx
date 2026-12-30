// Les écrans d'une partie, dans l'ordre où on les rencontre.
import { useEffect, useRef, useState } from 'preact/hooks';
import { Avancer, Bouton, COULEURS, Commande, Confettis, Feuille, Icone, Joueur, Objet, classes, enumerer, plusLong, points } from './elements.jsx';
import { HOTE, MODES, POINTS, accepter, classement, commencerEchanges, departager, egalite, juger, mainVue, meneurs, offrir, ouvrirOffre, ouvrirRegard, ouvrirReponse, ouvrirVente, partager, personneNeVend, peutVendre, piocheVue, porteur, poser, proposer, refuser, regarder, revenir, vendre, verdictBoutique, voirMain, voirPioche } from './jeu.js';

export const nomCommande = (p) => (p.departage ? 'Départage' : `Commande ${p.numero + 1} sur ${MODES[p.mode].commandes}`);
const etape = (p) => (p.phase === 'passe-main' || p.phase === 'main' ? 'Distribution' : p.phase === 'fin' ? 'Fin de partie' : nomCommande(p));
const autres = (p, j) => p.joueurs.map((_, i) => i).filter((i) => i !== j);

const Ecran = ({ p, pause, classe, fond, children }) => (
  <main class={classes('ecran', classe)} style={fond && { '--fond': fond }}>
    <header class="barre"><p>{etape(p)}</p><button type="button" class="petit" onClick={pause}><Icone nom="pause" taille={22} />Pause</button></header>{children}
  </main>
);
// Un prénom en très grand, sans jamais couper un mot : la taille suit le mot le plus long.
const Grand = ({ children }) => <b class="grand" style={{ '--lettres': plusLong(children) + 1 }}>{children}</b>;
// Le titre reçoit le focus à chaque nouvel écran, pour les lecteurs d'écran.
const Titre = ({ children, cle }) => { const t = useRef(); useEffect(() => { t.current.focus({ preventScroll: true }); }, [cle]); return <h1 tabIndex={-1} ref={t}>{children}</h1>; };

export const Points = ({ p }) => (p.mode === 'cooperatif' ? <p class="equipe"><b>{p.equipe}</b> {p.equipe > 1 ? 'points' : 'point'} pour l’équipe</p> : (
  <ol class="liste">{classement(p).map((l) => <li key={l.id} class={classes(l.rang === 1 && l.points > 0 && 'tete')}><b class="rang">{l.rang}</b><Joueur id={l.id} nom={l.nom} /><b class="total">{l.points}<span class="lu"> points</span></b></li>)}</ol>
));

/* ---------- Passe le téléphone à… ---------- */
const PASSES = {
  'passe-main': { dire: () => 'Tes 5 objets t’attendent. Vérifie que personne d’autre ne voit l’écran.', bouton: 'Voir ma main', faire: voirMain },
  'passe-offre': { dire: () => 'Tu proposes un échange. Choisis ta carte à l’abri des regards.', bouton: 'Choisir ma carte', faire: ouvrirOffre, annuler: 'Annuler l’échange' },
  'passe-reponse': { dire: (p) => `${p.joueurs[p.echange.de]} te propose un échange. Regarde son offre à l’abri des regards.`, bouton: 'Voir l’offre', faire: ouvrirReponse, annuler: 'Annuler l’échange' },
  'passe-vendu': { dire: () => 'Tu as dit « Vendu ! ». Plus personne n’échange.', bouton: 'Choisir l’objet vendu', faire: ouvrirVente, annuler: 'Annuler la vente' },
  'passe-regard': { dire: () => 'Vérifie que personne d’autre ne voit l’écran.', bouton: 'Voir ma main', faire: ouvrirRegard, annuler: 'Annuler' },
  'passe-pioche': { dire: () => 'Tu pioches un objet. Regarde-le à l’abri des regards.', bouton: 'Voir l’objet pioché', faire: voirPioche }
};
function Passe({ p, faire, pause }) {
  const j = porteur(p); const e = PASSES[p.phase];
  return (
    <Ecran p={p} pause={pause} classe="passe" fond={COULEURS[j]}>
      {p.phase === 'passe-pioche' && <p class="resultat" role="status"><b>{p.vente.valide ? 'Vente valide !' : 'Vente refusée.'}</b> {p.vente.valide ? `+${POINTS} points pour ${p.mode === 'cooperatif' ? 'l’équipe' : p.joueurs[j]}.` : `${p.joueurs[j]} ne peut plus vendre pendant cette commande.`}</p>}
      <Titre><span>Passe le téléphone à</span> <Grand>{p.joueurs[j]}</Grand></Titre>
      <p>{e.dire(p)}</p>
      <footer><Avancer sorte="encre" onClick={() => faire(e.faire)}>{e.bouton}</Avancer>{e.annuler && <Bouton sorte="discret" onClick={() => faire(revenir)}>{e.annuler}</Bouton>}</footer>
    </Ecran>
  );
}

/* ---------- Les mains, en secret ---------- */
// marques : ce qu'il faut signaler sous une carte, { carte: texte }.
const Main = ({ cartes, marques = {}, choix, choisir }) => <ul class="main">{cartes.map((c) => <li key={c}><Objet carte={c} note={marques[c]} nouveau={c in marques} choisi={choix === c} onClick={choisir && (() => choisir(c))} /></li>)}</ul>;
const recusDe = (p, j) => Object.fromEntries(p.recus[j].map((r) => [r.carte, `Reçu de ${p.joueurs[r.de]}`]));

const MaMain = ({ p, faire, pause }) => {
  const j = porteur(p);
  return (
    <Ecran p={p} pause={pause} classe="secret">
      <Titre>{p.joueurs[j]}, voici ta main</Titre>
      {p.phase === 'regard' && <Commande p={p} petite />}
      <Main cartes={p.mains[j]} marques={recusDe(p, j)} />
      {p.phase === 'main' && <p class="aide">Retiens tes objets et ne les montre à personne. Tu pourras revoir ta main pendant les échanges.</p>}
      <footer><Avancer onClick={() => faire(p.phase === 'main' ? mainVue : revenir)}>C’est vu</Avancer></footer>
    </Ecran>
  );
};

const Pioche = ({ p, faire, pause }) => {
  const { joueur: j, piochee } = p.vente;
  return (
    <Ecran p={p} pause={pause} classe="secret">
      <Titre>{p.joueurs[j]}, tu as pioché</Titre>
      <Objet carte={piochee} grand />
      <h2 class="sous">Le reste de ta main</h2>
      <Main cartes={p.mains[j].filter((c) => c !== piochee)} />
      <footer><Avancer onClick={() => faire((q) => piocheVue(q))}>C’est vu</Avancer></footer>
    </Ecran>
  );
};

/* ---------- La commande et les échanges ---------- */
const Revelation = ({ p, faire, pause }) => (
  <Ecran p={p} pause={pause} classe="revelation">
    <Titre>{p.departage ? `${enumerer(p.vendeurs.map((j) => p.joueurs[j]))} se départagent` : 'Un client arrive !'}</Titre>
    <Commande p={p} />
    <p>{p.joueurs[HOTE]} lit la commande à voix haute.{p.departage > 0 && ' Tout le monde peut échanger, mais seuls les ex-æquo peuvent vendre.'}</p>
    {p.numero > 0 && !p.departage && <p class="scores">{p.mode === 'cooperatif' ? `L’équipe a ${points(p.equipe)}.` : classement(p).slice(0, 3).map((l) => <span key={l.id}><i style={{ background: COULEURS[l.id] }} aria-hidden="true" />{l.nom} <b>{l.points}</b></span>)}</p>}
    <footer><Avancer onClick={() => faire(commencerEchanges)}>Commencer les échanges</Avancer></footer>
  </Ecran>
);

function Nouvelle({ p, voir }) {
  const i = p.info; if (!i) return null; const nom = (j) => p.joueurs[j];
  if (i.type === 'conclu') return <div class="nouvelle bonne" role="status"><p><b>Échange conclu</b> entre {nom(i.de)} et {nom(i.a)}.</p><button type="button" class="petit" onClick={() => voir(i.de)}>{nom(i.de)}, vois ce que tu as reçu</button></div>;
  return <p class="nouvelle" role="status">{i.type === 'refus' ? `${nom(i.a)} refuse l’échange de ${nom(i.de)}.` : `Vente refusée. ${nom(i.joueur)} ne peut plus vendre pendant cette commande.`}</p>;
}

const DEMANDES = {
  proposer: { titre: 'Qui propose un échange ?', faire: proposer, permis: () => true },
  vendre: { titre: 'Qui a dit « Vendu ! » ?', faire: vendre, permis: peutVendre },
  regarder: { titre: 'Qui veut revoir sa main ?', faire: regarder, permis: () => true }
};
function Echanges({ p, faire, pause }) {
  const [demande, setDemande] = useState(null); const fermer = () => setDemande(null); const d = DEMANDES[demande]; const possible = p.joueurs.some((_, j) => peutVendre(p, j));
  return (
    <Ecran p={p} pause={pause} classe="echanges">
      <Titre><span class="lu">Les échanges sont ouverts</span></Titre>
      <Commande p={p} />
      <Nouvelle p={p} voir={(j) => faire((q) => regarder(q, j))} />
      {!possible ? <p class="nouvelle" role="status">Plus personne ne peut vendre pendant cette commande.</p> : !p.info && <p class="aide">Marchandez à voix haute. Quand deux joueurs sont d’accord pour échanger, celui qui propose prend le téléphone.</p>}
      <div class="duo"><Bouton sorte="discret" onClick={() => setDemande('regarder')}>Revoir ma main</Bouton><Bouton sorte="discret" onClick={() => setDemande('personne')}>Personne ne peut vendre</Bouton></div>
      <footer><Avancer onClick={() => setDemande('proposer')}>Proposer un échange</Avancer><Avancer sorte="orange" inactif={!possible} onClick={() => setDemande('vendre')}>Vendu !</Avancer></footer>
      {d && <Feuille titre={d.titre} fermer={fermer}>
        <ul class="qui">{p.joueurs.map((nom, j) => { const ok = d.permis(p, j); return <li key={j}><button type="button" disabled={!ok} onClick={() => faire((q) => d.faire(q, j))}><Joueur id={j} nom={nom}>{!ok && <small>{p.refuses.includes(j) ? 'Vente déjà refusée pour cette commande' : 'Ne participe pas au départage'}</small>}</Joueur></button></li>; })}</ul>
      </Feuille>}
      {demande === 'personne' && <Feuille titre="Personne ne peut vendre ?" fermer={fermer}><p>La commande se termine sans vente, et personne ne marque de point.</p><Avancer onClick={() => faire((q) => personneNeVend(q))}>Terminer cette commande</Avancer><Bouton sorte="clair" onClick={fermer}>Continuer les échanges</Bouton></Feuille>}
    </Ecran>
  );
}

function Offre({ p, faire, pause }) {
  const { de } = p.echange; const [carte, setCarte] = useState(null); const [aQui, setAQui] = useState(false); useEffect(() => scrollTo(0, 0), [aQui]);
  if (aQui) return (
    <Ecran p={p} pause={pause} classe="secret">
      <Titre cle="qui">Cet objet, pour qui ?</Titre>
      <Objet carte={carte} />
      <ul class="qui">{autres(p, de).map((j) => <li key={j}><button type="button" onClick={() => faire((q) => offrir(q, carte, j))}><Joueur id={j} nom={p.joueurs[j]} /></button></li>)}</ul>
      <footer><Bouton sorte="clair" onClick={() => setAQui(false)}>Changer d’objet</Bouton></footer>
    </Ecran>
  );
  return (
    <Ecran p={p} pause={pause} classe="secret">
      <Titre cle="quoi">{p.joueurs[de]}, quel objet <span class="tenu">offres-tu ?</span></Titre>
      <Commande p={p} petite />
      <Main cartes={p.mains[de]} marques={recusDe(p, de)} choix={carte} choisir={setCarte} />
      <footer><Avancer inactif={carte === null} onClick={() => setAQui(true)}>{carte === null ? 'Choisis une carte' : 'Offrir cet objet'}</Avancer><Bouton sorte="discret" onClick={() => faire(revenir)}>Annuler l’échange</Bouton></footer>
    </Ecran>
  );
}

function Reponse({ p, faire, pause }) {
  const { de, a, carte } = p.echange; const [retour, setRetour] = useState(null);
  return (
    <Ecran p={p} pause={pause} classe="secret">
      <Titre>{p.joueurs[de]} t’offre</Titre>
      <Objet carte={carte} grand />
      <Commande p={p} petite />
      <h2 class="sous">Pour accepter, choisis ce que tu donnes en retour</h2>
      <Main cartes={p.mains[a]} marques={recusDe(p, a)} choix={retour} choisir={setRetour} />
      <footer><Avancer inactif={retour === null} onClick={() => faire((q) => accepter(q, retour))}>Accepter et donner</Avancer><Avancer sorte="clair" onClick={() => faire(refuser)}>Refuser</Avancer></footer>
    </Ecran>
  );
}

/* ---------- « Vendu ! » ---------- */
function Vente({ p, faire, pause }) {
  const j = p.vente.joueur; const recus = p.recus[j]; const [carte, setCarte] = useState(null);
  if (!recus.length) return (
    <Ecran p={p} pause={pause} classe="rien">
      <Titre>Tu n'as encore rien reçu en échange pendant cette commande</Titre>
      <p>Une vente sans échange n’est pas valable. Marchande d’abord avec un autre joueur.</p>
      <footer><Avancer onClick={() => faire(revenir)}>Revenir aux échanges</Avancer></footer>
    </Ecran>
  );
  return (
    <Ecran p={p} pause={pause} classe="secret">
      <Titre>{p.joueurs[j]}, quel objet <span class="tenu">vends-tu ?</span></Titre>
      <Commande p={p} petite />
      <Main cartes={recus.map((r) => r.carte)} marques={recusDe(p, j)} choix={carte} choisir={setCarte} />
      <p class="aide">Seuls les objets reçus en échange pendant cette commande peuvent être vendus.</p>
      <footer><Avancer sorte="orange" inactif={carte === null} onClick={() => faire((q) => poser(q, carte))}>{carte === null ? 'Choisis un objet' : 'Poser cet objet'}</Avancer><Bouton sorte="discret" onClick={() => faire(revenir)}>Annuler la vente</Bouton></footer>
    </Ecran>
  );
}

const Verdict = ({ p, faire, pause }) => {
  const { joueur, carte, de } = p.vente;
  return (
    <Ecran p={p} pause={pause} classe="verdict">
      <Titre>{p.joueurs[joueur]} vend</Titre>
      <Objet carte={carte} grand note={`Reçu de ${p.joueurs[de]} pendant cette commande`} />
      <Commande p={p} petite />
      <p><b>{p.joueurs[HOTE]}, à toi de vérifier.</b> Montre l’écran à tous. L’objet correspond-il à la commande ? En cas de doute, tranche avec bon sens.</p>
      <footer><Avancer onClick={() => faire((q) => juger(q, true))}>Vente valide</Avancer><Avancer sorte="clair" onClick={() => faire((q) => juger(q, false))}>Vente refusée</Avancer></footer>
    </Ecran>
  );
};

/* ---------- Fin de partie ---------- */
function Fin({ p, faire, pause, rejouer, accueil }) {
  const suite = <footer><Avancer onClick={rejouer}>Rejouer ensemble</Avancer><Bouton sorte="clair" onClick={accueil}>Retour à l’accueil</Bouton></footer>;
  if (p.mode === 'cooperatif') { const v = verdictBoutique(p.equipe); return (
    <main class="ecran fin gagne">{p.equipe >= 10 && <Confettis />}
      <div class="annonce"><Titre><span>{points(p.equipe)} pour l’équipe</span> <b class="grand boutique">{v[0].toUpperCase() + v.slice(1)}</b></Titre></div>
      <ul class="bareme"><li><b>12 points</b> boutique de rêve</li><li><b>10 points ou plus</b> boutique bien tenue</li><li><b>Sinon</b> la boutique doit encore travailler</li></ul>{suite}
    </main>
  ); }
  const tete = meneurs(p); const noms = enumerer(tete.map((j) => p.joueurs[j])); const total = points(p.points[tete[0]]);
  if (egalite(p)) return (
    <Ecran p={p} pause={pause} classe="fin">
      <div class="annonce"><Titre>Égalité en tête !</Titre><p>{noms} ont {total}.{p.departage > 0 && ' Personne n’a vendu pendant le départage.'}</p></div><Points p={p} />
      <footer><Avancer sorte="orange" onClick={() => faire((q) => departager(q))}>Jouer un départage</Avancer><Bouton sorte="clair" onClick={() => faire(partager)}>Partager la victoire</Bouton></footer>
    </Ecran>
  );
  return (
    <main class="ecran fin gagne"><Confettis />
      <div class="annonce"><Titre><Grand>{noms}</Grand> <span>{tete.length > 1 ? 'se partagent la victoire !' : 'gagne la partie !'}</span></Titre><p>{tete.length > 1 ? `${total} chacun.` : `${total}.`}</p></div>
      <Points p={p} />{suite}
    </main>
  );
}

const ECRANS = { main: MaMain, regard: MaMain, commande: Revelation, echanges: Echanges, offre: Offre, reponse: Reponse, vendu: Vente, verdict: Verdict, pioche: Pioche, fin: Fin };
export const Partie = (props) => { const E = props.p.phase.startsWith('passe-') ? Passe : ECRANS[props.p.phase]; return <E {...props} />; };
