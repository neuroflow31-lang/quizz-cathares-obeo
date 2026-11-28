/* ====================================================================================
   « COMMENT ON FAISAIT AVANT ? » — CONTENU (le seul fichier à modifier pour le contenu)
   4 manches × 5 questions · 4 propositions A/B/C/D · bonne réponse = 5 points
   Images : assets/images/q01.jpg … q20.jpg (16:9). Absente → décor OBEO provisoire.
   explain = ⚙️ Comment ça fonctionnait vraiment ? · detail = ✨ Le détail étonnant (facultatif)
   souvenir = 🗣️ Vous vous en souvenez ? (facultatif, jamais noté) · situation : texte affiché avant la question
   hint1 / hint2 : indices (facultatifs pour le groupe) — sans indice 5 points, après l’indice 1 : 3 points, après l’indice 2 : 1 point
   niveau : 'accessible' | 'intermédiaire' | 'difficile'
   Ordre des propositions : rééquilibré (5 bonnes réponses en A, B, C et D) avec ordonner(),
   sans changer aucun texte — la lettre d'origine du contenu fourni est indiquée en commentaire.
   imageAfter : true si l'image montre la réponse → image floutée avant validation, nette à la révélation.
   ==================================================================================== */
(function (root) {
  // place la bonne réponse (d'abord en position `from`) en position `to`, les autres gardent leur ordre
  function ordonner(choices, from, to) {
    var L = 'ABCD', good = choices[L.indexOf(from)];
    var rest = choices.filter(function (c, i) { return i !== L.indexOf(from); });
    rest.splice(L.indexOf(to), 0, good);
    return rest;
  }

  var CONFIG = {
    title: 'COMMENT ON FAISAIT AVANT ?',
    subtitle: 'Les techniques, objets et astuces du quotidien d’autrefois',
    tagline: '4 manches · 20 questions · 100 points possibles · 1 seule équipe',
    venue: 'OBEO Toulouse Guillaumet',
    imagesDir: 'assets/images/',
    thanks: 'Vous connaissiez les objets. Maintenant, vous savez aussi comment ils fonctionnaient.'
  };

  var MANCHES = [
    { no: 1, title: 'Les mécanismes qu’on utilisait sans les connaître' },
    { no: 2, title: 'Envoyer un message avant Internet' },
    { no: 3, title: 'Les ingénieuses solutions du quotidien' },
    { no: 4, title: 'Les experts du quotidien d’autrefois', finale: true }
  ];

  var QUESTIONS = [
    // ---------------- MANCHE 1 — LES MÉCANISMES QU’ON UTILISAIT SANS LES CONNAÎTRE ----------------
    { manche: 1, niveau: 'intermédiaire', title: 'Le téléphone à cadran',
      question: 'Lorsque l’on composait un numéro sur un téléphone à cadran, que faisait réellement le cadran sur la ligne téléphonique ?',
      // contenu fourni : bonne réponse B
      choices: ordonner(['Il envoyait une fréquence sonore différente pour chaque chiffre', 'Il provoquait une série d’interruptions électriques correspondant au chiffre',
        'Il envoyait directement le chiffre au central sous forme de code numérique', 'Il modifiait momentanément la tension du combiné'], 'B', 'C'), answer: 'C',
      hint1: 'Pensez au geste : le cadran revenait tout seul à sa position de départ après chaque chiffre.',
      hint2: 'Pendant ce retour, le central « comptait » quelque chose.',
      explain: 'Le cadran provoquait une succession rapide d’ouvertures et de fermetures du circuit. Ces impulsions étaient comptées par le central :\n• chiffre 1 → 1 impulsion ;\n• chiffre 5 → 5 impulsions ;\n• chiffre 9 → 9 impulsions.\nLe réseau interprétait ensuite cette succession pour établir la communication.',
      detail: 'La composition était donc déjà une forme de codage électromécanique, bien avant les claviers numériques.',
      souvenir: 'Quelqu’un a-t-il déjà utilisé ce type de téléphone ?' },
    { manche: 1, niveau: 'accessible', imageAfter: true, title: 'Les standards téléphoniques',
      question: 'Pourquoi les premiers standards téléphoniques nécessitaient-ils une opératrice ?',
      // contenu fourni : bonne réponse B
      choices: ['Pour écouter la conversation et vérifier sa qualité', 'Pour brancher physiquement la ligne de l’appelant à celle du destinataire',
        'Pour alimenter électriquement chaque téléphone pendant l’appel', 'Pour noter manuellement la durée de chaque appel avant de le transmettre'], answer: 'B',
      hint1: 'Les opératrices avaient devant elles un grand tableau percé de trous.',
      hint2: 'Elles manipulaient en permanence des cordons munis de fiches.',
      explain: 'Les opératrices travaillaient devant de grands tableaux de connexion. Lorsqu’un abonné demandait un correspondant, l’opératrice utilisait des cordons munis de fiches pour relier physiquement deux circuits. On parlait littéralement de « mettre en communication ».',
      detail: 'On surnommait ces opératrices les « demoiselles du téléphone ».' },
    { manche: 1, niveau: 'difficile', imageAfter: true, title: 'La TSF à lampes',
      question: 'Pourquoi certains postes de TSF des années 1920 utilisaient-ils plusieurs batteries différentes ?',
      // contenu fourni : bonne réponse B
      choices: ordonner(['Une batterie servait à recevoir les stations françaises et l’autre les étrangères', 'Une servait au chauffage des filaments des lampes et une autre fournissait une tension plus élevée aux plaques',
        'Une servait au haut-parleur et l’autre uniquement à l’antenne', 'Une était utilisée le jour et l’autre la nuit'], 'B', 'D'), answer: 'D',
      hint1: 'Une lampe de TSF ressemble à une petite ampoule : un filament doit y rougir.',
      hint2: 'Tous les éléments d’une lampe n’avaient pas besoin de la même tension.',
      explain: 'Les lampes électroniques avaient plusieurs besoins électriques. Une alimentation basse tension chauffait les filaments. Une autre alimentation, souvent beaucoup plus élevée, servait aux électrodes internes appelées plaques.',
      detail: 'Les anciens amateurs de radio parlaient couramment de batterie A, batterie B et parfois batterie C.' },
    { manche: 1, niveau: 'accessible', imageAfter: true, title: 'La glacière domestique',
      question: 'Dans une glacière domestique ancienne, qu’est-ce qui produisait réellement le froid ?',
      // contenu fourni : bonne réponse C
      choices: ['Une petite pompe mécanique', 'L’évaporation d’alcool dans un serpentin', 'Un bloc de glace placé dans un compartiment isolé', 'Une circulation d’eau froide provenant du réseau'], answer: 'C',
      hint1: 'Ces meubles n’avaient besoin d’aucune énergie pour fonctionner.',
      hint2: 'Il fallait régulièrement vider un bac d’eau placé sous le meuble.',
      explain: 'La glacière ne fabriquait pas de froid. Un gros bloc de glace absorbait progressivement la chaleur intérieure en fondant. Il fallait donc :\n• remplacer régulièrement la glace ;\n• évacuer l’eau produite par la fonte.',
      detail: 'Dans certaines villes, des livreurs apportaient directement les blocs de glace aux particuliers.',
      souvenir: 'Avez-vous connu la livraison de glace ?' },
    { manche: 1, niveau: 'intermédiaire', imageAfter: true, title: 'Le fer à repasser',
      question: 'Pourquoi certains fers à repasser anciens étaient-ils utilisés par paire ou avec une poignée amovible ?',
      // contenu fourni : bonne réponse B
      choices: ordonner(['Pour repasser deux types de tissus différents', 'Pour pouvoir chauffer un fer pendant que l’autre était utilisé',
        'Pour éviter de salir la poignée en bois', 'Pour équilibrer la température des deux faces du tissu'], 'B', 'A'), answer: 'A',
      hint1: 'Un fer en fonte se refroidit vite pendant le repassage.',
      hint2: 'Le poêle de la cuisine jouait un rôle essentiel.',
      explain: 'Lorsque le fer refroidissait, il fallait le remettre sur le poêle. Avec plusieurs fers, on pouvait en utiliser un pendant qu’un autre chauffait. Certains modèles permettaient également de déplacer une poignée d’un fer chaud à l’autre.',
      souvenir: 'Avez-vous vu repasser avec des fers chauffés sur le poêle ?' },
    // ---------------- MANCHE 2 — ENVOYER UN MESSAGE AVANT INTERNET ----------------
    { manche: 2, niveau: 'intermédiaire', imageAfter: true, title: 'Le « petit bleu »',
      question: 'À Paris, que désignait souvent l’expression « envoyer un petit bleu » ?',
      // contenu fourni : bonne réponse B
      choices: ['Envoyer un billet de métro à quelqu’un', 'Envoyer un message par la poste pneumatique', 'Envoyer un télégramme international', 'Envoyer une facture de téléphone'], answer: 'B',
      hint1: 'Le message voyageait sous les rues de Paris.',
      hint2: 'Le système utilisait des tubes.',
      explain: 'Le « petit bleu » désignait un message rapide, notamment associé au réseau pneumatique parisien. Ces messages étaient transportés dans des tubes souterrains.',
      detail: 'Son surnom venait de la couleur bleue du papier utilisé pour ces messages.',
      souvenir: 'Quelqu’un a-t-il déjà envoyé ou reçu un « petit bleu » ?' },
    { manche: 2, niveau: 'intermédiaire', title: 'La poste pneumatique',
      question: 'Comment une cartouche pouvait-elle circuler dans un réseau pneumatique ?',
      // contenu fourni : bonne réponse B
      choices: ordonner(['Grâce à un petit moteur électrique embarqué', 'Par air comprimé ou par aspiration dans les tubes', 'Grâce à un câble métallique tiré dans le conduit', 'Grâce à la gravité uniquement'], 'B', 'D'), answer: 'D',
      hint1: 'La cartouche ne transportait aucune source d’énergie.',
      hint2: 'Pensez à ce qui se passe quand on souffle dans une paille… ou qu’on aspire.',
      explain: 'Les tubes utilisaient des différences de pression. Selon le réseau, une cartouche pouvait être :\n• poussée par de l’air comprimé ;\n• ou aspirée par dépression.\nC’était une véritable infrastructure de transport rapide des messages.' },
    { manche: 2, niveau: 'accessible', title: 'Le télégramme',
      question: 'Pourquoi les télégrammes étaient-ils généralement rédigés avec très peu de mots ?',
      // contenu fourni : bonne réponse B
      choices: ordonner(['Les machines ne pouvaient transmettre que dix mots', 'La tarification dépendait souvent du nombre de mots transmis', 'Les opérateurs refusaient les phrases complètes', 'Les caractères accentués étaient interdits'], 'B', 'C'), answer: 'C',
      hint1: 'On écrivait « STOP » à la place de la ponctuation.',
      hint2: 'Pensez à ce que l’expéditeur payait au guichet.',
      explain: 'Le coût dépendait en grande partie de la quantité de texte. Cela a créé un style très particulier : phrases courtes, suppression des mots jugés inutiles, formulations très condensées.',
      detail: 'C’est l’un des ancêtres culturels du message court moderne.',
      souvenir: 'Vous souvenez-vous d’un télégramme reçu pour une grande occasion ?' },
    { manche: 2, niveau: 'intermédiaire', title: 'L’annuaire téléphonique',
      question: 'Pourquoi les premiers annuaires téléphoniques étaient-ils beaucoup plus petits que ceux des décennies suivantes ?',
      // contenu fourni : bonne réponse B
      choices: ordonner(['Les numéros étaient secrets', 'Très peu de foyers et commerces étaient encore abonnés au téléphone', 'Les particuliers n’étaient pas autorisés à y apparaître', 'Les numéros changeaient tous les mois'], 'B', 'A'), answer: 'A',
      hint1: 'Pensez à qui possédait le téléphone au début du XXe siècle.',
      hint2: 'Comparez avec le nombre de foyers équipés dans les années 1970.',
      explain: 'À ses débuts, le téléphone restait un équipement rare et coûteux. Un annuaire pouvait donc ne recenser qu’un nombre limité d’abonnés. Avec la démocratisation du téléphone, les annuaires sont devenus de véritables volumes imposants.' },
    { manche: 2, niveau: 'intermédiaire', title: '« Passer le téléphone »',
      question: 'Pourquoi l’expression « passer le téléphone » avait-elle autrefois un sens très concret ?',
      // contenu fourni : bonne réponse A
      choices: ordonner(['Parce qu’un seul appareil pouvait être partagé entre plusieurs personnes', 'Parce que le téléphone fonctionnait uniquement dans le couloir', 'Parce qu’il fallait déplacer l’antenne du poste', 'Parce qu’un appel ne pouvait durer que quelques minutes'], 'A', 'D'), answer: 'D',
      hint1: 'L’appareil était souvent fixé au mur ou posé dans l’entrée.',
      hint2: 'Combien d’appareils y avait-il dans une maison ?',
      explain: 'Pendant longtemps, un foyer ou un commerce ne possédait souvent qu’un seul téléphone. Le combiné pouvait littéralement être transmis d’une personne à une autre. Dans certains immeubles ou commerces, plusieurs personnes pouvaient même partager un même appareil.' },
    // ---------------- MANCHE 3 — LES INGÉNIEUSES SOLUTIONS DU QUOTIDIEN ----------------
    { manche: 3, niveau: 'intermédiaire', title: 'La lessiveuse',
      question: 'À quoi servait principalement la cheminée centrale d’une ancienne lessiveuse ?',
      // contenu fourni : bonne réponse B
      choices: ['À évacuer la vapeur hors de la pièce', 'À faire circuler l’eau chaude et la lessive à travers le linge', 'À empêcher le linge de toucher le fond', 'À mesurer la température de l’eau'], answer: 'B',
      hint1: 'On posait la lessiveuse directement sur le feu.',
      hint2: 'On entendait un « glouglou » régulier pendant la lessive.',
      explain: 'Lorsque l’eau chauffait au fond, elle pouvait remonter par le conduit central. Elle retombait ensuite sur le linge. Cela permettait une circulation répétée de l’eau de lavage.',
      detail: 'C’était une forme très simple d’automatisation thermique.',
      souvenir: 'Avez-vous déjà utilisé une lessiveuse ?' },
    { manche: 3, niveau: 'accessible', title: 'Le garde-manger',
      question: 'Pourquoi les anciens garde-manger avaient-ils souvent des parois grillagées ou en toile métallique ?',
      // contenu fourni : bonne réponse B
      choices: ordonner(['Pour conserver les aliments dans l’obscurité totale', 'Pour laisser circuler l’air tout en empêchant l’entrée des insectes', 'Pour refroidir les aliments par conduction métallique', 'Pour empêcher l’humidité de sortir'], 'B', 'C'), answer: 'C',
      hint1: 'On le plaçait souvent à la cave, sur un balcon ou côté nord.',
      hint2: 'Mouches et guêpes étaient les ennemies des provisions.',
      explain: 'Le principe reposait sur :\n• la ventilation ;\n• l’ombre ;\n• la protection contre les insectes.\nOn plaçait souvent le garde-manger dans l’endroit le plus frais possible de la maison.' },
    { manche: 3, niveau: 'intermédiaire', imageAfter: true, title: 'La livraison de glace',
      question: 'Comment certains clients indiquaient-ils autrefois au livreur de glace la quantité dont ils avaient besoin ?',
      // contenu fourni : bonne réponse A
      choices: ['En suspendant une carte chiffrée visible depuis la rue', 'En utilisant une cloche différente selon la quantité', 'En téléphonant obligatoirement au dépôt chaque matin', 'En laissant une bouteille vide devant la porte'], answer: 'A',
      hint1: 'Le livreur passait dans la rue avec sa voiture ou sa charrette.',
      hint2: 'Le client n’avait besoin ni d’être présent ni de parler au livreur.',
      explain: 'Dans certains systèmes de livraison, une carte placée à une fenêtre permettait d’indiquer la quantité de glace souhaitée. Le livreur pouvait ainsi préparer le bon bloc sans avoir besoin de demander au client.',
      detail: 'Un véritable système de commande à distance avant l’ère numérique.' },
    { manche: 3, niveau: 'difficile', title: 'Le duplicateur à alcool',
      question: 'Qu’est-ce qui distinguait principalement un duplicateur à alcool d’un duplicateur à stencil de type ronéo ?',
      // contenu fourni : bonne réponse A
      choices: ordonner(['Le duplicateur à alcool utilisait un transfert chimique depuis un original, tandis que la ronéo utilisait un stencil encré', 'La ronéo fonctionnait uniquement avec de l’alcool',
        'Les deux procédés étaient exactement identiques', 'Le duplicateur à alcool ne permettait qu’un seul exemplaire'], 'A', 'D'), answer: 'D',
      hint1: 'Les feuilles du duplicateur à alcool étaient souvent violettes.',
      hint2: 'Le mot « stencil » désigne un pochoir.',
      explain: 'Le duplicateur à alcool exploitait un transfert depuis un original préparé avec une matière colorante soluble. La ronéo, elle, utilisait un stencil laissant passer l’encre à certains endroits.',
      detail: 'Certaines feuilles réalisées au duplicateur à alcool avaient une odeur très caractéristique.',
      souvenir: 'Quelqu’un se souvient-il de l’odeur des feuilles du duplicateur ?' },
    { manche: 3, niveau: 'intermédiaire', title: 'Le moulin à café',
      question: 'Pourquoi les anciens moulins à café domestiques étaient-ils souvent réglables ?',
      // contenu fourni : bonne réponse A
      choices: ordonner(['Pour adapter la finesse de la mouture au mode de préparation', 'Pour modifier la quantité de caféine', 'Pour chauffer le café pendant la mouture', 'Pour séparer automatiquement les grains torréfiés des autres'], 'A', 'B'), answer: 'B',
      hint1: 'On ne prépare pas un café turc comme un café filtre.',
      hint2: 'Une petite molette changeait l’écart entre les éléments qui broient le grain.',
      explain: 'Une mouture trop grosse ou trop fine modifie l’extraction du café. Les moulins manuels permettaient donc déjà de régler la distance entre les éléments de broyage. Cette notion est toujours utilisée dans les moulins modernes.' },
    // ---------------- MANCHE 4 — LES EXPERTS DU QUOTIDIEN D’AUTREFOIS (plus difficile) ----------------
    { manche: 4, niveau: 'difficile', title: 'Mesurer le temps avant la montre moderne',
      question: 'Pourquoi certains cadrans solaires portatifs anciens comportaient-ils une petite boussole ?',
      // contenu fourni : bonne réponse B
      choices: ordonner(['Pour connaître automatiquement l’heure de Paris', 'Pour orienter correctement le cadran par rapport au nord', 'Pour corriger la température du mécanisme', 'Pour mesurer la hauteur du Soleil'], 'B', 'C'), answer: 'C',
      hint1: 'L’ombre du style ne donne l’heure juste que si l’instrument est bien placé.',
      hint2: 'Une boussole indique toujours la même direction.',
      explain: 'Pour lire correctement l’heure solaire, l’instrument devait être orienté convenablement. Une petite boussole permettait donc de trouver l’orientation nécessaire. Certains modèles comprenaient également des réglages de latitude.' },
    { manche: 4, niveau: 'difficile', imageAfter: true, title: 'Le réfrigérateur à absorption',
      question: 'Quel principe étonnant permettait à certains anciens réfrigérateurs de fonctionner au gaz sans compresseur électrique ?',
      // contenu fourni : bonne réponse A
      choices: ['Un cycle thermochimique utilisant la chaleur pour faire circuler un fluide réfrigérant', 'La combustion du gaz produisait directement du froid', 'Le gaz refroidissait simplement les parois métalliques', 'Une flamme alimentait une petite turbine électrique'], answer: 'A',
      hint1: 'Ces réfrigérateurs étaient parfaitement silencieux : aucun moteur.',
      hint2: 'La flamme ne produisait pas de froid elle-même : elle chauffait un circuit.',
      explain: 'Un réfrigérateur à absorption utilise de la chaleur pour faire circuler différents fluides dans un circuit. Il peut donc produire du froid sans compresseur mécanique classique.',
      detail: 'Albert Einstein et Leo Szilard ont eux-mêmes travaillé sur un concept de réfrigérateur à absorption.' },
    { manche: 4, niveau: 'difficile', title: 'Le standard automatique',
      question: 'Quel était l’un des grands avantages du passage d’un standard manuel à un central téléphonique automatique ?',
      // contenu fourni : bonne réponse A
      choices: ordonner(['Pouvoir établir certaines communications sans intervention humaine au central', 'Pouvoir téléphoner sans électricité', 'Supprimer totalement les lignes physiques', 'Permettre immédiatement les appels internationaux'], 'A', 'D'), answer: 'D',
      hint1: 'Repensez au métier de la question 2.',
      hint2: 'Avec le cadran, c’est l’abonné qui commandait lui-même la connexion.',
      explain: 'Avec les centraux automatiques, la numérotation commandait directement des équipements électromécaniques. L’abonné pouvait donc établir de nombreux appels sans demander à une opératrice de brancher les lignes.' },
    { manche: 4, niveau: 'intermédiaire', title: 'Photo et pose longue',
      question: 'Pourquoi les premières photographies exigeaient-elles parfois que les sujets restent parfaitement immobiles pendant longtemps ?',
      // contenu fourni : bonne réponse B
      choices: ['Les objectifs étaient trop lourds pour suivre les mouvements', 'Les matériaux photosensibles réagissaient beaucoup plus lentement à la lumière', 'Les appareils n’avaient pas de viseur', 'Le flash devait chauffer avant chaque photo'], answer: 'B',
      hint1: 'Les photographes utilisaient parfois des appuie-tête cachés derrière leurs modèles.',
      hint2: 'Il fallait laisser entrer la lumière très longtemps.',
      explain: 'Les premiers procédés photographiques avaient une sensibilité très faible. Il fallait donc laisser entrer la lumière pendant beaucoup plus longtemps qu’avec un appareil moderne. C’est l’une des raisons pour lesquelles les portraits anciens paraissent souvent très figés.',
      souvenir: 'Avez-vous dans votre famille de très anciens portraits de pose ?' },
    { manche: 4, niveau: 'difficile', imageAfter: true, title: 'Défi final : une journée sans électricité',
      situation: 'Nous sommes en 1950. Une panne d’électricité dure toute la journée.',
      question: 'Parmi ces quatre solutions, laquelle aurait été la plus réaliste pour continuer à écouter les informations sans utiliser le réseau électrique domestique ?',
      // contenu fourni : bonne réponse A
      choices: ['Utiliser certains postes de radio alimentés par batteries', 'Brancher le poste sur la ligne téléphonique', 'Chauffer les lampes du poste avec une bougie', 'Utiliser le réseau pneumatique pour recevoir les nouvelles'], answer: 'A',
      hint1: 'Repensez à la question 3.',
      hint2: 'Certains postes étaient portables et pouvaient s’emporter en pique-nique.',
      explain: 'De nombreux postes de radio ont existé avec des alimentations indépendantes du secteur. Les appareils à batteries ont notamment été indispensables avant la généralisation de l’électricité domestique.' }
  ];

  var api = { CONFIG: CONFIG, MANCHES: MANCHES, QUESTIONS: QUESTIONS, ordonner: ordonner };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.AvantData = api;
})(typeof window !== 'undefined' ? window : globalThis);
