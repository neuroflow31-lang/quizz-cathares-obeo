import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const E = require('../decembre-civilisations/js/engine.js');
const D = require('../decembre-civilisations/js/data.js');
const Q = D.QUESTIONS;
const norm = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

test('Décembre : 30 questions, 6 manches de 5, 3 propositions, une seule bonne réponse, 150 points', () => {
  assert.equal(D.CONFIG.title, 'DÉCEMBRE À TRAVERS LE MONDE');
  assert.equal(D.CONFIG.subtitle, 'Fêtes, lumières, traditions et cultures');
  assert.equal(Q.length, 30);
  assert.equal(D.MANCHES.length, 6);
  assert.deepEqual([1, 2, 3, 4, 5, 6].map(n => Q.filter(q => q.manche === n).length), [5, 5, 5, 5, 5, 5]);
  Q.forEach((q, i) => assert.equal(q.manche, Math.floor(i / 5) + 1, 'ordre des manches : question ' + (i + 1)));
  assert.equal(Q.length * E.MATCH_MAX, 150);
  Q.forEach((q, i) => {
    assert.equal(q.choices.length, 3, 'question ' + (i + 1)); assert.equal(new Set(q.choices).size, 3);
    assert.ok(['A', 'B', 'C'].includes(q.answer) && q.question && q.explain && q.theme && q.nature, 'question ' + (i + 1));
  });
});
test('Décembre : bonnes réponses conformes au cahier des charges (textes inchangés ; positions 10 A / 10 B / 10 C)', () => {
  const good = ['Le jour où la durée de lumière est la plus courte', '4', '13 décembre', '8', 'L’éveil de Siddhartha Gautama',
    'La redédicace du Second Temple de Jérusalem', '7', 'Du 16 au 24 décembre', 'Les rues et maisons sont éclairées par de nombreuses bougies et lanternes', 'Des chaussures ou bottes nettoyées',
    'La chèvre', '13', 'Le sauna', 'Une pâtisserie de Noël aux fruits secs', 'Naples',
    'Omisoka', 'Des nouilles soba', 'Parol', 'Au solstice d’hiver', 'Parce que décembre y correspond à l’été',
    '1966', 'Mexique', '26 décembre', 'La tourtière', 'Une étoile',
    'Safran', 'Des galettes de pommes de terre', 'Milan', 'Christmas pudding', 'Elles utilisent toutes la lumière comme symbole important'];
  assert.deepEqual(Q.map(q => q.choices['ABC'.indexOf(q.answer)]), good);
  const c = {}; Q.forEach(q => { c[q.answer] = (c[q.answer] || 0) + 1; }); assert.deepEqual(c, { A: 10, B: 10, C: 10 });
});
test('Décembre : l’étiquette de thème et la question ne donnent jamais la réponse', () => {
  Q.forEach((q, i) => {
    const g = norm(q.choices['ABC'.indexOf(q.answer)]);
    assert.ok(!norm(q.theme).includes(g), 'thème : question ' + (i + 1));
  });
});
test('Décembre : précisions exigées (Hanoucca, Bodhi Day, croyance ≠ fait)', () => {
  assert.match(Q[3].explain, /calendrier hébraïque/); assert.match(Q[3].explain, /novembre ou en décembre/);
  assert.match(Q[4].explain, /Selon les traditions bouddhistes.*peut varier/); assert.match(Q[4].explain, /8 décembre/); assert.match(Q[4].explain, /mahayana/);
  assert.match(Q[0].nature, /Fait astronomique/); assert.match(Q[3].nature, /religieuse/); assert.match(Q[6].nature, /culturelle/);
});
test('Décembre : 2 indices par question, sans la réponse ; barème 5 / 3 / 1', () => {
  Q.forEach((q, i) => {
    assert.ok(q.hint1 && q.hint2 && q.hint1 !== q.hint2, 'indices question ' + (i + 1));
    const good = norm(q.choices['ABC'.indexOf(q.answer)]);
    [q.hint1, q.hint2].forEach(hh => assert.ok(good.length < 4 || !norm(hh).includes(good), 'indice sans la réponse : question ' + (i + 1)));
  });
  const pts = n => { const m = E.fresh(); for (let k = 0; k < n; k++) assert.ok(E.useHint(m)); E.answer(m, 0, 0); return m.score; };
  assert.deepEqual([0, 1, 2].map(pts), [5, 3, 1]);
  const m = E.fresh(); E.useHint(m); E.useHint(m); assert.equal(E.useHint(m), false); E.answer(m, 1, 0); assert.equal(m.score, 0); assert.equal(E.useHint(m), false);
  assert.equal(E.appreciation(48), 'Beaux explorateurs des traditions !'); assert.equal(E.appreciation(139), 'MAÎTRES DU TOUR DU MONDE DE DÉCEMBRE !');
});
test('Décembre : +5 / 0, aucun double comptage ; appréciations finales', () => {
  const m = E.fresh(); assert.ok(E.answer(m, 2, 2)); assert.equal(m.score, 5); assert.equal(E.answer(m, 0, 2), false); assert.equal(m.score, 5);
  const w = E.fresh(); E.answer(w, 1, 2); assert.equal(w.score, 0); assert.equal(E.answer(E.fresh(), 3, 2), false);
  [0, 45, 50, 75, 80, 105, 110, 135, 140, 150].forEach(s => assert.ok(E.appreciation(s)));
  assert.deepEqual([0, 45, 50, 75, 80, 105, 110, 135, 140, 150].map(E.appreciation), ['Le voyage à travers décembre commence !', 'Le voyage à travers décembre commence !',
    'Beaux explorateurs des traditions !', 'Beaux explorateurs des traditions !', 'Très belle culture du monde !', 'Très belle culture du monde !',
    'Experts des traditions de décembre !', 'Experts des traditions de décembre !', 'MAÎTRES DU TOUR DU MONDE DE DÉCEMBRE !', 'MAÎTRES DU TOUR DU MONDE DE DÉCEMBRE !']);
  assert.deepEqual(D.MANCHES.map(m => m.title), ['Décembre, le ciel et la lumière', 'Fêtes, calendriers et croyances', 'Europe et pays nordiques', 'Asie et Pacifique', 'Amériques, diaspora et cultures', 'Repas, symboles et traditions de table']);
  assert.equal(D.CONFIG.thanks, 'Un même mois, des dizaines de façons de célébrer, de transmettre et de se rassembler.');
});
test('Décembre : visuels installés et utilisés ; version autonome sans ressource externe, images en base64', () => {
  const imgs = fs.readdirSync(path.join(root, 'decembre-civilisations/assets/images')).filter(f => f.endsWith('.jpg'));
  assert.equal(imgs.length, 13);
  for (let n = 0; n <= 12; n++) assert.ok(imgs.some(f => f.startsWith(String(n).padStart(2, '0') + '_')), 'image du ZIP n° ' + n);
  const used = new Set([D.CONFIG.homeImage, D.CONFIG.finalImage].concat(D.MANCHES.map(m => m.image), Q.map(q => q.image), Q.filter(q => q.imageAfter).map(q => q.imageBefore)));
  Q.forEach((q, i) => { if (q.imageAfter) assert.ok(q.imageBefore && q.imageBefore !== q.image, 'image neutre avant validation : question ' + (i + 1)); });
  used.forEach(f => assert.ok(imgs.includes(f), 'image présente : ' + f));
  assert.equal(used.size, 13, 'les 13 visuels du ZIP servent');
  const one = fs.readFileSync(path.join(root, 'decembre-civilisations/DECEMBRE_CIVILISATIONS_OBEO_AUTONOME.html'), 'utf8');
  assert.ok(!/src="(js|css|assets)\//.test(one) && !/href="(css|assets)\//.test(one) && !/https?:\/\//.test(one.replace(/http:\/\/www\.w3\.org\/2000\/svg/g, '')));
  assert.ok(!/@import|url\(\s*['"]?(?!data:)[a-z]/i.test(one.match(/<style>[\s\S]*?<\/style>/)[0]), 'aucune police ni ressource CSS externe');
  assert.equal((one.match(/"[0-9a-z_]+\.jpg":"data:image\/jpeg;base64,/g) || []).length, 13, '13 visuels intégrés');
  assert.ok(/obeo-decembre-civilisations-v1/.test(one));
});
