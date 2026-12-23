/* ====================================================================================
   « DÉCEMBRE À TRAVERS LE MONDE » — CONTENU (le seul fichier à modifier pour le contenu)
   6 manches × 5 questions · 3 propositions A/B/C · bonne réponse = 5 points (3 ou 1 avec indices), mauvaise = 0 · maximum 150
   hint1 / hint2 : indices — sans indice 5 points, après l’indice 1 : 3 points, après l’indice 2 : 1 point
   theme  : étiquette affichée au-dessus de la question (lieu ou tradition, jamais la réponse)
   nature : repère affiché avec l'explication, pour distinguer le fait historique / scientifique,
            la croyance ou tradition religieuse et la coutume populaire
   image  : visuel de la question (assets/images/, pack « Décembre à travers les civilisations »), choisi pour ne pas montrer la réponse
   imageAfter : true si le visuel montrerait la réponse → imageBefore (image nette et neutre) est affichée avant la validation,
                puis image (qui illustre la réponse) après la validation. Aucune image floutée.
   Ordre des propositions : rééquilibré (10 bonnes réponses en A, 10 en B, 10 en C) avec ordonner(),
   sans changer aucun texte ; les questions à nombres ou à dates gardent leur ordre croissant.
   La lettre d'origine du cahier des charges est indiquée en commentaire.
   ==================================================================================== */
(function (root) {
  // place la bonne réponse (d'abord en position `from`) en position `to`, les autres gardent leur ordre
  function ordonner(choices, from, to) {
    var L = 'ABC', good = choices[L.indexOf(from)];
    var rest = choices.filter(function (c, i) { return i !== L.indexOf(from); });
    rest.splice(L.indexOf(to), 0, good);
    return rest;
  }

  var CONFIG = {
    title: 'DÉCEMBRE À TRAVERS LE MONDE',
    subtitle: 'Fêtes, lumières, traditions et cultures',
    tagline: '6 manches · 30 questions · 150 points possibles · 1 seule équipe',
    venue: 'OBEO Toulouse Guillaumet',
    imagesDir: 'assets/images/',
    homeImage: '00_couverture_decembre_monde.jpg',
    finalImage: '09_monde_festif.jpg',
    thanks: 'Un même mois, des dizaines de façons de célébrer, de transmettre et de se rassembler.'
  };

  var MANCHES = [
    { no: 1, title: 'Décembre, le ciel et la lumière', image: '12_hiver_monde.jpg' },
    { no: 2, title: 'Fêtes, calendriers et croyances', image: '11_europe_festif.jpg' },
    { no: 3, title: 'Europe et pays nordiques', image: '03_nordiques_hiver.jpg' },
    { no: 4, title: 'Asie et Pacifique', image: '06_asie_amerique_latine.jpg' },
    { no: 5, title: 'Amériques, diaspora et cultures', image: '04_amerique_nord.jpg' },
    { no: 6, title: 'Repas, symboles et traditions de table', image: '05_amerique_interieur.jpg', finale: true }
  ];

  var QUESTIONS = [
    // ---------------- MANCHE 1 — LUMIÈRES D'HIVER ET GRANDES TRADITIONS ----------------
    { manche: 1, theme: 'Astronomie · hémisphère Nord', nature: 'Fait astronomique', image: '03_nordiques_hiver.jpg',
      question: 'Dans l’hémisphère Nord, que représente le solstice d’hiver de décembre ?',
      choices: ordonner(['Le jour le plus long de l’année', 'Le jour où la durée de lumière est la plus courte', 'Le début officiel de l’automne'], 'B', 'C'), answer: 'C', // cahier des charges : B
      hint1: 'Pensez à l’heure où la nuit tombe en décembre : dès la fin d’après-midi.',
      hint2: 'Après cette date, les journées recommencent à s’allonger.',
      explain: 'Le solstice d’hiver se produit généralement autour du 21 décembre dans l’hémisphère Nord. C’est le moment où la durée du jour est la plus courte et celle de la nuit la plus longue. Après le solstice, les journées recommencent progressivement à rallonger.' },
    { manche: 1, theme: 'Tradition chrétienne · l’Avent', nature: 'Tradition religieuse chrétienne', image: '01_europe_avent.jpg',
      question: 'Combien de bougies comporte traditionnellement une couronne de l’Avent ?',
      choices: ['3', '4', '7'], answer: 'B', // cahier des charges : B
      hint1: 'L’Avent couvre les dimanches qui précèdent Noël.',
      hint2: 'Une bougie par semaine, sur environ un mois.',
      explain: 'Les quatre bougies correspondent traditionnellement aux quatre dimanches précédant Noël. Une bougie supplémentaire est allumée chaque dimanche dans de nombreuses traditions chrétiennes occidentales.' },
    { manche: 1, theme: 'Suède', nature: 'Tradition religieuse et coutume populaire', image: '03_nordiques_hiver.jpg',
      question: 'À quelle date la Suède célèbre-t-elle traditionnellement la Sainte-Lucie ?',
      choices: ['6 décembre', '13 décembre', '21 décembre'], answer: 'B', // cahier des charges : B
      hint1: 'C’est environ une semaine après la Saint-Nicolas.',
      hint2: 'La date se situe entre le 10 et le 15 décembre.',
      explain: 'Le 13 décembre, les processions de Lucia associent chants, vêtements blancs et bougies. Cette tradition symbolise particulièrement la lumière au cœur de l’hiver sombre suédois.' },
    { manche: 1, theme: 'Tradition juive', nature: 'Tradition religieuse juive', image: '12_hiver_monde.jpg',
      question: 'Combien de nuits dure Hanoucca ?',
      choices: ['6', '8', '12'], answer: 'B', // cahier des charges : B
      hint1: 'La hanoukkia compte une branche de plus que ce nombre, pour le shamash.',
      hint2: 'C’est aussi le nombre de pattes d’une araignée.',
      explain: 'Hanoucca dure huit jours et huit nuits. Chaque soir, on ajoute une lumière sur la hanoukkia. Une neuvième lumière, appelée shamash, sert traditionnellement à allumer les autres. Les dates de Hanoucca changent chaque année dans le calendrier grégorien car elles suivent le calendrier hébraïque ; la fête tombe souvent en novembre ou en décembre.' },
    { manche: 1, theme: 'Tradition bouddhiste', nature: 'Tradition religieuse bouddhiste', image: '03_nordiques_hiver.jpg',
      question: 'Dans plusieurs traditions bouddhistes mahayana, que commémore le Bodhi Day, souvent observé le 8 décembre ?',
      choices: ordonner(['La naissance du Bouddha', 'L’éveil de Siddhartha Gautama', 'La fondation du premier monastère bouddhiste'], 'B', 'A'), answer: 'A', // cahier des charges : B
      hint1: 'Il s’agit d’un moment de la vie de Siddhartha adulte, en méditation.',
      hint2: 'Selon la tradition, il était assis sous un arbre quand cela s’est produit.',
      explain: 'Le Bodhi Day commémore l’éveil, ou illumination, de Siddhartha Gautama sous l’arbre de la Bodhi. Selon les traditions bouddhistes et les calendriers utilisés, la date d’observance peut varier. Le 8 décembre est une date courante dans plusieurs traditions mahayana.' },

    // ---------------- MANCHE 2 — MÉMOIRES, CALENDRIERS ET COUTUMES ----------------
    { manche: 2, theme: 'Tradition juive · histoire', nature: 'Fait historique et tradition religieuse juive', image: '12_hiver_monde.jpg',
      question: 'Quel événement historique Hanoucca commémore-t-elle notamment ?',
      choices: ordonner(['La reconstruction des murailles de Jérusalem', 'La redédicace du Second Temple de Jérusalem', 'La naissance du calendrier hébraïque'], 'B', 'C'), answer: 'C', // cahier des charges : B
      hint1: 'Il s’agit d’un lieu de culte, et non de remparts ou d’un calendrier.',
      hint2: 'Le lieu avait été profané, puis purifié et consacré de nouveau.',
      explain: 'Hanoucca commémore notamment la redédicace du Second Temple de Jérusalem au IIe siècle avant notre ère. Le rituel des lumières est devenu l’un des symboles centraux de la fête.' },
    { manche: 2, theme: 'États-Unis · Kwanzaa', nature: 'Célébration culturelle', image: '05_amerique_interieur.jpg',
      question: 'Autour de combien de principes fondamentaux s’organise Kwanzaa ?',
      choices: ['5', '7', '12'], answer: 'B', // cahier des charges : B
      hint1: 'Un principe est mis à l’honneur chaque jour de la fête, du 26 décembre au 1er janvier.',
      hint2: 'Comptez les jours : du 26 au 31 décembre, plus le 1er janvier.',
      explain: 'Kwanzaa se déroule du 26 décembre au 1er janvier et met en avant sept principes, appelés Nguzo Saba : unité, autodétermination, travail collectif, économie coopérative, but, créativité et foi. Kwanzaa est une célébration culturelle afro-américaine et panafricaine créée en 1966.' },
    { manche: 2, theme: 'Mexique', nature: 'Tradition religieuse et coutume populaire', image: '04_amerique_nord.jpg',
      question: 'Au Mexique, à quelles dates se déroulent traditionnellement Las Posadas ?',
      choices: ['Du 1er au 8 décembre', 'Du 16 au 24 décembre', 'Du 25 au 31 décembre'], answer: 'B', // cahier des charges : B
      hint1: 'La fête s’achève la veille de Noël.',
      hint2: 'Elle dure neuf soirées, comme une neuvaine.',
      explain: 'Les Posadas se déroulent traditionnellement du 16 au 24 décembre. Elles évoquent, selon le récit chrétien, la recherche d’un hébergement par Marie et Joseph avant la naissance de Jésus et sont aussi devenues des fêtes populaires familiales avec chants, bougies, ponche et piñatas.' },
    { manche: 2, theme: 'Colombie', nature: 'Coutume populaire d’origine religieuse', image: '01_europe_avent.jpg',
      question: 'Que se passe-t-il traditionnellement en Colombie dans la soirée du 7 décembre, lors du Día de las Velitas ?',
      choices: ['Les rues et maisons sont éclairées par de nombreuses bougies et lanternes', 'On éteint toutes les lumières jusqu’à minuit', 'On décore uniquement les églises avec des fleurs blanches'], answer: 'A', // cahier des charges : A
      hint1: 'C’est une fête de la lumière.',
      hint2: '« Velitas » veut dire « petites bougies » en espagnol.',
      explain: 'Le 7 décembre, de nombreuses familles colombiennes allument des bougies et des lanternes devant les maisons, dans les rues ou sur les places. Cette soirée marque pour beaucoup le début de la saison de Noël.' },
    { manche: 2, theme: 'Allemagne', nature: 'Coutume populaire', image: '10_traditions_monde.jpg', imageAfter: true, imageBefore: '01_europe_avent.jpg', // avant validation : image neutre ; après : le visuel montre des chaussures déposées
      question: 'Dans plusieurs régions d’Allemagne, que déposent les enfants devant la porte le soir du 5 décembre ?',
      choices: ordonner(['Des chaussures ou bottes nettoyées', 'Une assiette de pain', 'Une cloche en bois'], 'A', 'C'), answer: 'C', // cahier des charges : A
      hint1: 'Saint Nicolas y glisse des friandises pendant la nuit.',
      hint2: 'On le cire ou on le brosse pour qu’il soit impeccable.',
      explain: 'Selon la tradition de la Saint-Nicolas, les enfants laissent des chaussures ou bottes propres. Le matin du 6 décembre, ils peuvent y trouver noix, mandarines, friandises ou petits cadeaux.' },

    // ---------------- MANCHE 3 — L'EUROPE, DU GRAND NORD À LA MÉDITERRANÉE ----------------
    { manche: 3, theme: 'Suède', nature: 'Coutume populaire', image: '07_traditions_insolites.jpg', imageAfter: true, imageBefore: '03_nordiques_hiver.jpg', // avant validation : image neutre ; après : le visuel montre un bouc de paille
      question: 'Quel animal en paille est un ancien symbole de la période de Noël en Suède ?',
      choices: ordonner(['Le renne', 'La chèvre', 'Le cygne'], 'B', 'A'), answer: 'A', // cahier des charges : B
      hint1: 'Son nom suédois, « Julbock », contient le mot « bouc ».',
      hint2: 'C’est un animal de ferme à cornes et à barbichette.',
      explain: 'Le Julbock, ou bouc de Noël, est une ancienne figure des traditions scandinaves. Des décorations en paille représentant ce bouc sont encore très courantes en Suède.' },
    { manche: 3, theme: 'Islande', nature: 'Folklore et coutume populaire', image: '03_nordiques_hiver.jpg',
      question: 'Combien de « Yule Lads » compte le folklore islandais ?',
      choices: ['7', '9', '13'], answer: 'C', // cahier des charges : C
      hint1: 'Ils arrivent un par un, un chaque nuit, à partir du 12 décembre.',
      hint2: 'C’est un nombre que certains jugent porte-malheur.',
      explain: 'Le folklore islandais compte treize Yule Lads. Ils arrivent successivement avant Noël. Les enfants peuvent laisser une chaussure près d’une fenêtre pour y recevoir un petit cadeau.' },
    { manche: 3, theme: 'Finlande', nature: 'Coutume populaire', image: '12_hiver_monde.jpg',
      question: 'Quelle activité fait partie de la tradition de Noël pour de nombreuses familles finlandaises ?',
      choices: ordonner(['Le sauna', 'Une promenade obligatoire à cheval', 'Une baignade collective dans un lac'], 'A', 'B'), answer: 'B', // cahier des charges : A
      hint1: 'C’est une activité qui se pratique au chaud, à l’intérieur.',
      hint2: 'C’est un mot finnois passé dans le monde entier.',
      explain: 'Le sauna de Noël est une tradition très présente en Finlande. Il est associé au calme, à la purification et à un moment familial avant les festivités.' },
    { manche: 3, theme: 'Allemagne', nature: 'Coutume culinaire', image: '01_europe_avent.jpg', imageAfter: true, imageBefore: '10_traditions_monde.jpg', // avant validation : image neutre ; après : le visuel montre des pâtisseries de Noël
      question: 'Qu’est-ce que le Stollen allemand ?',
      choices: ordonner(['Une pâtisserie de Noël aux fruits secs', 'Une décoration en bois', 'Une soupe servie le 24 décembre'], 'A', 'C'), answer: 'C', // cahier des charges : A
      hint1: 'On le trouve sur les marchés de Noël, saupoudré de sucre glace.',
      hint2: 'Il se coupe en tranches et se déguste avec le café.',
      explain: 'Le Stollen est une pâtisserie riche en beurre, fruits secs, raisins et parfois pâte d’amande. Le Christstollen de Dresde est l’un des plus célèbres.' },
    { manche: 3, theme: 'Italie', nature: 'Tradition artisanale', image: '01_europe_avent.jpg',
      question: 'Quelle ville italienne est particulièrement célèbre pour ses artisans de crèches et de santons ?',
      choices: ['Naples', 'Milan', 'Turin'], answer: 'A', // cahier des charges : A
      hint1: 'C’est une grande ville du sud de l’Italie.',
      hint2: 'Elle est située au pied du Vésuve.',
      explain: 'La tradition des crèches napolitaines est très ancienne. Le quartier de San Gregorio Armeno à Naples est connu pour ses ateliers de santons et ses scènes de crèche très détaillées.' },

    // ---------------- MANCHE 4 — L'ASIE, LE PACIFIQUE ET L'HÉMISPHÈRE SUD ----------------
    { manche: 4, theme: 'Japon', nature: 'Calendrier et coutume populaire', image: '06_asie_amerique_latine.jpg',
      question: 'Comment appelle-t-on au Japon le dernier jour de l’année, le 31 décembre ?',
      choices: ordonner(['Omisoka', 'Obon', 'Hanami'], 'A', 'C'), answer: 'C', // cahier des charges : A
      hint1: 'Ce n’est le nom ni d’une fête d’été ni d’une fête du printemps.',
      hint2: 'Obon honore les ancêtres en été ; Hanami, c’est la contemplation des cerisiers en fleurs.',
      explain: 'Omisoka désigne le dernier jour de l’année au Japon. C’est une période de préparation, de nettoyage, de repas familiaux et de passage vers le Nouvel An.' },
    { manche: 4, theme: 'Japon', nature: 'Coutume culinaire', image: '06_asie_amerique_latine.jpg',
      question: 'Quel aliment est traditionnellement consommé au Japon le 31 décembre pour symboliser notamment la longévité ?',
      choices: ['Des nouilles soba', 'Des raviolis frits', 'Du riz au curry'], answer: 'A', // cahier des charges : A
      hint1: 'C’est un aliment long, pour souhaiter une longue vie.',
      hint2: 'Elles sont faites de farine de sarrasin.',
      explain: 'Les toshikoshi soba sont des nouilles de sarrasin consommées à la fin de l’année. Leur longueur est traditionnellement associée à la longévité et au passage vers une nouvelle année.' },
    { manche: 4, theme: 'Philippines', nature: 'Coutume populaire', image: '11_europe_festif.jpg',
      question: 'Comment s’appelle la lanterne étoilée emblématique de la période de Noël aux Philippines ?',
      choices: ordonner(['Parol', 'Torii', 'Kinara'], 'A', 'B'), answer: 'B', // cahier des charges : A
      hint1: 'Le mot vient de l’espagnol « farol », qui veut dire « lanterne ».',
      hint2: 'Le torii est un portique japonais ; la kinara est le chandelier de Kwanzaa.',
      explain: 'Le parol est une lanterne souvent en forme d’étoile. Elle est devenue l’un des symboles les plus reconnaissables des fêtes de décembre aux Philippines.' },
    { manche: 4, theme: 'Chine · Dongzhi', nature: 'Fait astronomique et tradition culturelle', image: '06_asie_amerique_latine.jpg',
      question: 'À quel événement naturel le festival de Dongzhi est-il lié ?',
      choices: ordonner(['Au solstice d’hiver', 'À la première pleine lune du printemps', 'À la récolte du riz d’été'], 'A', 'C'), answer: 'C', // cahier des charges : A
      hint1: 'Son nom signifie « arrivée de l’hiver ».',
      hint2: 'C’est le même phénomène astronomique que celui de la toute première question.',
      explain: 'Dongzhi signifie approximativement « arrivée de l’hiver ». Cette fête est associée au solstice d’hiver et aux retrouvailles familiales. Dans plusieurs régions, on mange notamment des tangyuan ou d’autres spécialités régionales.' },
    { manche: 4, theme: 'Australie', nature: 'Fait géographique', image: '09_monde_festif.jpg',
      question: 'Pourquoi les fêtes de décembre en Australie peuvent-elles se dérouler sur la plage ou autour d’un barbecue ?',
      choices: ['Parce que décembre y correspond à l’été', 'Parce que l’hiver australien est très chaud', 'Parce que Noël y est célébré en juin uniquement'], answer: 'A', // cahier des charges : A
      hint1: 'L’Australie est située dans l’hémisphère Sud.',
      hint2: 'Là-bas, les saisons sont inversées par rapport à la France.',
      explain: 'L’Australie se trouve dans l’hémisphère Sud. Lorsque l’Europe entre en hiver, l’Australie est en été. Les images traditionnelles de neige coexistent donc avec des célébrations estivales.' },

    // ---------------- MANCHE 5 — LES AMÉRIQUES EN DÉCEMBRE ----------------
    { manche: 5, theme: 'États-Unis · Kwanzaa', nature: 'Fait historique', image: '04_amerique_nord.jpg',
      question: 'En quelle année Kwanzaa a-t-elle été créée ?',
      choices: ['1910', '1966', '1995'], answer: 'B', // cahier des charges : B
      hint1: 'Elle est née pendant le mouvement des droits civiques aux États-Unis.',
      hint2: 'C’est la même décennie que les premiers pas de l’homme sur la Lune.',
      explain: 'Kwanzaa a été créée en 1966 par Maulana Karenga. Cette célébration culturelle afro-américaine et panafricaine met l’accent sur la famille, la communauté, l’héritage et sept principes fondamentaux.' },
    { manche: 5, theme: 'Plantes de décembre', nature: 'Fait botanique', image: '04_amerique_nord.jpg',
      question: 'De quel pays est originaire le poinsettia, plante rouge devenue très populaire pendant les fêtes de décembre ?',
      choices: ordonner(['Mexique', 'Norvège', 'Canada'], 'A', 'C'), answer: 'C', // cahier des charges : A
      hint1: 'Il pousse naturellement dans un pays chaud.',
      hint2: 'Là-bas, on l’appelle « flor de Nochebuena ».',
      explain: 'Le poinsettia est originaire du Mexique. Il est devenu une décoration de Noël très répandue en Amérique du Nord puis dans de nombreux autres pays.' },
    { manche: 5, theme: 'Canada', nature: 'Jour férié et coutume', image: '04_amerique_nord.jpg',
      question: 'À quelle date tombe le Boxing Day au Canada ?',
      choices: ['24 décembre', '26 décembre', '31 décembre'], answer: 'B', // cahier des charges : B
      hint1: 'Ce n’est ni la veille de Noël ni la Saint-Sylvestre.',
      hint2: 'C’est le lendemain de Noël.',
      explain: 'Le Boxing Day est célébré le 26 décembre. Cette tradition vient du monde britannique et reste très connue au Canada.' },
    { manche: 5, theme: 'Québec', nature: 'Coutume culinaire', image: '05_amerique_interieur.jpg',
      question: 'Quel plat est particulièrement associé aux repas des fêtes au Québec ?',
      choices: ['La tourtière', 'Le risotto', 'Le haggis'], answer: 'A', // cahier des charges : A
      hint1: 'C’est un plat salé à base de viande, recouvert de pâte.',
      hint2: 'Le haggis est écossais et le risotto est italien.',
      explain: 'La tourtière est une tourte à la viande fortement associée aux repas des fêtes au Québec, même si les recettes peuvent varier selon les familles et les régions.' },
    { manche: 5, theme: 'Mexique', nature: 'Coutume populaire', image: '06_asie_amerique_latine.jpg', imageAfter: true, imageBefore: '04_amerique_nord.jpg', // avant validation : image neutre ; après : le visuel montre une piñata étoilée
      question: 'Lors des Posadas mexicaines, quelle forme est traditionnellement très fréquente pour la piñata ?',
      choices: ordonner(['Une étoile', 'Un bateau', 'Une maison'], 'A', 'C'), answer: 'C', // cahier des charges : A
      hint1: 'Selon le récit chrétien, cette forme rappelle celle qui guida les Rois mages.',
      hint2: 'Elle a souvent sept pointes.',
      explain: 'La piñata étoilée est étroitement associée aux Posadas. Dans certaines traditions, ses pointes ont aussi reçu des interprétations religieuses symboliques.' },

    // ---------------- MANCHE 6 — SAVEURS ET SYMBOLES DE FIN D'ANNÉE ----------------
    { manche: 6, theme: 'Suède', nature: 'Coutume culinaire', image: '02_sainte_lucie.jpg', imageAfter: true, imageBefore: '03_nordiques_hiver.jpg', // avant validation : image neutre ; après : le visuel montre les brioches dorées
      question: 'Quel ingrédient donne leur couleur jaune caractéristique aux brioches « lussekatter » servies autour de la Sainte-Lucie en Suède ?',
      choices: ['Safran', 'Curcuma', 'Miel'], answer: 'A', // cahier des charges : A
      hint1: 'C’est une épice précieuse, l’une des plus chères au monde.',
      hint2: 'Elle provient des pistils d’une fleur de crocus.',
      explain: 'Les lussekatter sont des brioches au safran, souvent préparées pour la Sainte-Lucie. Elles sont fréquemment façonnées en forme de S et décorées de raisins secs.' },
    { manche: 6, theme: 'Tradition juive', nature: 'Coutume culinaire', image: '05_amerique_interieur.jpg',
      question: 'Les « latkes », souvent servis pendant Hanoucca dans certaines traditions juives ashkénazes, sont principalement…',
      choices: ordonner(['Des galettes de pommes de terre', 'Des biscuits aux amandes', 'Des boulettes de viande'], 'A', 'C'), answer: 'C', // cahier des charges : A
      hint1: 'On les cuit dans l’huile, en lien avec le récit de Hanoucca.',
      hint2: 'Elles sont faites avec un légume râpé, cultivé dans la terre.',
      explain: 'Les latkes sont des galettes frites, généralement à base de pommes de terre. Les aliments cuits dans l’huile rappellent symboliquement le rôle de l’huile dans le récit traditionnel de Hanoucca.' },
    { manche: 6, theme: 'Italie', nature: 'Coutume culinaire', image: '12_hiver_monde.jpg',
      question: 'De quelle ville italienne le panettone est-il historiquement associé ?',
      choices: ordonner(['Milan', 'Rome', 'Venise'], 'A', 'B'), answer: 'B', // cahier des charges : A
      hint1: 'C’est une grande ville du nord de l’Italie.',
      hint2: 'Elle est célèbre pour sa cathédrale, le Duomo, et pour la mode.',
      explain: 'Le panettone est historiquement associé à Milan. Cette grande brioche aux raisins et fruits confits s’est ensuite diffusée bien au-delà de l’Italie.' },
    { manche: 6, theme: 'Royaume-Uni', nature: 'Coutume culinaire', image: '08_repas_monde.jpg', imageAfter: true, imageBefore: '12_hiver_monde.jpg', // avant validation : image neutre ; après : le visuel montre un Christmas pudding
      question: 'Quel dessert britannique de Noël, riche en fruits secs et épices, peut être servi flambé ?',
      choices: ['Christmas pudding', 'Victoria sponge', 'Lemon drizzle cake'], answer: 'A', // cahier des charges : A
      hint1: 'Son nom contient le mot « Christmas ».',
      hint2: 'Il a la forme d’un dôme et on le décore d’une branche de houx.',
      explain: 'Le Christmas pudding est un dessert dense à base de fruits secs et d’épices. Dans certaines familles, il est préparé à l’avance et peut être flambé au moment du service.' },
    { manche: 6, theme: 'Question finale', nature: 'Synthèse culturelle', image: '09_monde_festif.jpg',
      question: 'Que partagent des traditions aussi différentes que la Sainte-Lucie suédoise, Hanoucca et le Día de las Velitas colombien ?',
      choices: ['Elles utilisent toutes la lumière comme symbole important', 'Elles ont toutes été créées au XXe siècle', 'Elles durent toutes exactement huit jours'], answer: 'A', // cahier des charges : A
      hint1: 'Pensez aux bougies, aux lanternes et aux lumières de la hanoukkia.',
      hint2: 'Ces trois fêtes ont lieu quand les nuits sont les plus longues dans l’hémisphère Nord.',
      explain: 'Ces traditions ont des origines, significations et religions différentes, mais la lumière y joue un rôle symbolique fort : bougies, lanternes ou flammes illuminent une période de l’année marquée par les nuits longues dans une grande partie de l’hémisphère Nord ou par l’entrée dans une saison festive. C’est justement ce qui rend décembre culturellement fascinant : des traditions différentes peuvent employer des symboles semblables tout en leur donnant des significations propres.' }
  ];

  var api = { CONFIG: CONFIG, MANCHES: MANCHES, QUESTIONS: QUESTIONS, ordonner: ordonner };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.DecembreData = api;
})(typeof window !== 'undefined' ? window : globalThis);
