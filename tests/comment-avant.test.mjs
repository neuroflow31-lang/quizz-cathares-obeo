import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const E = require('../comment-avant/js/engine.js');
const D = require('../comment-avant/js/data.js');
const Q = D.QUESTIONS;

test('Comment avant : 20 questions, 4 manches de 5, 4 propositions, une seule bonne réponse', () => {
  assert.equal(Q.length, 20);
  assert.deepEqual([1, 2, 3, 4].map(n => Q.filter(q => q.manche === n).length), [5, 5, 5, 5]);
  assert.equal(Q.length * E.MATCH_MAX, 100);
  Q.forEach((q, i) => {
    assert.equal(q.choices.length, 4, 'question ' + (i + 1)); assert.equal(new Set(q.choices).size, 4);
    assert.ok(['A', 'B', 'C', 'D'].includes(q.answer) && q.question && q.explain.length > 80 && q.title, 'question ' + (i + 1));
  });
});
test('Comment avant : bonnes réponses du contenu fourni (textes inchangés, positions rééquilibrées 5 A / 5 B / 5 C / 5 D)', () => {
  const good = ['Il provoquait une série d’interruptions électriques correspondant au chiffre', 'Pour brancher physiquement la ligne de l’appelant à celle du destinataire',
    'Une servait au chauffage des filaments des lampes et une autre fournissait une tension plus élevée aux plaques', 'Un bloc de glace placé dans un compartiment isolé',
    'Pour pouvoir chauffer un fer pendant que l’autre était utilisé', 'Envoyer un message par la poste pneumatique', 'Par air comprimé ou par aspiration dans les tubes',
    'La tarification dépendait souvent du nombre de mots transmis', 'Très peu de foyers et commerces étaient encore abonnés au téléphone', 'Parce qu’un seul appareil pouvait être partagé entre plusieurs personnes',
    'À faire circuler l’eau chaude et la lessive à travers le linge', 'Pour laisser circuler l’air tout en empêchant l’entrée des insectes', 'En suspendant une carte chiffrée visible depuis la rue',
    'Le duplicateur à alcool utilisait un transfert chimique depuis un original, tandis que la ronéo utilisait un stencil encré', 'Pour adapter la finesse de la mouture au mode de préparation',
    'Pour orienter correctement le cadran par rapport au nord', 'Un cycle thermochimique utilisant la chaleur pour faire circuler un fluide réfrigérant',
    'Pouvoir établir certaines communications sans intervention humaine au central', 'Les matériaux photosensibles réagissaient beaucoup plus lentement à la lumière',
    'Utiliser certains postes de radio alimentés par batteries'];
  assert.deepEqual(Q.map(q => q.choices['ABCD'.indexOf(q.answer)]), good);
  const c = {}; Q.forEach(q => { c[q.answer] = (c[q.answer] || 0) + 1; }); assert.deepEqual(c, { A: 5, B: 5, C: 5, D: 5 });
});
test('Comment avant : niveau 20 % accessible, 50 % intermédiaire, 30 % difficile ; finale plus difficile', () => {
  const n = k => Q.filter(q => q.niveau === k).length;
  assert.deepEqual([n('accessible'), n('intermédiaire'), n('difficile')], [4, 10, 6]);
  assert.ok(Q.filter(q => q.manche === 4 && q.niveau === 'difficile').length >= 4);
});
test('Comment avant : révélations, détails et « Vous vous en souvenez ? » (non notés, pas partout)', () => {
  assert.equal(Q.filter(q => q.explain).length, 20);
  const s = Q.filter(q => q.souvenir).length; assert.ok(s >= 5 && s <= 10, s + ' relances');
  // aucune révélation ne donne la réponse d'une question suivante
  assert.ok(!/pression|aspir/i.test(Q[5].explain + Q[5].detail), 'Q6 ne dévoile pas Q7');
  assert.ok(!/automati/i.test(Q[1].explain + Q[1].detail), 'Q2 ne dévoile pas Q18');
});
test('Comment avant : 2 indices par question, sans la réponse ; barème 5 / 3 / 1', () => {
  const norm = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  Q.forEach((q, i) => {
    assert.ok(q.hint1 && q.hint2 && q.hint1 !== q.hint2, 'indices question ' + (i + 1));
    [q.hint1, q.hint2].forEach(hh => assert.ok(!norm(hh).includes(norm(q.choices['ABCD'.indexOf(q.answer)])), 'indice sans la réponse : question ' + (i + 1)));
  });
  const pts = n => { const m = E.fresh(); for (let k = 0; k < n; k++) assert.ok(E.useHint(m)); E.answer(m, 0, 0); return m.score; };
  assert.deepEqual([0, 1, 2].map(pts), [5, 3, 1]);
  const m = E.fresh(); E.useHint(m); E.useHint(m); assert.equal(E.useHint(m), false); E.answer(m, 1, 0); assert.equal(m.score, 0); assert.equal(E.useHint(m), false);
});
test('Comment avant : bonne réponse 5, mauvaise 0, aucun double comptage ; appréciations', () => {
  const m = E.fresh(); assert.ok(E.answer(m, 3, 3)); assert.equal(m.score, 5); assert.equal(E.answer(m, 0, 3), false); assert.equal(m.score, 5);
  const w = E.fresh(); E.answer(w, 1, 3); assert.equal(w.score, 0); assert.equal(E.answer(E.fresh(), 4, 3), false);
  assert.deepEqual([0, 30, 31, 50, 51, 70, 71, 90, 91, 100].map(E.appreciation), ['Le passé garde encore quelques secrets !', 'Le passé garde encore quelques secrets !',
    'De solides souvenirs et de belles découvertes !', 'De solides souvenirs et de belles découvertes !', 'Experts du quotidien d’autrefois !', 'Experts du quotidien d’autrefois !',
    'Une remarquable culture des techniques anciennes !', 'Une remarquable culture des techniques anciennes !', 'INCOLLABLES SUR LE MONDE D’AVANT !', 'INCOLLABLES SUR LE MONDE D’AVANT !']);
});
test('Comment avant : 20 images q01…q20 (16:9), 8 floutées avant validation ; version autonome sans ressource externe', () => {
  for (let n = 1; n <= 20; n++) { const b = fs.readFileSync(path.join(root, 'comment-avant/assets/images', 'q' + String(n).padStart(2, '0') + '.jpg')); assert.ok(b[0] === 0xff && b[1] === 0xd8, 'JPEG q' + n); }
  assert.deepEqual(Q.map((q, i) => q.imageAfter ? i + 1 : 0).filter(Boolean), [2, 3, 4, 5, 6, 13, 17, 20]);
  const one = fs.readFileSync(path.join(root, 'comment-avant/COMMENT_ON_FAISAIT_AVANT_OBEO_AUTONOME.html'), 'utf8');
  assert.ok(!/src="(js|css|assets)\//.test(one) && !/href="(css|assets)\//.test(one) && !/https?:\/\//.test(one.replace(/http:\/\/www\.w3\.org\/2000\/svg/g, '')));
  assert.ok(/obeo-comment-avant-v1/.test(one));
  assert.equal((one.match(/"q\d\d":"data:image\/jpeg;base64,/g) || []).length, 20, '20 images intégrées');
});
