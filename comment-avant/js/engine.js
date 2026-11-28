/* Règles de « Comment on faisait avant ? » (sans DOM : navigateur ET Node pour les tests).
   Une seule équipe : bonne réponse = 5 points, mauvaise réponse = 0 point. 4 propositions A/B/C/D. */
(function (root) {
  var MATCH_MAX = 5, CHOICES = 4;
  function fresh() { return { choice: null, status: 'playing', score: 0 }; }
  // valide la réponse choisie par le groupe ; une question jouée ne change plus (aucun double comptage)
  function answer(m, choice, correct) {
    if (m.status !== 'playing' || !(choice >= 0 && choice < CHOICES)) return false;
    m.choice = choice; m.status = 'done'; m.score = choice === correct ? MATCH_MAX : 0;
    return true;
  }
  function appreciation(s) {
    if (s <= 30) return 'Le passé garde encore quelques secrets !';
    if (s <= 50) return 'De solides souvenirs et de belles découvertes !';
    if (s <= 70) return 'Experts du quotidien d’autrefois !';
    if (s <= 90) return 'Une remarquable culture des techniques anciennes !';
    return 'INCOLLABLES SUR LE MONDE D’AVANT !';
  }
  var api = { MATCH_MAX: MATCH_MAX, CHOICES: CHOICES, fresh: fresh, answer: answer, appreciation: appreciation };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.AvantEngine = api;
})(typeof window !== 'undefined' ? window : globalThis);
