// "Build" : vérifie les données puis copie l'application statique dans dist/ (aucune dépendance).
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const { QUESTIONS, ROUNDS, PHOTOS } = require(path.join(root, 'js/questions.js'));
let errors = 0;
const fail = (m) => { console.error('✗ ' + m); errors++; };
if (QUESTIONS.length !== 25) fail('25 épreuves attendues, trouvé ' + QUESTIONS.length);
const per = ROUNDS.map((_, r) => QUESTIONS.filter(q => q.round === r).length);
if (per.join() !== '8,5,7,5') fail('répartition attendue 8,5,7,5 — trouvé ' + per.join());
QUESTIONS.forEach((q, i) => {
  const n = q.kind === 'tf' ? 2 : 3;
  if (q.answers.length !== n) fail(`Q${i + 1}: ${n} réponses attendues`);
  if (!(q.correct >= 0 && q.correct < n)) fail(`Q${i + 1}: bonne réponse invalide`);
  if (!PHOTOS[q.photo]) fail(`Q${i + 1}: photo inconnue « ${q.photo} »`);
});
Object.entries(PHOTOS).forEach(([k, p]) => { if (!fs.existsSync(path.join(root, decodeURIComponent(p.src)))) fail(`Image manquante : ${p.src} (${k})`); });
if (errors) process.exit(1);
const dist = path.join(root, 'dist');
fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });
for (const f of ['index.html', 'css', 'js', 'assets']) fs.cpSync(path.join(root, f), path.join(dist, f), { recursive: true });
// Quiz « La France » (dossier autonome) : validation de la structure puis copie
const fr = require(path.join(root, 'france/js/model.js')).build(require(path.join(root, 'france/js/quiz-data.js')));
fr.errors.forEach((e) => fail('France : ' + e));
if (fr.questions.length !== 40) fail('France : 40 épreuves attendues');
if (errors) process.exit(1);
fs.cpSync(path.join(root, 'france'), path.join(dist, 'france'), { recursive: true });
console.log(`✓ France : ${fr.questions.length} épreuves, ${fr.chapters.length} chapitres${fr.placeholders ? ' (' + fr.placeholders + ' à remplacer)' : ''} — copié dans dist/france/`);
// Quiz « Le monde animal » (dossier autonome)
const an = require(path.join(root, 'animaux/js/model.js')).build(require(path.join(root, 'animaux/js/quiz-data.js')));
an.errors.forEach((e) => fail('Animaux : ' + e));
if (an.questions.length !== 36) fail('Animaux : 36 questions attendues');
if (errors) process.exit(1);
fs.cpSync(path.join(root, 'animaux'), path.join(dist, 'animaux'), { recursive: true });
console.log(`✓ Animaux : ${an.questions.length} questions, ${an.chapters.length} manches${an.placeholders ? ' (' + an.placeholders + ' à remplacer)' : ''} — copié dans dist/animaux/`);
// Quiz « Expressions françaises » (dossier autonome)
const ex = require(path.join(root, 'expressions/js/model.js')).build(require(path.join(root, 'expressions/js/quiz-data.js')));
ex.errors.forEach((e) => fail('Expressions : ' + e));
if (ex.questions.length !== 36) fail('Expressions : 36 questions attendues');
if (ex.questions.reduce((s, q) => s + q.points, 0) !== 42) fail('Expressions : score maximal 42 attendu');
if (errors) process.exit(1);
fs.cpSync(path.join(root, 'expressions'), path.join(dist, 'expressions'), { recursive: true });
console.log(`✓ Expressions : ${ex.questions.length} questions, ${ex.chapters.length} manches${ex.placeholders ? ' (' + ex.placeholders + ' à remplacer)' : ''} — copié dans dist/expressions/`);
// Jeu « Le Grand Pendu OBEO » (dossier autonome)
const P = require(path.join(root, 'pendu/js/data.js')), PE = require(path.join(root, 'pendu/js/engine.js'));
if (P.MATCHS.length !== 20) fail('Pendu : 20 matchs attendus');
if ([1, 2, 3, 4].some((n) => P.MATCHS.filter((m) => m.manche === n).length !== 5)) fail('Pendu : 4 manches de 5 matchs attendues');
P.MATCHS.forEach((m, i) => { if (!m.word || !m.hint1 || !m.hint2 || !m.anecdote || !m.context) fail('Pendu : match ' + (i + 1) + ' incomplet');
  if ([m.hint1, m.hint2].some((h) => PE.norm(h).includes(PE.norm(m.word)))) fail('Pendu : un indice du match ' + (i + 1) + ' contient le mot'); });
if (errors) process.exit(1);
fs.cpSync(path.join(root, 'pendu'), path.join(dist, 'pendu'), { recursive: true });
console.log(`✓ Pendu : ${P.MATCHS.length} matchs, 4 manches — copié dans dist/pendu/`);
// Jeu « Le Grand Jeu des Rébus OBEO » (dossier autonome)
const RB = require(path.join(root, 'rebus/js/data.js'));
if (RB.REBUS.length !== 20) fail('Rébus : 20 rébus attendus');
if ([1, 2, 3, 4].some((n) => RB.REBUS.filter((r) => r.manche === n).length !== 5)) fail('Rébus : 4 manches de 5 attendues');
RB.REBUS.forEach((r, i) => { if (!r.answer || !r.visual || !r.hint1 || !r.hint2 || !r.explain) fail('Rébus ' + (i + 1) + ' incomplet'); });
if (errors) process.exit(1);
fs.cpSync(path.join(root, 'rebus'), path.join(dist, 'rebus'), { recursive: true });
console.log(`✓ Rébus : ${RB.REBUS.length} rébus, 4 manches — copié dans dist/rebus/`);
// Jeu « Les jeux de votre enfance » (dossier autonome)
const EN = require(path.join(root, 'enfance/js/data.js'));
if (EN.DEFIS.length !== 20) fail('Enfance : 20 défis attendus');
if ([1, 2, 3, 4].some((n) => EN.DEFIS.filter((d) => d.manche === n).length !== 5)) fail('Enfance : 4 manches de 5 attendues');
EN.DEFIS.forEach((d, i) => { if (d.choices.length !== 3 || !['A', 'B', 'C'].includes(d.answer) || !d.explain) fail('Enfance : défi ' + (i + 1) + ' incomplet'); });
if (errors) process.exit(1);
fs.cpSync(path.join(root, 'enfance'), path.join(dist, 'enfance'), { recursive: true });
console.log(`✓ Enfance : ${EN.DEFIS.length} défis, 4 manches — copié dans dist/enfance/`);
// Quiz « Comment on faisait avant ? » (dossier autonome)
const CA = require(path.join(root, 'comment-avant/js/data.js'));
if (CA.QUESTIONS.length !== 20) fail('Comment avant : 20 questions attendues');
if ([1, 2, 3, 4].some((n) => CA.QUESTIONS.filter((q) => q.manche === n).length !== 5)) fail('Comment avant : 4 manches de 5 attendues');
CA.QUESTIONS.forEach((q, i) => { if (q.choices.length !== 4 || !['A', 'B', 'C', 'D'].includes(q.answer) || !q.explain) fail('Comment avant : question ' + (i + 1) + ' incomplète'); });
if (errors) process.exit(1);
fs.cpSync(path.join(root, 'comment-avant'), path.join(dist, 'comment-avant'), { recursive: true });
console.log(`✓ Comment avant : ${CA.QUESTIONS.length} questions, 4 manches — copié dans dist/comment-avant/`);
// Quiz « Noël dans le monde » (dossier autonome)
const NO = require(path.join(root, 'noel-dans-le-monde/js/data.js'));
if (NO.QUESTIONS.length !== 30) fail('Noël : 30 questions attendues');
if ([1, 2, 3, 4, 5, 6].some((n) => NO.QUESTIONS.filter((q) => q.manche === n).length !== 5)) fail('Noël : 6 manches de 5 attendues');
NO.QUESTIONS.forEach((q, i) => { if (q.choices.length !== 3 || !['A', 'B', 'C'].includes(q.answer) || !q.explain) fail('Noël : question ' + (i + 1) + ' incomplète');
  if (!fs.existsSync(path.join(root, 'noel-dans-le-monde/assets/images', q.image))) fail('Noël : visuel manquant ' + q.image); });
if (errors) process.exit(1);
fs.cpSync(path.join(root, 'noel-dans-le-monde'), path.join(dist, 'noel-dans-le-monde'), { recursive: true });
console.log(`✓ Noël : ${NO.QUESTIONS.length} questions, 6 manches — copié dans dist/noel-dans-le-monde/`);
// Quiz « Décembre à travers le monde » (dossier autonome)
const DC = require(path.join(root, 'decembre-civilisations/js/data.js'));
if (DC.QUESTIONS.length !== 30) fail('Décembre : 30 questions attendues');
if ([1, 2, 3, 4, 5, 6].some((n) => DC.QUESTIONS.filter((q) => q.manche === n).length !== 5)) fail('Décembre : 6 manches de 5 attendues');
DC.QUESTIONS.forEach((q, i) => { if (q.choices.length !== 3 || !['A', 'B', 'C'].includes(q.answer) || !q.explain || !q.theme || !q.nature) fail('Décembre : question ' + (i + 1) + ' incomplète');
  if (!fs.existsSync(path.join(root, 'decembre-civilisations/assets/images', q.image))) fail('Décembre : visuel manquant ' + q.image); });
if (errors) process.exit(1);
fs.cpSync(path.join(root, 'decembre-civilisations'), path.join(dist, 'decembre-civilisations'), { recursive: true });
console.log(`✓ Décembre : ${DC.QUESTIONS.length} questions, 6 manches — copié dans dist/decembre-civilisations/`);
console.log(`✓ Données valides (${QUESTIONS.length} épreuves, manches ${per.join('+')}) — application copiée dans dist/`);
