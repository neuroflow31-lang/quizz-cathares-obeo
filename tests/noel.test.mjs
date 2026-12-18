import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const E = require('../noel-dans-le-monde/js/engine.js');
const D = require('../noel-dans-le-monde/js/data.js');
const Q = D.QUESTIONS;

test('Noël : 30 questions, 6 manches de 5, 3 propositions, une seule bonne réponse, 150 points', () => {
  assert.equal(Q.length, 30);
  assert.deepEqual([1, 2, 3, 4, 5, 6].map(n => Q.filter(q => q.manche === n).length), [5, 5, 5, 5, 5, 5]);
  assert.equal(Q.length * E.MATCH_MAX, 150);
  assert.deepEqual(D.MANCHES.map(m => m.title), ['Noël en Europe', 'Noël aux États-Unis et au Canada', 'Noël dans les pays nordiques', 'Noël en Asie et en Amérique latine',
    'Les traditions insolites à travers le monde', 'Les coutumes et repas traditionnels selon les pays']);
  Q.forEach((q, i) => {
    assert.equal(q.choices.length, 3, 'question ' + (i + 1)); assert.equal(new Set(q.choices).size, 3);
    assert.ok(['A', 'B', 'C'].includes(q.answer) && q.question && q.explain && q.country, 'question ' + (i + 1));
  });
});
test('Noël : bonnes réponses conformes au cahier des charges (textes inchangés ; positions 10 A / 10 B / 10 C)', () => {
  const good = ['Des chaussures ou des bottes bien nettoyées', 'Une brioche/gâteau de Noël aux fruits secs et au beurre', 'La Befana', 'Naples', 'À la veille de Noël, le 24 décembre',
    'À cause d’un numéro de téléphone imprimé par erreur dans une publicité', 'Mexique', 'La tourtière', 'Le 26 décembre', 'On s’embrasse',
    '13 décembre', 'Une chèvre', 'Une amande', 'Le sauna de Noël', '13',
    'Le poulet frit', 'Parol', 'Le voyage de Marie et Joseph cherchant un hébergement', 'En forme d’étoile', 'Parce que Noël y tombe en plein été austral',
    'Krampus', 'On la frappe avec des bâtons en chantant pour qu’elle « donne » des cadeaux', 'Offrir des livres et passer la soirée à lire', 'Pour le Fjøsnisse, esprit du folklore censé vivre dans la ferme', 'Il symbolise le comportement des enfants moins sages',
    'Un buffet de Noël composé de nombreux plats', 'Le jambon rôti', 'Pinnekjøtt, des côtes d’agneau salées et séchées', 'Panettone', 'Christmas pudding'];
  assert.deepEqual(Q.map(q => q.choices['ABC'.indexOf(q.answer)]), good);
  const c = {}; Q.forEach(q => { c[q.answer] = (c[q.answer] || 0) + 1; }); assert.deepEqual(c, { A: 10, B: 10, C: 10 });
});
test('Noël : l’étiquette de pays ne donne jamais la réponse', () => {
  const norm = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  Q.forEach((q, i) => assert.ok(!norm(q.country).includes(norm(q.choices['ABC'.indexOf(q.answer)])), 'question ' + (i + 1)));
});
test('Noël : 2 indices par question, sans la réponse ; barème 5 / 3 / 1', () => {
  const norm = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  Q.forEach((q, i) => {
    assert.ok(q.hint1 && q.hint2 && q.hint1 !== q.hint2, 'indices question ' + (i + 1));
    const good = norm(q.choices['ABC'.indexOf(q.answer)]);
    [q.hint1, q.hint2].forEach(hh => assert.ok(good.length < 4 || !norm(hh).includes(good), 'indice sans la réponse : question ' + (i + 1)));
  });
  const pts = n => { const m = E.fresh(); for (let k = 0; k < n; k++) assert.ok(E.useHint(m)); E.answer(m, 0, 0); return m.score; };
  assert.deepEqual([0, 1, 2].map(pts), [5, 3, 1]);
  const m = E.fresh(); E.useHint(m); E.useHint(m); assert.equal(E.useHint(m), false); E.answer(m, 1, 0); assert.equal(m.score, 0); assert.equal(E.useHint(m), false);
  assert.equal(E.appreciation(48), 'Beau tour du monde de Noël !'); assert.equal(E.appreciation(139), 'MAÎTRES DES NOËLS DU MONDE !');
});
test('Noël : +5 / 0, aucun double comptage ; appréciations finales', () => {
  const m = E.fresh(); assert.ok(E.answer(m, 2, 2)); assert.equal(m.score, 5); assert.equal(E.answer(m, 0, 2), false); assert.equal(m.score, 5);
  const w = E.fresh(); E.answer(w, 1, 2); assert.equal(w.score, 0); assert.equal(E.answer(E.fresh(), 3, 2), false);
  assert.deepEqual([0, 45, 50, 75, 80, 105, 110, 135, 140, 150].map(E.appreciation), ['Le voyage de Noël ne fait que commencer !', 'Le voyage de Noël ne fait que commencer !',
    'Beau tour du monde de Noël !', 'Beau tour du monde de Noël !', 'Grands connaisseurs des traditions !', 'Grands connaisseurs des traditions !',
    'Experts de Noël autour du monde !', 'Experts de Noël autour du monde !', 'MAÎTRES DES NOËLS DU MONDE !', 'MAÎTRES DES NOËLS DU MONDE !']);
});
test('Noël : 13 visuels installés et utilisés ; version autonome sans ressource externe', () => {
  const imgs = fs.readdirSync(path.join(root, 'noel-dans-le-monde/assets/images')).filter(f => f.endsWith('.jpg'));
  assert.equal(imgs.length, 13);
  const used = new Set([D.CONFIG.homeImage, D.CONFIG.finalImage].concat(D.MANCHES.map(m => m.image), Q.map(q => q.image)));
  used.forEach(f => assert.ok(imgs.includes(f), 'image présente : ' + f));
  assert.equal(new Set(Q.map(q => q.image).concat(D.MANCHES.map(m => m.image), [D.CONFIG.homeImage])).size, 13, 'les 13 visuels servent');
  Q.forEach((q, i) => { const n = parseInt(q.image, 10); assert.ok([2 * q.manche - 1, 2 * q.manche].includes(n) || (q.manche === 6 && n === 12), 'visuel de sa manche : question ' + (i + 1)); });
  const one = fs.readFileSync(path.join(root, 'noel-dans-le-monde/NOEL_DANS_LE_MONDE_OBEO_AUTONOME.html'), 'utf8');
  assert.ok(!/src="(js|css|assets)\//.test(one) && !/href="(css|assets)\//.test(one) && !/https?:\/\//.test(one.replace(/http:\/\/www\.w3\.org\/2000\/svg/g, '')));
  assert.equal((one.match(/"\d\d_[a-z_]+\.jpg":"data:image\/jpeg;base64,/g) || []).length, 13, '13 visuels intégrés');
  assert.ok(/obeo-noel-monde-v1/.test(one));
});
