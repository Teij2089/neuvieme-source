// LES PILOTES FANTÔMES du mode solo. Une course en tire au sort un de chaque tempérament.
//   nom          : 14 lettres au plus
//   temperament  : 'sage', 'malin' ou 'fonceur' (voir TEMPERAMENTS)
export const FANTOMES_CONNUS = [
  { nom: 'Mamie Klaxon', temperament: 'sage' },
  { nom: 'Klaus Zen', temperament: 'sage' },
  { nom: 'Tonton Diesel', temperament: 'sage' },
  { nom: 'Miss Apex', temperament: 'malin' },
  { nom: 'Kenji Minuit', temperament: 'malin' },
  { nom: 'Docteur Cric', temperament: 'malin' },
  { nom: 'Dédé Dérapage', temperament: 'fonceur' },
  { nom: 'Lola Turbo', temperament: 'fonceur' },
  { nom: 'Yuki l’Éclair', temperament: 'fonceur' }
];

// Leur façon de conduire :
//   risque    : ils attaquent quand le risque de sortie ne dépasse pas ce nombre
//   turbo     : chances sur 100 d'allumer un turbo quand la route s'y prête
//   raccourci : chances sur 100 de tenter un raccourci
//   drift     : chances sur 100 de tenter un Drift dans une épingle
export const TEMPERAMENTS = {
  sage: { risque: 12, turbo: 50, raccourci: 20, drift: 0 },
  malin: { risque: 25, turbo: 70, raccourci: 60, drift: 15 },
  fonceur: { risque: 38, turbo: 60, raccourci: 90, drift: 45 }
};
