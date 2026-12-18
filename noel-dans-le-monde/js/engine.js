/* Règles de « Noël dans le monde » (sans DOM : navigateur ET Node pour les tests).
   Une seule équipe : bonne réponse = 5 points, mauvaise réponse = 0 point. 3 propositions A/B/C. */
(function (root) {
  var MATCH_MAX = 5, CHOICES = 3;
  function fresh() { return { choice: null, status: 'playing', score: 0 }; }
  // valide la réponse choisie par le groupe ; une question jouée ne change plus (aucun double comptage)
  function answer(m, choice, correct) {
    if (m.status !== 'playing' || !(choice >= 0 && choice < CHOICES)) return false;
    m.choice = choice; m.status = 'done'; m.score = choice === correct ? MATCH_MAX : 0;
    return true;
  }
  // appréciation finale (score sur 150, toujours multiple de 5)
  function appreciation(s) {
    if (s <= 45) return 'Le voyage de Noël ne fait que commencer !';
    if (s <= 75) return 'Beau tour du monde de Noël !';
    if (s <= 105) return 'Grands connaisseurs des traditions !';
    if (s <= 135) return 'Experts de Noël autour du monde !';
    return 'MAÎTRES DES NOËLS DU MONDE !';
  }
  var api = { MATCH_MAX: MATCH_MAX, CHOICES: CHOICES, fresh: fresh, answer: answer, appreciation: appreciation };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.NoelEngine = api;
})(typeof window !== 'undefined' ? window : globalThis);
