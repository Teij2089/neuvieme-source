// Relit le PDF fabriqué et compare chaque page aux textes du jeu.   node verifier.mjs   (il faut pdfinfo et pdftotext, du paquet poppler)
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { ICI, objets, commandes, regles, guide } from './textes.mjs';

const PDF = path.join(ICI, 'Qui-en-veut-kit-a-imprimer.pdf');
const infos = execFileSync('pdfinfo', ['-f', '1', '-l', '99', PDF], { encoding: 'utf8' });
const net = (t) => t.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').replace(/ ([.,])/g, '$1').trim();
const compact = (t) => net(t).replace(/[\s•]/g, '');
const pages = execFileSync('pdftotext', ['-raw', PDF, '-'], { encoding: 'utf8' }).split('\f').slice(0, -1);
let fautes = 0; const verifier = (ok, quoi) => { console.log(`${ok ? 'ok   ' : 'FAUX '} ${quoi}`); if (!ok) fautes++; };

verifier(/^Pages:\s+20$/m.test(infos) && pages.length === 20, '20 pages exactement');
verifier((infos.match(/size:\s+59[45](\.\d+)? x 84[12](\.\d+)? pts/g) || []).length === 20, 'toutes en A4 portrait');
const contient = (n, textes) => { const p = compact(pages[n - 1]); return textes.filter((t) => !p.includes(compact(t))); };
// Un texte de liste est découpé en morceaux : les numéros et les puces sont ajoutés par la mise en page.
const morceaux = (h) => h.split(/<\/?(?:p|li|ol|ul|h3|section|b)[^>]*>/).map(net).filter((x) => /\p{L}/u.test(x));
const texte = (n, quoi, l) => { const m = contient(n, l); verifier(!m.length, `page ${n} : ${quoi}${m.length ? ` ; manque ${JSON.stringify(m)}` : ''}`); };
const sections = (l) => l.flatMap((s) => [s.titre, ...morceaux(s.corps)]);
texte(1, 'couverture', ['Qui en veut ?', "Le jeu où l'on chine, marchande et revend.", '3 à 10 joueurs — dès 8 ans — 15 à 20 minutes', 'Kit à imprimer']);
texte(2, 'règles, début', [...morceaux(regles.intro), ...sections(regles.sections.slice(0, 5))]);
texte(3, 'règles, fin', sections(regles.sections.slice(5)));
texte(4, 'guide de l’hôte', [...morceaux(guide.intro), ...sections(guide.sections)]);
const cartes = (debut, liste, mot) => { for (let i = 0; i < liste.length; i += 6) { const n = debut + i / 6; verifier(compact(pages[n - 1]) === compact(liste.slice(i, i + 6).map((t) => mot + t).join('')), `page ${n} : ${mot} ${i + 1} à ${i + 6}, dans l’ordre, rien d’autre`); } };
cartes(5, objets, 'OBJET'); cartes(15, commandes, 'COMMANDE');
texte(19, 'feuille de score', [...Array.from({ length: 10 }, (_, i) => `Commande ${i + 1}`), 'Total']);
texte(20, 'mémo', ['L’hôte lit la commande.', 'On marchande : un objet contre un objet.', 'Tu reçois le bon objet dans un échange ? Crie « Vendu ! »', 'Vente valide = 2 points, tu pioches.', 'L’hôte tranche les doutes.', 'Une vente sans échange ne compte pas']);
verifier(!/téléphone|écran|smartphone/i.test(pages.join('')), 'aucune mention du téléphone ni d’un écran');
console.log(fautes ? `${fautes} problème(s)` : 'Tout est bon.'); process.exit(fautes ? 1 : 0);
