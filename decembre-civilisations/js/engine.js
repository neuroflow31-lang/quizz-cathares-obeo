/* Règles de « Décembre à travers le monde » (sans DOM : navigateur ET Node pour les tests).
   Une seule équipe : bonne réponse = 5 points, mauvaise réponse = 0 point. 3 propositions A/B/C. 30 questions → 150 points. */
(function (root) {
  var MATCH_MAX = 5, CHOICES = 3;
  function fresh() { return { choice: null, status: 'playing', score: 0 }; }
  // valide la réponse choisie par le groupe ; une question jouée ne change plus (aucun double comptage)
  function answer(m, choice, correct) {
    if (m.status !== 'playing' || !(choice >= 0 && choice < CHOICES)) return false;
    m.choice = choice; m.status = 'done'; m.score = choice === correct ? MATCH_MAX : 0;
    return true;
  }
  // appréciation finale (score sur 150)
  function appreciation(s) {
    if (s <= 45) return 'Le voyage à travers décembre commence !';
    if (s <= 75) return 'Beaux explorateurs des traditions !';
    if (s <= 105) return 'Très belle culture du monde !';
    if (s <= 135) return 'Experts des traditions de décembre !';
    return 'MAÎTRES DU TOUR DU MONDE DE DÉCEMBRE !';
  }
  var api = { MATCH_MAX: MATCH_MAX, CHOICES: CHOICES, fresh: fresh, answer: answer, appreciation: appreciation };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.DecembreEngine = api;
})(typeof window !== 'undefined' ? window : globalThis);
