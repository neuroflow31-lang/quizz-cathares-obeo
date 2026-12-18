/* ====================================================================================
   « NOËL DANS LE MONDE » — CONTENU (le seul fichier à modifier pour le contenu)
   6 manches × 5 questions · 3 propositions A/B/C · bonne réponse = 5 points (3 ou 1 avec indices) · maximum 150
   hint1 / hint2 : indices — sans indice 5 points, après l’indice 1 : 3 points, après l’indice 2 : 1 point
   country : étiquette affichée au-dessus de la question (le pays seulement, jamais la réponse)
   image : visuel de la manche (assets/images/), choisi pour ne pas montrer la réponse
   imageAfter : true si le visuel montrerait quand même la réponse → flouté avant validation
   Ordre des propositions : rééquilibré (10 bonnes réponses en A, 10 en B, 10 en C) avec ordonner(),
   sans changer aucun texte — la lettre d'origine du cahier des charges est indiquée en commentaire.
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
    title: 'NOËL DANS LE MONDE',
    subtitle: 'Traditions, légendes, coutumes et repas autour du globe',
    tagline: '6 manches · 30 questions · 150 points possibles · 1 seule équipe',
    venue: 'OBEO Toulouse Guillaumet',
    imagesDir: 'assets/images/',
    homeImage: '00_couverture_noel_monde.jpg',
    finalImage: '12_festin_noel.jpg',
    thanks: 'De la Scandinavie au Mexique, Noël n’a décidément pas une seule façon de se célébrer.'
  };

  var MANCHES = [
    { no: 1, title: 'Noël en Europe', image: '01_europe_marche_noel.jpg' },
    { no: 2, title: 'Noël aux États-Unis et au Canada', image: '03_amerique_nord.jpg' },
    { no: 3, title: 'Noël dans les pays nordiques', image: '05_nordiques_lucie.jpg' },
    { no: 4, title: 'Noël en Asie et en Amérique latine', image: '07_asie_amerique_latine.jpg' },
    { no: 5, title: 'Les traditions insolites à travers le monde', image: '09_traditions_insolites.jpg' },
    { no: 6, title: 'Les coutumes et repas traditionnels selon les pays', image: '11_repas_noel_monde.jpg', finale: true }
  ];

  var QUESTIONS = [
    // ---------------- MANCHE 1 — NOËL EN EUROPE ----------------
    { manche: 1, country: 'Allemagne', image: '01_europe_marche_noel.jpg',
      question: 'Dans certaines régions d’Allemagne, que déposent les enfants devant la porte dans la soirée du 5 décembre ?',
      choices: ['Une assiette vide', 'Des chaussures ou des bottes bien nettoyées', 'Une cloche'], answer: 'B', // cahier des charges : B
      hint1: 'C’est un objet que les enfants portent tous les jours.',
      hint2: 'On le cire ou on le brosse pour qu’il soit impeccable.',
      explain: 'Selon la tradition de la Saint-Nicolas, des friandises, noix, mandarines ou petits cadeaux peuvent être déposés dans les chaussures pendant la nuit.' },
    { manche: 1, country: 'Allemagne', image: '02_europe_noel_traditions.jpg',
      question: 'Le « Christstollen » de Dresde est principalement…',
      choices: ordonner(['Une brioche/gâteau de Noël aux fruits secs et au beurre', 'Une soupe servie le 24 décembre', 'Un fromage fumé'], 'A', 'C'), answer: 'C', // cahier des charges : A
      hint1: 'On le trouve sur les marchés de Noël, souvent saupoudré de sucre glace.',
      hint2: 'Il se coupe en tranches et se déguste avec le café.',
      explain: 'Le Stollen est une pâtisserie allemande de Noël, souvent riche en beurre, raisins secs et fruits ou noix. Celui de Dresde est particulièrement célèbre.' },
    { manche: 1, country: 'Italie', image: '01_europe_marche_noel.jpg',
      question: 'Dans la tradition italienne, qui remplit les chaussettes des enfants dans la nuit du 5 au 6 janvier ?',
      choices: ordonner(['La Befana', 'Saint Ambroise', 'Il Re Natale'], 'A', 'B'), answer: 'B', // cahier des charges : A
      hint1: 'Ce personnage est une femme.',
      hint2: 'On la représente souvent sur un balai, comme une gentille sorcière.',
      explain: 'La Befana est une vieille femme du folklore italien. Elle apporte des friandises aux enfants sages et, selon la tradition, du charbon aux autres.' },
    { manche: 1, country: 'Italie', image: '02_europe_noel_traditions.jpg',
      question: 'Quelle ville italienne est particulièrement célèbre pour sa tradition artisanale de crèches et de santons ?',
      choices: ordonner(['Naples', 'Turin', 'Gênes'], 'A', 'C'), answer: 'C', // cahier des charges : A
      hint1: 'C’est une grande ville du sud de l’Italie.',
      hint2: 'Elle se trouve au pied du Vésuve.',
      explain: 'Naples et la Campanie sont mondialement connues pour leurs crèches, notamment autour de la rue San Gregorio Armeno.' },
    { manche: 1, country: 'Allemagne', image: '01_europe_marche_noel.jpg',
      question: 'En Allemagne, à quel moment le sapin est-il traditionnellement associé au moment fort de Noël dans de nombreuses familles ?',
      choices: ['À la veille de Noël, le 24 décembre', 'Seulement le 1er janvier', 'Après l’Épiphanie'], answer: 'A', // cahier des charges : A
      hint1: 'En Allemagne, on appelle ce moment « Heiligabend », le « soir saint ».',
      hint2: 'C’est le même soir que notre réveillon.',
      explain: 'Le 24 décembre est un moment central du Noël allemand : sapin, cadeaux et repas familial y occupent une place importante.' },
    // ---------------- MANCHE 2 — NOËL AUX ÉTATS-UNIS ET AU CANADA ----------------
    { manche: 2, country: 'États-Unis', image: '03_amerique_nord.jpg',
      question: 'Pourquoi le NORAD américain a-t-il commencé à « suivre le Père Noël » dans les années 1950 ?',
      choices: ordonner(['À cause d’un numéro de téléphone imprimé par erreur dans une publicité', 'À cause d’un pari entre pilotes', 'Pour tester un nouveau satellite météo'], 'A', 'C'), answer: 'C', // cahier des charges : A
      hint1: 'Tout a commencé par une erreur… et un militaire plein d’humour.',
      hint2: 'Des enfants ont décroché leur téléphone pour parler au Père Noël.',
      explain: 'En 1955, un numéro mal imprimé dans une publicité destinée aux enfants aboutit à un centre militaire. Les militaires jouèrent le jeu et la tradition du suivi du Père Noël se poursuivit.' },
    { manche: 2, country: 'États-Unis', image: '04_amerique_nord_interieur.jpg',
      question: 'La plante rouge appelée poinsettia, très populaire à Noël en Amérique du Nord, est originaire de quel pays ?',
      choices: ['Mexique', 'Canada', 'Norvège'], answer: 'A', // cahier des charges : A
      hint1: 'Ce pays se trouve en Amérique, mais pas au nord.',
      hint2: 'Un diplomate américain l’a rapportée au XIXe siècle de ce pays voisin des États-Unis.',
      explain: 'Le poinsettia est originaire du Mexique. Il est devenu un symbole majeur des fêtes en Amérique du Nord.' },
    { manche: 2, country: 'Canada (Québec)', image: '04_amerique_nord_interieur.jpg',
      question: 'Quel plat est traditionnellement associé aux réveillons québécois ?',
      choices: ordonner(['La tourtière', 'Le haggis', 'Le risotto'], 'A', 'C'), answer: 'C', // cahier des charges : A
      hint1: 'C’est un plat salé, cuit au four.',
      hint2: 'Une pâte entoure une farce de viande.',
      explain: 'La tourtière est une tourte à la viande très présente dans les traditions du temps des fêtes au Québec.' },
    { manche: 2, country: 'Canada', image: '03_amerique_nord.jpg',
      question: 'Au Canada, le « Boxing Day » est célébré…',
      choices: ordonner(['Le 26 décembre', 'Le 31 décembre', 'Le 6 janvier'], 'A', 'B'), answer: 'B', // cahier des charges : A
      hint1: 'C’est un jour férié qui suit directement une grande fête.',
      hint2: 'Au Royaume-Uni, c’était un jour d’étrennes pour les domestiques et les commerçants.',
      explain: 'Le Boxing Day, hérité de la tradition britannique, tombe le lendemain de Noël et reste très connu au Canada.' },
    { manche: 2, country: 'Amérique du Nord', image: '04_amerique_nord_interieur.jpg',
      question: 'Dans la tradition populaire nord-américaine, que fait-on lorsqu’on se retrouve sous une branche de gui ?',
      choices: ['On se serre la main', 'On s’embrasse', 'On échange une pièce'], answer: 'B', // cahier des charges : B
      hint1: 'C’est une tradition plutôt romantique.',
      hint2: 'C’est un geste d’affection qui se fait à deux.',
      explain: 'Le baiser sous le gui est devenu une tradition romantique populaire, issue de coutumes européennes plus anciennes puis largement diffusée dans le monde anglophone.' },
    // ---------------- MANCHE 3 — NOËL DANS LES PAYS NORDIQUES ----------------
    { manche: 3, country: 'Suède', image: '05_nordiques_lucie.jpg',
      question: 'En Suède, la fête de Sainte-Lucie est célébrée à quelle date ?',
      choices: ['6 décembre', '13 décembre', '24 décembre'], answer: 'B', // cahier des charges : B
      hint1: 'Sainte Lucie est la sainte de la lumière : sa fête tombe en plein cœur de l’hiver sombre.',
      hint2: 'Selon l’ancien calendrier, cette nuit passait pour la plus longue de l’année.',
      explain: 'Le 13 décembre, les processions de Lucia apportent symboliquement lumière et chants au cœur de la période la plus sombre de l’hiver.' },
    { manche: 3, country: 'Suède', image: '06_nordiques_chalet.jpg', // 05 montre la chèvre de paille : non utilisée ici
      question: 'Quel animal en paille est l’un des anciens symboles de Noël en Suède ?',
      choices: ordonner(['Un cheval', 'Une chèvre', 'Un renard'], 'B', 'C'), answer: 'C', // cahier des charges : B
      hint1: 'C’est un animal à cornes.',
      hint2: 'C’est un animal de ferme qui donne du lait… et à qui l’on prête un sacré caractère.',
      explain: 'Le « Julbock », ou bouc de Noël, est une ancienne figure du folklore scandinave et reste une décoration traditionnelle.' },
    { manche: 3, country: 'Norvège', image: '06_nordiques_chalet.jpg',
      question: 'Que cache-t-on parfois dans le riz au lait ou la bouillie de Noël en Norvège ?',
      choices: ['Une noisette', 'Une amande', 'Une pièce d’argent'], answer: 'B', // cahier des charges : B
      hint1: 'C’est un fruit sec.',
      hint2: 'On en trouve aussi dans la frangipane de la galette des rois.',
      explain: 'La personne qui trouve l’amande peut gagner un petit cochon en pâte d’amande. La bouillie est aussi traditionnellement offerte au « nisse », esprit domestique du folklore.' },
    { manche: 3, country: 'Finlande', image: '06_nordiques_chalet.jpg',
      question: 'Quelle activité fait partie du rituel de Noël pour de nombreuses familles finlandaises ?',
      choices: ordonner(['Le sauna de Noël', 'La baignade en mer obligatoire', 'Une course de traîneaux'], 'A', 'B'), answer: 'B', // cahier des charges : A
      hint1: 'C’est une activité qui se pratique au chaud.',
      hint2: 'Presque chaque maison finlandaise possède de quoi la pratiquer.',
      explain: 'Le sauna de Noël est une tradition très présente en Finlande, souvent avant ou après le repas familial.' },
    { manche: 3, country: 'Islande', image: '05_nordiques_lucie.jpg',
      question: 'Combien de « Yule Lads » ou « garçons de Noël » compte le folklore islandais ?',
      choices: ['7', '10', '13'], answer: 'C', // cahier des charges : C
      hint1: 'C’est un nombre que certains jugent porte-malheur.',
      hint2: 'Ils arrivent un par un, une nuit après l’autre, à partir du 12 décembre.',
      explain: 'Treize personnages arrivent successivement avant Noël. Les enfants peuvent laisser une chaussure près d’une fenêtre et recevoir un petit cadeau… ou quelque chose de moins agréable selon leur comportement.' },
    // ---------------- MANCHE 4 — NOËL EN ASIE ET EN AMÉRIQUE LATINE ----------------
    { manche: 4, country: 'Japon', image: '07_asie_amerique_latine.jpg',
      question: 'Quel repas est devenu étonnamment populaire pour Noël au Japon ?',
      choices: ['Le poulet frit', 'Les sushis au saumon fumé', 'Les nouilles soba froides'], answer: 'A', // cahier des charges : A
      hint1: 'Une célèbre chaîne de restauration rapide américaine en a fait une habitude.',
      hint2: 'On le mange souvent dans un seau en carton.',
      explain: 'Noël n’est pas une fête nationale au Japon mais le poulet frit et le Christmas cake sont devenus des habitudes très populaires.' },
    { manche: 4, country: 'Philippines', image: '08_monde_festif.jpg',
      question: 'Comment s’appelle la lanterne étoilée emblématique de Noël aux Philippines ?',
      choices: ordonner(['Parol', 'Tori', 'Farolito'], 'A', 'C'), answer: 'C', // cahier des charges : A
      hint1: 'Le nom est court : il ne compte que cinq lettres.',
      hint2: 'Son nom vient de l’espagnol « farol », que les Philippins ont transformé.',
      explain: 'Le « parol » est une lanterne souvent en forme d’étoile, symbole très visible de la période de Noël aux Philippines.' },
    { manche: 4, country: 'Mexique', image: '07_asie_amerique_latine.jpg',
      question: 'Que commémorent traditionnellement « Las Posadas » au Mexique ?',
      choices: ['Le voyage de Marie et Joseph cherchant un hébergement', 'L’arrivée des Rois mages à Rome', 'La première messe célébrée en Amérique'], answer: 'A', // cahier des charges : A
      hint1: '« Posada » signifie « auberge » en espagnol.',
      hint2: 'On frappe de maison en maison en chantant pour demander l’hospitalité.',
      explain: 'Les Posadas se déroulent avant Noël et rejouent symboliquement la recherche d’un abri par Marie et Joseph.' },
    { manche: 4, country: 'Mexique', image: '07_asie_amerique_latine.jpg', imageAfter: true, // les deux visuels de la manche montrent une piñata en étoile
      question: 'Dans les Posadas traditionnelles, la piñata est souvent…',
      choices: ordonner(['En forme d’étoile', 'En forme de bateau', 'En forme de cloche uniquement'], 'A', 'B'), answer: 'B', // cahier des charges : A
      hint1: 'Traditionnellement, elle comporte plusieurs pointes.',
      hint2: 'Sa forme rappelle ce qui guida les Rois mages.',
      explain: 'La piñata étoilée fait partie des images traditionnelles des Posadas mexicaines.' },
    { manche: 4, country: 'Brésil · Argentine', image: '08_monde_festif.jpg',
      question: 'Pourquoi un Noël au Brésil ou en Argentine peut-il se dérouler sous une forte chaleur ?',
      choices: ordonner(['Parce que Noël y tombe en plein été austral', 'Parce que ces pays changent de calendrier', 'Parce que Noël y est fêté en février'], 'A', 'C'), answer: 'C', // cahier des charges : A
      hint1: 'Pensez à la position de ces pays sur le globe.',
      hint2: 'Quand c’est l’hiver chez nous, c’est la saison inverse de l’autre côté de l’équateur.',
      explain: 'Dans l’hémisphère Sud, décembre correspond à l’été : les images de neige associées à Noël ne correspondent donc pas au climat local.' },
    // ---------------- MANCHE 5 — LES TRADITIONS INSOLITES À TRAVERS LE MONDE ----------------
    { manche: 5, country: 'Autriche', image: '10_traditions_monde.jpg', // 09 montre Krampus : non utilisée ici
      question: 'Quel personnage effrayant accompagne parfois Saint-Nicolas dans les traditions alpines ?',
      choices: ['Krampus', 'Jólakötturinn', 'Tomte'], answer: 'A', // cahier des charges : A
      hint1: 'Il punit les enfants pas sages pendant que Saint Nicolas récompense les autres.',
      hint2: 'Les deux autres personnages proposés viennent du nord de l’Europe, pas des Alpes.',
      explain: 'Krampus est une figure du folklore alpin, particulièrement connue en Autriche, représentée avec des cornes et une apparence inquiétante.' },
    { manche: 5, country: 'Catalogne', image: '09_traditions_insolites.jpg', // 10 montre le Tió et ses bâtons : non utilisée ici
      question: 'En Catalogne, que fait-on avec le « Tió de Nadal », une bûche décorée ?',
      choices: ordonner(['On la frappe avec des bâtons en chantant pour qu’elle « donne » des cadeaux', 'On la lance dans une rivière', 'On la suspend au sapin'], 'A', 'C'), answer: 'C', // cahier des charges : A
      hint1: 'Pendant l’Avent, on « nourrit » la bûche et on la couvre d’une couverture.',
      hint2: 'Le jour venu, les enfants chantent en tapant en rythme.',
      explain: 'Le Tió est une tradition catalane très particulière : la bûche est nourrie durant l’Avent puis frappée symboliquement pour faire apparaître friandises et petits cadeaux.' },
    { manche: 5, country: 'Islande', image: '09_traditions_insolites.jpg',
      question: 'Quelle habitude islandaise de Noël associe particulièrement les fêtes aux livres ?',
      choices: ['Offrir des livres et passer la soirée à lire', 'Brûler les vieux livres', 'Écrire son propre dictionnaire'], answer: 'A', // cahier des charges : A
      hint1: 'C’est une tradition très calme, idéale au coin du feu.',
      hint2: 'Les éditeurs islandais publient une grande partie de leurs nouveautés juste avant Noël.',
      explain: 'Le « Jólabókaflóð », littéralement « déluge de livres de Noël », désigne la forte tradition d’offrir des livres pendant les fêtes et de les lire durant la période de Noël.' },
    { manche: 5, country: 'Norvège', image: '10_traditions_monde.jpg',
      question: 'Pourquoi certaines familles norvégiennes laissent-elles un bol de bouillie de riz pendant Noël ?',
      choices: ordonner(['Pour le Fjøsnisse, esprit du folklore censé vivre dans la ferme', 'Pour attirer les oiseaux migrateurs', 'Pour refroidir la cuisine'], 'A', 'B'), answer: 'B', // cahier des charges : A
      hint1: 'Il s’agit d’un personnage du folklore.',
      hint2: 'Ce petit être protège la grange et les animaux… s’il est bien traité.',
      explain: 'Selon le folklore, il vaut mieux bien traiter ce petit esprit domestique afin qu’il ne fasse pas de mauvais tours.' },
    { manche: 5, country: 'Italie', image: '09_traditions_insolites.jpg',
      question: 'Pourquoi certains enfants italiens peuvent-ils recevoir du « charbon » de la Befana ?',
      choices: ordonner(['Il symbolise le comportement des enfants moins sages', 'C’est un ingrédient du repas', 'Il sert à allumer les cierges'], 'A', 'C'), answer: 'C', // cahier des charges : A
      hint1: 'La Befana récompense les uns et met en garde les autres.',
      hint2: 'On le reçoit quand on n’a pas été très sage dans l’année.',
      explain: 'Aujourd’hui, il s’agit souvent d’une confiserie noire imitant le charbon.' },
    // ---------------- MANCHE 6 — LES COUTUMES ET REPAS TRADITIONNELS SELON LES PAYS ----------------
    { manche: 6, country: 'Suède', image: '12_festin_noel.jpg', // 11 montre un grand buffet : non utilisée ici
      question: 'Qu’est-ce qu’un « julbord » suédois ?',
      choices: ['Un buffet de Noël composé de nombreux plats', 'Une décoration de table en bois', 'Une chanson chantée avant le repas'], answer: 'A', // cahier des charges : A
      hint1: 'En suédois, « bord » signifie « table ».',
      hint2: 'Chacun se sert à volonté parmi de nombreux plats.',
      explain: 'Le julbord peut réunir jambon de Noël, hareng, boulettes, fromages, salades et autres spécialités.' },
    { manche: 6, country: 'Finlande', image: '12_festin_noel.jpg', // 11 montre un jambon : non utilisée ici
      question: 'Quel plat de viande est très courant sur les tables de Noël finlandaises ?',
      choices: ['Le jambon rôti', 'Le mouton bouilli uniquement', 'Le poulet au curry'], answer: 'A', // cahier des charges : A
      hint1: 'C’est de la viande de porc.',
      hint2: 'On le sert souvent avec de la moutarde.',
      explain: 'Le « kinkku », jambon rôti servi souvent avec de la moutarde, est un grand classique du Noël finlandais.' },
    { manche: 6, country: 'Norvège', image: '11_repas_noel_monde.jpg',
      question: 'Parmi ces plats, lequel est traditionnel à Noël en Norvège ?',
      choices: ordonner(['Pinnekjøtt, des côtes d’agneau salées et séchées', 'Paella', 'Couscous'], 'A', 'B'), answer: 'B', // cahier des charges : A
      hint1: 'C’est une viande conservée par le sel et le séchage, une technique ancestrale du Nord.',
      hint2: 'Son nom signifie « viande à bâtonnets » : on la cuit à la vapeur sur des bâtons de bouleau.',
      explain: 'Le pinnekjøtt fait partie des grands plats de Noël norvégiens, aux côtés notamment des côtes de porc « ribbe ».' },
    { manche: 6, country: 'Italie', image: '11_repas_noel_monde.jpg', imageAfter: true, // les visuels de la manche montrent un panettone
      question: 'Quel gâteau italien originaire de Milan est aujourd’hui associé à Noël dans de nombreux pays ?',
      choices: ['Panettone', 'Cannolo', 'Tiramisu'], answer: 'A', // cahier des charges : A
      hint1: 'Il est vendu dans une boîte haute et sa forme rappelle un dôme.',
      hint2: 'Son nom évoque le mot italien « pane », le pain.',
      explain: 'Le panettone, brioche haute enrichie de raisins et fruits confits, est devenu l’une des pâtisseries de Noël italiennes les plus célèbres.' },
    { manche: 6, country: 'Royaume-Uni', image: '12_festin_noel.jpg', // 11 montre un Christmas pudding : non utilisée ici
      question: 'Quel dessert de Noël britannique est traditionnellement dense, riche en fruits secs et souvent préparé longtemps à l’avance ?',
      choices: ['Christmas pudding', 'Victoria sponge', 'Lemon drizzle cake'], answer: 'A', // cahier des charges : A
      hint1: 'On le sert souvent arrosé d’alcool et flambé.',
      hint2: 'On y glissait autrefois une pièce de monnaie porte-bonheur.',
      explain: 'Le Christmas pudding est un dessert très riche en fruits secs, épices et autres ingrédients, souvent servi flambé selon les familles.' }
  ];

  var api = { CONFIG: CONFIG, MANCHES: MANCHES, QUESTIONS: QUESTIONS, ordonner: ordonner };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.NoelData = api;
})(typeof window !== 'undefined' ? window : globalThis);
