/* Règles de « Comment on faisait avant ? » (sans DOM : navigateur ET Node pour les tests).
   Une seule équipe : bonne réponse = 5 points (3 après l'indice 1, 1 après l'indice 2), mauvaise réponse = 0 point. 4 propositions A/B/C/D. */
(function (root) {
  var MATCH_MAX = 5, CHOICES = 4;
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
  function appreciation(s) {
    if (s <= 30) return 'Le passé garde encore quelques secrets !';
    if (s <= 50) return 'De solides souvenirs et de belles découvertes !';
    if (s <= 70) return 'Experts du quotidien d’autrefois !';
    if (s <= 90) return 'Une remarquable culture des techniques anciennes !';
    return 'INCOLLABLES SUR LE MONDE D’AVANT !';
  }
  var api = { MATCH_MAX: MATCH_MAX, CHOICES: CHOICES, POINTS: POINTS, fresh: fresh, potential: potential, useHint: useHint, answer: answer, appreciation: appreciation };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.AvantEngine = api;
})(typeof window !== 'undefined' ? window : globalThis);
