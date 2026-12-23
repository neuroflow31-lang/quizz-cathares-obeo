/* Règles de « Décembre à travers le monde » (sans DOM : navigateur ET Node pour les tests).
   Une seule équipe : bonne réponse = 5 points (3 après l'indice 1, 1 après l'indice 2), mauvaise réponse = 0 point. 3 propositions A/B/C. 30 questions → 150 points. */
(function (root) {
  var MATCH_MAX = 5, CHOICES = 3;
  var POINTS = [5, 3, 1];   // points possibles selon le nombre d'indices utilisés (0, 1, 2)
  function fresh() { return { choice: null, status: 'playing', score: 0, hints: 0 }; }
  function potential(m) { return POINTS[Math.min(m.hints || 0, 2)]; }
  function useHint(m) { if (m.status !== 'playing' || (m.hints || 0) >= 2) return false; m.hints = (m.hints || 0) + 1; return true; }
  // valide la réponse choisie par le groupe ; une question jouée ne change plus (aucun double comptage)
  function answer(m, choice, correct) {
    if (m.status !== 'playing' || !(choice >= 0 && choice < CHOICES)) return false;
    m.choice = choice; m.status = 'done'; m.score = choice === correct ? potential(m) : 0;
    return true;
  }
  // appréciation finale (score sur 150 ; avec les indices il peut ne plus être multiple de 5 : paliers par intervalles)
  function appreciation(s) {
    if (s <= 45) return 'Le voyage à travers décembre commence !';
    if (s <= 75) return 'Beaux explorateurs des traditions !';
    if (s <= 105) return 'Très belle culture du monde !';
    if (s <= 135) return 'Experts des traditions de décembre !';
    return 'MAÎTRES DU TOUR DU MONDE DE DÉCEMBRE !';
  }
  var api = { MATCH_MAX: MATCH_MAX, CHOICES: CHOICES, POINTS: POINTS, fresh: fresh, potential: potential, useHint: useHint, answer: answer, appreciation: appreciation };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.DecembreEngine = api;
})(typeof window !== 'undefined' ? window : globalThis);
