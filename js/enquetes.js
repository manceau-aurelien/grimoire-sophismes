// Enquêtes : « Qu'est-ce qui vous ferait y croire davantage ? »
// Une affaire part de « sur parole » et gagne un pilier à chaque étape : un appui, puis plusieurs appuis.
// t = ce que quelqu'un affirme ; etapes = [ sur parole → un appui , un appui → plusieurs appuis ] ;
// bon = la preuve qui aide vraiment ; pieges = ce qui a l'air d'aider (s = le sophisme du Grimoire, s'il y en a un) ;
// fin = ce qui manque encore à la fin. Personnages et lieux fictifs.
// Règle d'or : dix copies d'une même source ne font qu'un seul appui.
const AFFAIRES = [
  { id: 'photo', t: "« Cette photo d'enfant blessé m'a bouleversé ; j'ai vérifié : elle est authentique et date d'hier. »",
    etapes: [
      { bon: { t: "Elle est sur le site d'une agence de presse, signée et datée.", x: "Vous pouvez aller voir vous-même, et un photographe engage son nom." },
        pieges: [
          { t: "La personne jure qu'elle a passé une heure entière à tout vérifier.", x: "C'est toujours sa parole : on ne sait pas comment elle a vérifié." },
          { t: "La photo a déjà été partagée 200 000 fois.", s: 'popularite', x: "Beaucoup de gens l'ont partagée, mais personne n'a forcément vérifié." }] },
      { bon: { t: "Un photographe d'une autre agence a pris la même scène sous un autre angle.", x: "Deux personnes et deux appareils : se tromper ensemble devient difficile." },
        pieges: [
          { t: "Dix sites d'information ont repris la photo de l'agence, avec le même texte.", x: "Dix copies d'une même source ne font qu'un seul appui." },
          { t: "En agrandissant la photo, on voit encore mieux les blessures.", s: 'emotion', x: "C'est plus bouleversant, pas mieux prouvé." }] }],
    fin: "Savoir où et comment l'enfant a été blessé : la photo ne le dit pas." },

  { id: 'eau', t: "« L'eau du robinet de notre ville n'est pas bonne à boire. »",
    etapes: [
      { bon: { t: "La dernière analyse, affichée en mairie, montre trop de nitrates.", x: "C'est une mesure précise, que vous pouvez aller lire." },
        pieges: [
          { t: "Le voisin répète depuis des années qu'il n'en boit jamais une goutte.", x: "Répéter une opinion n'apporte aucune mesure." },
          { t: "Personne n'a jamais prouvé que cette eau était sans danger.", s: 'ignorance', x: "Ne pas avoir de preuve du contraire, ce n'est pas avoir une preuve." }] },
      { bon: { t: "Un laboratoire indépendant a testé cinq robinets et trouve le même taux.", x: "Une autre équipe et d'autres prélèvements arrivent au même résultat." },
        pieges: [
          { t: "Un habitant a eu mal au ventre juste après en avoir bu un grand verre.", s: 'post-hoc', x: "Le mal de ventre est venu après, mais pas forcément à cause de l'eau." },
          { t: "Le journal local a publié l'analyse affichée en mairie.", x: "C'est la même analyse, lue ailleurs : toujours un seul appui." }] }],
    fin: "Savoir si le taux est trop élevé toute l'année, ou seulement ce mois-ci." },

  { id: 'complement', t: "« Ce complément alimentaire améliore la mémoire. »",
    etapes: [
      { bon: { t: "Dans un essai sur 300 personnes, il fait mieux qu'un faux comprimé.", x: "On a comparé deux groupes : c'est une vraie mesure, pas une impression." },
        pieges: [
          { t: "Un acteur célèbre raconte qu'il en prend tous les matins avant ses répétitions.", s: 'autorite', x: "Il est célèbre, mais il n'est pas spécialiste de la mémoire." },
          { t: "Il est fabriqué uniquement avec des plantes naturelles.", s: 'nature', x: "Naturel ne veut pas dire efficace." }] },
      { bon: { t: "Une équipe sans lien avec le fabricant a refait l'essai : même effet.", x: "D'autres personnes, qui n'ont rien à vendre, trouvent la même chose." },
        pieges: [
          { t: "Le fabricant présente l'essai sur une belle page, avec des courbes en couleurs.", x: "La présentation est plus jolie, l'essai est le même." },
          { t: "Trois clients racontent qu'ils ne perdent plus leurs clés.", s: 'anecdote', x: "Trois histoires choisies ne remplacent pas une comparaison." }] }],
    fin: "Savoir si l'effet est assez grand pour se remarquer, et s'il dure." },

  { id: 'cambriolages', t: "« Il y a de plus en plus de cambriolages dans notre quartier. »",
    etapes: [
      { bon: { t: "Les chiffres du commissariat : 12 l'an dernier, 21 cette année.", x: "On compare deux années avec des chiffres qu'on peut demander." },
        pieges: [
          { t: "Deux de mes amis ont été cambriolés le même mois, à deux rues d'ici.", s: 'generalisation', x: "Deux cas ne disent pas si le nombre augmente dans tout le quartier." },
          { t: "Au marché, tout le monde ne parle que de ça.", s: 'popularite', x: "On peut en parler beaucoup sans qu'il y en ait davantage." }] },
      { bon: { t: "Les assureurs du quartier reçoivent, eux aussi, bien plus de déclarations.", x: "Une autre source, qui compte à sa façon, fait le même constat." },
        pieges: [
          { t: "Le maire promet d'agir contre les cambriolages dès le mois prochain.", x: "Une promesse montre qu'il s'en occupe, pas que le nombre monte." },
          { t: "Une habitante raconte sa nuit d'angoisse après un vol.", s: 'emotion', x: "Son histoire touche, mais elle ne compte pas les cambriolages." }] }],
    fin: "Comparer sur plusieurs années : une seule hausse peut être un hasard." },

  { id: 'pont', t: "« Ce vieux pont est dangereux. »",
    etapes: [
      { bon: { t: "Un ingénieur l'a inspecté en mars : deux câbles sont rouillés.", x: "Un spécialiste a regardé ce pont-là, et on peut lire son rapport." },
        pieges: [
          { t: "Il suffit de le regarder cinq minutes pour comprendre qu'il ne tiendra pas.", x: "C'est une impression : un pont laid peut être solide." },
          { t: "Un autre vieux pont s'est effondré dans un pays voisin.", s: 'fausse-analogie', x: "Un autre pont, un autre entretien : ça ne dit rien de celui-ci." }] },
      { bon: { t: "Des capteurs montrent qu'il bouge plus que l'an dernier.", x: "C'est une mesure différente de l'inspection, et elle va dans le même sens." },
        pieges: [
          { t: "L'ingénieur a répété ses conclusions à la télévision, devant des millions de gens.", x: "Même personne, même inspection : le redire n'ajoute pas de preuve." },
          { t: "S'il tombait un jour de marché, ce serait une catastrophe.", s: 'peur', x: "Imaginer le pire ne dit pas si le pont est abîmé." }] }],
    fin: "Savoir s'il faut le fermer ou le réparer : c'est une décision, plus un fait." },

  { id: 'lecture', t: "« Cette méthode apprend à lire plus vite. »",
    etapes: [
      { bon: { t: "On a comparé quarante classes, avec et sans : la méthode donne deux mois d'avance.", x: "On compare des classes entre elles : c'est une vraie mesure." },
        pieges: [
          { t: "C'est la toute dernière méthode, sortie cette année.", x: "Nouveau ne veut pas dire meilleur." },
          { t: "Ma fille l'a suivie l'an dernier, et elle lit déjà des romans.", s: 'anecdote', x: "Elle aurait peut-être aussi bien appris avec une autre méthode." }] },
      { bon: { t: "Dans un autre pays, des chercheurs trouvent la même avance.", x: "D'autres classes et d'autres chercheurs : le résultat ne tient pas au hasard." },
        pieges: [
          { t: "Les maîtres des quarante classes trouvent la méthode agréable et bien illustrée.", x: "On peut aimer une méthode sans que les élèves apprennent plus vite." },
          { t: "L'auteur de la méthode se dit absolument certain de son résultat.", x: "Sa certitude n'est pas une mesure, et c'est lui qui vend la méthode." }] }],
    fin: "Savoir si l'avance existe encore l'année suivante." },

  { id: 'piscine', t: "« La maire de Valbrume a dit qu'elle voulait fermer la piscine. »",
    etapes: [
      { bon: { t: "Une vidéo de la réunion, où on l'entend dire la phrase entière.", x: "Vous pouvez l'écouter vous-même, sans coupure." },
        pieges: [
          { t: "Un internaute a publié la phrase entre guillemets, à côté d'une photo de la maire.", x: "N'importe qui peut ajouter des guillemets : on ne sait pas d'où vient la phrase." },
          { t: "Franchement, ça lui ressemble bien.", s: 'ad-hominem', x: "Ce qu'on pense d'elle ne prouve pas ce qu'elle a dit." }] },
      { bon: { t: "Le compte rendu officiel de la réunion contient la même phrase.", x: "Quelqu'un d'autre l'a notée, sans passer par la vidéo." },
        pieges: [
          { t: "La vidéo a été regardée 50 000 fois en deux jours.", s: 'popularite', x: "Le nombre de vues n'ajoute rien à ce que montre la vidéo." },
          { t: "Un extrait de cinq secondes de cette vidéo circule aussi sur les réseaux.", x: "C'est la même vidéo, en moins complet." }] }],
    fin: "Savoir si c'est décidé, ou seulement envisagé." },

  { id: 'voisin', t: "« C'est le nouveau voisin qui raye les voitures. »",
    etapes: [
      { bon: { t: "Une caméra a filmé quelqu'un qui lui ressemble, une clé à la main.", x: "Il y a enfin quelque chose à regarder, même si une ressemblance peut tromper." },
        pieges: [
          { t: "Les premières rayures sont apparues juste après son arrivée dans l'immeuble.", s: 'post-hoc', x: "Après son arrivée ne veut pas dire à cause de lui." },
          { t: "Il ne dit jamais bonjour à personne.", s: 'ad-hominem', x: "Être désagréable ne prouve pas qu'on raye des voitures." }] },
      { bon: { t: "Un passant, qui n'a pas vu la vidéo, l'a reconnu et décrit la même scène.", x: "La caméra et le témoin ne se sont pas influencés : ce sont deux appuis." },
        pieges: [
          { t: "Trois voisins ont regardé la vidéo ensemble et pensent tous que c'est lui.", x: "Trois avis sur la même vidéo : toujours un seul appui." },
          { t: "On lui a demandé de prouver son innocence, et il n'a pas pu.", s: 'charge-preuve', x: "C'est à celui qui accuse d'apporter la preuve." }] }],
    fin: "Écouter sa réponse : il a peut-être une explication ou un alibi." },

  { id: 'tableau', t: "« Ce tableau trouvé au grenier a trois cents ans. »",
    etapes: [
      { bon: { t: "Un laboratoire a daté la toile : elle est de cette époque.", x: "C'est une mesure faite sur le tableau lui-même." },
        pieges: [
          { t: "Dans la famille, on l'a toujours dit, de génération en génération.", s: 'tradition', x: "Une histoire ancienne peut être fausse depuis le début." },
          { t: "Le cadre a vraiment l'air très ancien, avec ses dorures abîmées.", x: "C'est une impression, et un cadre se change." }] },
      { bon: { t: "Un inventaire de 1740 décrit ce tableau, avec ses dimensions.", x: "Un document et une mesure : deux preuves très différentes qui se recoupent." },
        pieges: [
          { t: "Un antiquaire a lu le rapport du laboratoire et le trouve très convaincant.", x: "Il s'appuie sur la même analyse : toujours un seul appui." },
          { t: "S'il est vraiment de cette époque, il vaut une fortune.", x: "On aimerait que ce soit vrai, mais ça ne le prouve pas." }] }],
    fin: "Savoir qui l'a peint." },

  { id: 'chaleur', t: "« Il fait plus chaud ici qu'il y a cinquante ans. »",
    etapes: [
      { bon: { t: "Les relevés de la station météo, année par année depuis 1970.", x: "Ce sont des mesures, faites au même endroit pendant tout ce temps." },
        pieges: [
          { t: "L'été dernier, on a étouffé pendant trois semaines, même la nuit.", s: 'generalisation', x: "Un seul été ne dit rien de cinquante années." },
          { t: "Mon grand-père se souvient très bien des hivers de son enfance.", s: 'anecdote', x: "Un souvenir n'est pas une mesure, surtout après cinquante ans." }] },
      { bon: { t: "Les vendanges de la région commencent trois semaines plus tôt qu'à l'époque.", x: "C'est un signe très différent du thermomètre, et il raconte la même chose." },
        pieges: [
          { t: "Les journaux et la télévision parlent du climat presque tous les jours.", x: "Ils parlent du monde entier : ça ne mesure pas ce qui se passe ici." },
          { t: "Au café, tous les clients sont d'accord là-dessus.", s: 'popularite', x: "Être nombreux à le penser n'est pas une mesure." }] }],
    fin: "Chercher la cause : mesurer une hausse ne dit pas d'où elle vient." },

  { id: 'tramway', t: "« Les habitants veulent un tramway. »",
    etapes: [
      { bon: { t: "Un institut a tiré au sort 800 habitants : 61 % sont pour.", x: "Le tirage au sort donne sa chance à chaque avis." },
        pieges: [
          { t: "À la réunion des partisans du tramway, toute la salle s'est levée pour applaudir.", s: 'generalisation', x: "On n'a entendu que ceux qui étaient déjà pour." },
          { t: "Ceux qui sont contre ne pensent qu'à leur voiture.", s: 'ad-hominem', x: "On attaque les opposants, on ne compte pas les avis." }] },
      { bon: { t: "Un deuxième sondage, commandé par d'autres, donne 59 %.", x: "D'autres habitants tirés au sort, et presque le même résultat." },
        pieges: [
          { t: "L'institut qui a fait le sondage est connu et respecté depuis cinquante ans.", x: "Sa réputation rassure, mais c'est toujours un seul sondage." },
          { t: "Presque toutes les grandes villes ont déjà le leur.", s: 'popularite', x: "Ce que font les autres villes ne dit pas ce que veulent ces habitants." }] }],
    fin: "Savoir s'ils sont prêts à en payer le prix : la question ne le disait pas." },

  { id: 'sieste', t: "« Une courte sieste rend plus attentif l'après-midi. »",
    etapes: [
      { bon: { t: "Dans une étude, 60 personnes font moins d'erreurs les jours de sieste.", x: "On a compté les erreurs avec et sans sieste : c'est une vraie mesure." },
        pieges: [
          { t: "C'est du bon sens : on a forcément l'esprit plus clair après avoir dormi un peu.", x: "Ça paraît logique, mais personne n'a encore mesuré." },
          { t: "Plusieurs grands patrons en font une chaque jour.", s: 'autorite', x: "Ils savent diriger une entreprise, pas mesurer l'attention." }] },
      { bon: { t: "Un autre laboratoire trouve la même chose avec des infirmières.", x: "D'autres chercheurs et d'autres personnes : les deux études se recoupent." },
        pieges: [
          { t: "Le livre qui raconte cette étude s'est vendu à un million d'exemplaires.", s: 'popularite', x: "Un livre très lu ne rend pas l'étude plus solide." },
          { t: "Depuis que je fais la sieste, je me sens vraiment en pleine forme.", s: 'anecdote', x: "Une seule personne, et rien de mesuré." }] }],
    fin: "Essayer sur vous : une moyenne ne dit pas tout d'une personne." },

  { id: 'telephone', t: "« Ce modèle de téléphone tombe vite en panne. »",
    etapes: [
      { bon: { t: "Une association en a suivi 400 : ils lâchent plus souvent que les autres modèles.", x: "Beaucoup d'appareils, et une comparaison avec les autres." },
        pieges: [
          { t: "Le mien a lâché au bout de six mois, sans même être tombé.", s: 'generalisation', x: "Un seul téléphone peut être un mauvais numéro." },
          { t: "Il est fabriqué dans un pays où l'on travaille mal.", s: 'genetique', x: "L'origine ne dit rien de ce modèle." }] },
      { bon: { t: "Les réparateurs de trois villes en reçoivent bien plus que d'autres.", x: "Les réparateurs n'ont pas fait le test : c'est une source différente." },
        pieges: [
          { t: "Le vendeur du magasin d'en face le déconseille à tous ses clients.", x: "C'est sa parole, et il préfère peut-être vendre autre chose." },
          { t: "Des milliers de gens ont partagé l'article de l'association.", s: 'popularite', x: "C'est toujours le même test, vu par plus de monde." }] }],
    fin: "Savoir si les téléphones fabriqués cette année ont le même défaut." },

  { id: 'village', t: "« Il y a un village englouti au fond de ce lac. »",
    etapes: [
      { bon: { t: "Une carte de 1890 montre un village à cet endroit.", x: "C'est un document précis, qu'on peut consulter." },
        pieges: [
          { t: "Les anciens racontent qu'on entend parfois sonner les cloches sous l'eau.", s: 'tradition', x: "Une légende peut durer très longtemps sans être vraie." },
          { t: "Personne n'a jamais prouvé qu'il n'y en avait pas.", s: 'ignorance', x: "Ne pas avoir de preuve du contraire, ce n'est pas avoir une preuve." }] },
      { bon: { t: "Des plongeurs ont filmé des murs au fond du lac.", x: "Une carte et des images : deux preuves très différentes qui se recoupent." },
        pieges: [
          { t: "Un roman à succès raconte la dernière nuit du village et de ses habitants.", x: "Un roman invente : il est peut-être parti de la légende." },
          { t: "La carte de 1890 est exposée au musée de la région.", x: "C'est la même carte, sous une vitre." }] }],
    fin: "Savoir quand l'eau est montée, et ce que sont devenus les habitants." },

  { id: 'incendie', t: "« Un incendie a détruit l'école du village cette nuit. »",
    etapes: [
      { bon: { t: "Les pompiers ont publié un message, avec l'adresse et l'heure.", x: "La source est nommée, bien placée pour savoir, et on peut lire son message." },
        pieges: [
          { t: "Le message est en majuscules et demande de prévenir vite tous ses proches.", s: 'peur', x: "L'urgence pousse à partager, pas à vérifier." },
          { t: "Ma cousine l'a reçu de trois amis différents dans la même matinée.", x: "Les trois ont peut-être reçu le même message." }] },
      { bon: { t: "Une journaliste est allée sur place et a photographié les dégâts.", x: "Elle a vu par elle-même, sans recopier les pompiers." },
        pieges: [
          { t: "Cinq comptes ont recopié mot pour mot le message des pompiers.", x: "Cinq copies d'une même source ne font qu'un seul appui." },
          { t: "Le bâtiment était vieux, ça devait finir par arriver.", s: 'non-sequitur', x: "Être vieux ne prouve pas qu'il a brûlé cette nuit." }] }],
    fin: "Connaître la cause : l'enquête prendra du temps." },
];
