(function quitModule(){
'use strict';
const KEY='livequest-renouveau-v1', DAY=86400000;
const kinds={cannabis:{name:'Cannabis',unit:'joints',color:'#9FEE66'},tabac:{name:'Tabac',unit:'cigarettes',color:'#54D9FF'}};
const milestones=[1/24,.25,.5,1,2,3,5,7,10,14,17,21,25,30,45,60,75,90,100,180,365];
const titles=['Le déclic','Premier refuge','Une demi-journée','Premier jour de liberté','La résistance','Le cap difficile','La détermination','Première semaine','Les deux chiffres','Deux semaines','Une nouvelle dynamique','Trois semaines','En route vers le mois','Renaissance','L’ancrage','La métamorphose','La constance','Nouveau chapitre','Centurion','Six mois de liberté','Une nouvelle vie'];
const health={
 "tabac": [
  {
   "title": "Les premières 72 heures",
   "steps": [
    [
     0.013888888888888888,
     "20 min",
     "Cœur",
     "Un premier répit",
     "Le rythme cardiaque et la tension artérielle commencent souvent à diminuer.",
     "who"
    ],
    [
     0.3333333333333333,
     "8–12 h",
     "Oxygénation",
     "Moins de monoxyde de carbone",
     "Le taux de monoxyde de carbone sanguin baisse rapidement si tu ne respires plus d’autres fumées. L’oxygénation peut s’améliorer.",
     "tis"
    ],
    [
     1,
     "24 h",
     "Nicotine",
     "Une journée sans cigarette",
     "La nicotine sanguine peut avoir disparu si tu n’utilises aucune autre source de nicotine. Les substituts peuvent aider contre le manque sans exposer aux fumées.",
     "cdc"
    ],
    [
     2,
     "48 h",
     "Sens",
     "Retrouver les goûts et les odeurs",
     "Le goût et l’odorat peuvent commencer à s’affiner. Observe simplement tes sensations lors d’un repas.",
     "tis"
    ],
    [
     3,
     "72 h",
     "Souffle et manque",
     "Passer le cap des trois jours",
     "Les bronches peuvent se relâcher et le souffle devenir plus facile. Le manque de nicotine est souvent fort pendant les trois premiers jours : ne confonds pas difficulté et échec.",
     "tis"
    ]
   ]
  },
  {
   "title": "Les premières semaines et les premiers mois",
   "steps": [
    [
     7,
     "7 jours",
     "Habitudes",
     "Une semaine sans fumée",
     "Célèbre une semaine de nouvelles habitudes. Repère les moments où tu avais automatiquement envie de fumer.",
     ""
    ],
    [
     14,
     "2–12 semaines",
     "Circulation",
     "Une circulation en amélioration",
     "Sur cette période, la circulation sanguine et les capacités respiratoires peuvent progresser. Il n’est pas nécessaire de ressentir un changement au bout de 14 jours.",
     "who"
    ],
    [
     21,
     "3 semaines",
     "Manque",
     "Sortir du pic de manque",
     "L’intensité du manque nicotinique tend à diminuer au cours des premières semaines. Les envies liées aux situations peuvent persister.",
     "tisWithdrawal"
    ],
    [
     30,
     "1–9 mois",
     "Poumons",
     "Les voies respiratoires récupèrent",
     "La toux et l’essoufflement peuvent s’atténuer sur plusieurs mois. Une toux persistante ou inhabituelle mérite un avis médical.",
     "who"
    ],
    [
     42,
     "6–8 semaines",
     "Nicotine",
     "Vers un manque physique plus discret",
     "Les symptômes physiques du manque s’estompent souvent progressivement jusqu’à cette période, avec une grande variation individuelle.",
     "tisWithdrawal"
    ]
   ]
  },
  {
   "title": "Protéger ta santé à long terme",
   "steps": [
    [
     365,
     "1–2 ans",
     "Cœur",
     "Risque cardiovasculaire en baisse",
     "Le risque de crise cardiaque diminue fortement par rapport à la poursuite du tabagisme.",
     "cdc"
    ],
    [
     1095,
     "3–6 ans",
     "Cœur",
     "Protection cardiovasculaire durable",
     "L’excès de risque de maladie coronarienne diminue nettement sur cette période ; il dépend aussi des autres facteurs de risque.",
     "cdc"
    ],
    [
     1825,
     "5–10 ans",
     "AVC et cancers",
     "Le risque continue de reculer",
     "Le risque d’AVC baisse et l’excès de risque de plusieurs cancers ORL peut être réduit de moitié.",
     "cdc"
    ],
    [
     3650,
     "10–15 ans",
     "Poumons",
     "Moins de risque de cancer du poumon",
     "L’excès de risque de cancer du poumon est environ divisé par deux sur cette période, comparé à la poursuite du tabac.",
     "cdc"
    ],
    [
     5475,
     "15 ans",
     "Cœur",
     "Un bénéfice qui s’inscrit dans le temps",
     "Le risque coronarien peut se rapprocher de celui des personnes qui ne fument pas. Ton histoire médicale et tes autres facteurs de risque restent importants.",
     "who"
    ]
   ]
  }
 ],
 "cannabis": [
  {
   "title": "Traverser les premiers jours",
   "steps": [
    [
     0,
     "Jour 0",
     "Départ",
     "Une décision qui compte",
     "Tu interromps tes nouvelles prises de cannabis ; cela ne signifie pas que le THC a disparu de ton organisme. Prépare une activité ou un soutien pour les moments difficiles.",
     "disGuide"
    ],
    [
     1,
     "24–48 h",
     "Sevrage",
     "Comprendre les premières réactions",
     "Chez les consommateurs réguliers, le manque peut apparaître : nervosité, sommeil perturbé, baisse d’appétit ou irritabilité. Certaines personnes ressentent peu de symptômes.",
     "review"
    ],
    [
     2,
     "Jours 2–6",
     "Humeur et sommeil",
     "Tenir pendant la période la plus intense",
     "Les symptômes culminent souvent pendant cette période. Préserve tes routines, et demande de l’aide si cela devient difficile à supporter.",
     "review"
    ],
    [
     7,
     "7 jours",
     "Mémoire",
     "Retrouver de nouveaux repères",
     "Une étude chez des jeunes de 16–25 ans a observé une amélioration de l’apprentissage verbal dès la première semaine. Ce résultat ne garantit ni un effet individuel ni une amélioration de l’attention.",
     "memory"
    ]
   ]
  },
  {
   "title": "Retrouver ton équilibre",
   "steps": [
    [
     14,
     "2 semaines",
     "Sommeil",
     "Vers des nuits plus stables",
     "Beaucoup de symptômes commencent à s’apaiser vers la deuxième semaine. Les rêves intenses et les difficultés de sommeil peuvent durer davantage.",
     "disSleep"
    ],
    [
     21,
     "3 semaines",
     "Sevrage",
     "Un cap sur le manque",
     "Chez les gros consommateurs, des symptômes peuvent encore durer trois semaines ou plus. Tu peux être sur la bonne voie même si tu ne te sens pas encore mieux.",
     "review"
    ],
    [
     28,
     "4 semaines",
     "Rythme de vie",
     "Un mois de reconstruction",
     "Le sevrage dure souvent de une à quatre semaines, parfois davantage. Fais le point sur le sommeil, l’humeur, les envies et tes activités au lieu de te fixer un résultat obligatoire.",
     "disSleep"
    ],
    [
     42,
     "6 semaines",
     "Habitudes",
     "Construire tes alternatives",
     "Objectif personnel : identifie deux activités ou habitudes qui remplacent les moments de consommation, et conserve celles qui t’aident vraiment.",
     "disGuide"
    ]
   ]
  },
  {
   "title": "Faire durer le changement",
   "steps": [
    [
     90,
     "3 mois",
     "Concentration et énergie",
     "Un trimestre à ton rythme",
     "Objectif personnel : compare tes propres notes de sommeil, de concentration, de motivation et d’envies avec tes premiers jours.",
     ""
    ],
    [
     180,
     "6 mois",
     "Équilibre",
     "Consolider tes nouvelles habitudes",
     "Objectif personnel : fais le bilan des situations qui déclenchent encore l’envie et des personnes ou activités qui t’aident.",
     ""
    ],
    [
     365,
     "1 an",
     "Bilan",
     "Une année de chemin parcouru",
     "Objectif personnel : célèbre tes efforts, identifie ce qui a changé dans ta vie et ce que tu veux continuer à construire.",
     ""
    ]
   ]
  }
 ]
};
const healthSources={
 "who": [
  "OMS",
  "https://www.who.int/news-room/questions-and-answers/item/tobacco-health-benefits-of-smoking-cessation"
 ],
 "cdc": [
  "CDC",
  "https://www.cdc.gov/tobacco/about/benefits-of-quitting.html"
 ],
 "tis": [
  "Tabac Info Service · bénéfices",
  "https://www.tabac-info-service.fr/questions-reponses/04_questions-mises-en-ligne/benefice-arret-tabac"
 ],
 "tisWithdrawal": [
  "Tabac Info Service · manque",
  "https://www.tabac-info-service.fr/questions-reponses/04_questions-mises-en-ligne/manque-a-la-nicotine"
 ],
 "review": [
  "Revue clinique · Addiction (2022)",
  "https://pmc.ncbi.nlm.nih.gov/articles/PMC9110555/"
 ],
 "disGuide": [
  "Drogues Info Service · conseils",
  "https://www.drogues-info-service.fr/content/view/pdf/165377"
 ],
 "disSleep": [
  "Drogues Info Service · sevrage",
  "https://www.drogues-info-service.fr/Vos-Questions-Nos-Reponses/Sevrage-cannabis-insomnie-et-troubles-digestifs"
 ],
 "memory": [
  "Étude sur la mémoire (2018)",
  "https://pubmed.ncbi.nlm.nih.gov/30408351/"
 ],
 "lungs": [
  "Étude sur la respiration (2015)",
  "https://pubmed.ncbi.nlm.nih.gov/25837035/"
 ]
};
const discoveries={
 "cannabis": [
  [
   0,
   "Départ",
   "Tu as lancé ton voyage",
   "Le changement commence avec ta décision, pas avec un organisme débarrassé de toute trace.",
   ""
  ],
  [
   0.041666666666666664,
   "1 heure",
   "Une heure, c’est déjà quelque chose",
   "Repère le contexte où tu aurais habituellement fumé, sans te juger.",
   "disGuide"
  ],
  [
   0.25,
   "6 heures",
   "Tu n’es pas ton envie",
   "Lorsqu’une envie arrive, change de lieu, lance une activité courte ou appelle quelqu’un.",
   "disGuide"
  ],
  [
   0.5,
   "12 heures",
   "Des traces ne veulent pas dire des effets",
   "Le test urinaire recherche surtout le métabolite THC-COOH. Sa présence ne dit pas quand tu as consommé ni si tu es encore sous l’effet du cannabis.",
   "toxicology"
  ],
  [
   1,
   "24 heures",
   "Une journée de nouvelles habitudes",
   "Une journée sans nouvelle consommation est une vraie étape, même si des traces restent détectables ou si tu ressens du manque.",
   ""
  ],
  [
   2,
   "48 heures",
   "Le sommeil peut changer",
   "Insomnie, réveils et rêves intenses peuvent accompagner le sevrage. Une nuit difficile n’annule pas ta progression.",
   "review"
  ],
  [
   3,
   "3 jours",
   "Le double sevrage",
   "Si tes joints contenaient du tabac, le manque de nicotine peut se superposer au sevrage du cannabis. Un pharmacien ou un médecin peut t’aider.",
   "disGuide"
  ],
  [
   5,
   "5 jours",
   "La période intense ne dure pas toujours",
   "Les premiers symptômes culminent souvent entre les jours 2 et 6, mais certains durent davantage. Chaque journée traversée compte.",
   "review"
  ],
  [
   7,
   "7 jours",
   "Une semaine pour toi",
   "Une étude chez des jeunes de 16 à 25 ans a observé un bénéfice possible sur l’apprentissage verbal dès la première semaine, sans amélioration démontrée de l’attention.",
   "memory"
  ],
  [
   10,
   "10 jours",
   "Créer un nouveau réflexe",
   "Objectif personnel : choisis un petit rituel avant le travail, comme ranger ton bureau ou commencer une tâche de 15 minutes, à la place du rituel de consommation.",
   ""
  ],
  [
   14,
   "2 semaines",
   "Écouter ton propre rythme",
   "Le sommeil et l’humeur ne s’améliorent pas tous au même moment. Note tes changements réels ; ils comptent davantage qu’un calendrier théorique.",
   "review"
  ],
  [
   21,
   "3 semaines",
   "Les symptômes ont leur propre calendrier",
   "Après un usage important, certains symptômes persistent trois semaines ou plus. Demander de l’aide n’est pas reculer.",
   "review"
  ],
  [
   30,
   "30 jours",
   "Sevrage et dépistage : deux choses différentes",
   "Même après un mois d’arrêt, des métabolites urinaires peuvent encore être détectés après un usage régulier. Ce n’est pas une preuve de consommation récente ni un échec du sevrage.",
   "detection"
  ],
  [
   45,
   "45 jours",
   "Prendre du recul",
   "Regarde tes anciennes habitudes et ton journal : qu’est-ce qui a changé dans ton quotidien, tes dépenses, tes moments libres ou ta capacité à te mettre au travail ?",
   ""
  ],
  [
   60,
   "60 jours",
   "Le souffle a aussi son histoire",
   "L’arrêt ou la réduction d’un usage fumé régulier a été associé à moins de toux, d’expectorations et de sifflements respiratoires. Aucun délai individuel n’est garanti.",
   "lungs"
  ],
  [
   70,
   "70 jours",
   "Un repère, pas un certificat",
   "Les 30 à 70 jours décrits pour la détection urinaire après usage régulier restent indicatifs. Même à ce stade, le compteur ne permet pas de conclure à un résultat négatif.",
   "detection"
  ],
  [
   90,
   "3 mois",
   "Ton nouveau quotidien",
   "Fais le bilan de trois mois : sommeil, budget, projets et situations que tu sais désormais traverser autrement.",
   ""
  ],
  [
   180,
   "6 mois",
   "Une habitude qui te ressemble",
   "Identifie les stratégies qui t’aident encore et les moments où un soutien reste utile.",
   ""
  ],
  [
   365,
   "1 an",
   "Une année de décisions",
   "Reconnais le chemin parcouru, les difficultés traversées et les choses que tu souhaites continuer à construire.",
   ""
  ]
 ],
 "tabac": [
  [
   0,
   "Départ",
   "Tu reprends la main",
   "Ton arrêt n’est pas un examen à réussir d’un seul coup. Tu peux te préparer, demander de l’aide et progresser à ton rythme.",
   ""
  ],
  [
   0.013888888888888888,
   "20 minutes",
   "Le cœur a déjà un répit",
   "La fréquence cardiaque commence souvent à baisser peu après la dernière cigarette. Tu n’as pas besoin de le ressentir pour que ton effort compte.",
   "who"
  ],
  [
   0.041666666666666664,
   "1 heure",
   "L’envie est une vague",
   "Une pulsion liée au manque de nicotine dure souvent quelques minutes. Elle peut revenir ; le minuteur SOS peut t’aider à traverser le moment.",
   "craving"
  ],
  [
   0.5,
   "12 heures",
   "La fumée n’est pas la nicotine",
   "Les substituts nicotiniques ne contiennent pas la fumée de combustion des cigarettes. Un professionnel peut t’aider à limiter le manque.",
   "tisWithdrawal"
  ],
  [
   1,
   "24 heures",
   "Ta première journée",
   "Pense à une chose concrète que tu peux refaire demain pour te faciliter la tâche.",
   ""
  ],
  [
   2,
   "48 heures",
   "Un autre goût",
   "Le goût et l’odorat peuvent commencer à s’améliorer après l’arrêt. Observe simplement ce que tu remarques en mangeant ou en te promenant.",
   "tis"
  ],
  [
   3,
   "3 jours",
   "Le manque n’est pas un verdict",
   "Le manque nicotinique est souvent particulièrement intense durant les premiers jours. Cela ne signifie pas que tu seras toujours aussi tenté de fumer.",
   "tisWithdrawal"
  ],
  [
   7,
   "7 jours",
   "Une semaine accomplie",
   "Pense à un geste ou à une activité qui t’a aidé à ne pas allumer de cigarette.",
   ""
  ],
  [
   14,
   "2 semaines",
   "Un peu plus de souffle",
   "La circulation et la fonction respiratoire peuvent s’améliorer progressivement dans les semaines après l’arrêt, sans que ce soit toujours perceptible.",
   "who"
  ],
  [
   21,
   "3 semaines",
   "De nouveaux automatismes",
   "Les envies peuvent devenir moins liées au manque physique et davantage à une situation familière. Prépare une réponse différente pour ces moments.",
   "craving"
  ],
  [
   30,
   "30 jours",
   "Un mois de décisions",
   "Regarde tes économies estimées et ton journal. Choisis une récompense qui a du sens pour toi.",
   ""
  ],
  [
   56,
   "8 semaines",
   "Continuer même quand c’est plus simple",
   "Chez beaucoup de personnes, le manque physique s’atténue avec le temps. Les habitudes et déclencheurs peuvent rester présents.",
   "tisWithdrawal"
  ],
  [
   90,
   "3 mois",
   "Ton souffle à ton rythme",
   "Au fil des mois, la toux et l’essoufflement peuvent diminuer. Si une gêne persiste ou t’inquiète, parle-en à un professionnel de santé.",
   "who"
  ],
  [
   180,
   "6 mois",
   "Six mois, de nouvelles routines",
   "Fais le bilan de ce que tu as gagné et des situations que tu sais désormais vivre autrement.",
   ""
  ],
  [
   365,
   "1 an",
   "Une année de décisions",
   "Le risque cardiovasculaire diminue avec la poursuite de l’arrêt. Célèbre ton année sans en faire une garantie médicale individuelle.",
   "cdc"
  ]
 ]
};
const encouragement={
 "cannabis": {
  "prep": [
   "Prépare ton terrain. Tu n’as pas besoin que tout soit parfait pour commencer.",
   "Anticipe un moment où tu fumes habituellement : que pourrais-tu faire à la place ?",
   "Choisis une personne à qui parler si le manque devient lourd."
  ],
  "early": [
   "Concentre-toi sur aujourd’hui. Pas sur les trois prochains mois.",
   "Une envie n’est pas un ordre. Attends un peu, change d’activité, respire tranquillement.",
   "Même si tu ne ressens pas encore de bénéfice, le temps sans nouvelle consommation compte.",
   "Tu n’as pas besoin d’être productif à tout prix pendant cette période. Avance un petit pas à la fois."
  ],
  "mid": [
   "Ce qui était automatique peut devenir un choix. Observe les petits changements.",
   "Une mauvaise nuit n’efface pas tes bonnes décisions.",
   "Une petite tâche terminée, une balade, un appel : ce sont aussi des victoires.",
   "Tu peux être fier de toi même si certaines envies sont encore là."
  ],
  "long": [
   "Regarde ce que tu as construit depuis ton premier jour.",
   "Continue à investir le temps retrouvé dans ce qui compte pour toi.",
   "Demander du soutien fait partie du changement, même après plusieurs mois.",
   "Il ne s’agit pas de ne jamais douter, mais d’avoir des outils pour traverser les doutes."
  ]
 },
 "tabac": {
  "prep": [
   "Ta date est un point de départ. Prépare les moments où tu fumes par réflexe.",
   "Prends le temps de réfléchir à ce que tu veux retrouver grâce à cet arrêt.",
   "Un professionnel de santé peut t’aider à anticiper le manque."
  ],
  "early": [
   "Une cigarette évitée après l’autre. C’est comme ça que tu avances.",
   "Sur une envie difficile, fais une pause : quelques minutes peuvent aider.",
   "Tu n’as pas besoin d’avoir une journée parfaite pour continuer ton parcours.",
   "Le manque peut être inconfortable ; tu peux demander de l’aide pour le traverser."
  ],
  "mid": [
   "Fais attention aux petits moments où tu n’as même pas pensé à fumer.",
   "Les nouveaux automatismes se construisent avec la répétition.",
   "Ton record est une preuve d’efforts, même après un écart.",
   "Tu reprends une décision à la fois, sans avoir à tout contrôler."
  ],
  "long": [
   "Protège les habitudes qui te font du bien.",
   "Valorise le temps, l’argent et l’attention retrouvés.",
   "Un nouveau défi n’annule pas ton parcours.",
   "Célèbre le chemin parcouru sans oublier les outils qui t’ont aidé."
  ]
 }
};
Object.assign(healthSources,{"detection":["Drogues Info Service · délais de détection","https://www.drogues-info-service.fr/Tout-savoir-sur-les-drogues/Le-depistage-des-drogues/Tableau-des-durees-de-positivite"],"toxicology":["Collège américain de toxicologie médicale (2020)","https://pmc.ncbi.nlm.nih.gov/articles/PMC7099115/"],"craving":["Tabac Info Service · envies","https://www.tabac-info-service.fr/questions-reponses/04_questions-mises-en-ligne/j-ai-une-envie-de-fumer-que-puis-je-faire"],"disGuide":["Drogues Info Service · conseils","https://www.drogues-info-service.fr/Actualites/Arret-du-cannabis-8-conseils-pour-vous-aider"]});
const cannabisDays=[
 [
  1,
  "Départ",
  "Une journée pour toi",
  "Le manque peut se manifester dès les premières 24 à 48 heures, ou rester discret.",
  "review"
 ],
 [
  2,
  "Sommeil",
  "Les nuits changent",
  "Des réveils, une difficulté à s’endormir ou des rêves marquants peuvent apparaître.",
  "disDreams"
 ],
 [
  3,
  "Appétit",
  "La faim à son rythme",
  "Une baisse d’appétit est fréquente au début du sevrage. Garde des repas réguliers, sans pression.",
  "review"
 ],
 [
  4,
  "Rêves",
  "Retour des rêves intenses",
  "Le sommeil est en transition : les rêves peuvent devenir plus vifs, parfois accompagnés de cauchemars.",
  "disDreams"
 ],
 [
  5,
  "Humeur",
  "Traverser le pic",
  "Les manifestations précoces culminent souvent entre J2 et J6. Certaines personnes ressentent peu de symptômes.",
  "review"
 ],
 [
  6,
  "Envies",
  "Un pic n’est pas une fatalité",
  "La période la plus intense approche souvent de sa fin. Les envies peuvent encore revenir par vagues.",
  "review"
 ],
 [
  7,
  "Appétit",
  "Vers des repas plus naturels",
  "Après la première semaine, certains symptômes initiaux, dont la perte d’appétit, peuvent commencer à diminuer.",
  "review"
 ],
 [
  8,
  "Mémoire",
  "Observer ta clarté",
  "Une étude chez des 16–25 ans a observé un bénéfice sur l’apprentissage verbal dès la première semaine, sans résultat certain pour chacun.",
  "memory"
 ],
 [
  9,
  "Respiration",
  "Moins de fumée de cannabis",
  "L’arrêt du cannabis fumé évite cette source de fumée. Si tu continues le tabac, il peut encore irriter les voies respiratoires.",
  "lungs"
 ],
 [
  10,
  "Énergie",
  "Retrouver ton rythme",
  "Même si la fatigue persiste, repère un moment où tu as eu de l’énergie aujourd’hui.",
  ""
 ],
 [
  11,
  "Sommeil",
  "Prendre soin de tes nuits",
  "Des troubles du sommeil peuvent rester présents plusieurs semaines. Garde une heure de lever régulière.",
  "disDreams"
 ],
 [
  12,
  "Appétit",
  "Observer les signaux de faim",
  "Compare ton appétit à celui de la première semaine. Il peut revenir progressivement, sans calendrier fixe.",
  "review"
 ],
 [
  13,
  "Habitudes",
  "Une soirée autrement",
  "Choisis une activité qui remplace un ancien moment de consommation, même si tu n’as plus d’envie.",
  "disGuide"
 ],
 [
  14,
  "Humeur",
  "Deux semaines, un vrai cap",
  "Plusieurs symptômes s’atténuent généralement pendant les deux premières semaines ; l’humeur peut encore fluctuer.",
  "review"
 ],
 [
  15,
  "Rêves",
  "Les rêves peuvent encore être intenses",
  "Le retour à un sommeil habituel peut prendre trois à quatre semaines, parfois plus. Les rêves ne sont pas un test de guérison.",
  "disDreams"
 ],
 [
  16,
  "Respiration",
  "Écouter ton souffle",
  "Note si la toux ou les sifflements changent. Le tabac peut continuer à entretenir ces symptômes ; aucun gain à date fixe.",
  "lungs"
 ],
 [
  17,
  "Concentration",
  "Une tâche à la fois",
  "Compare ta capacité à rester sur une tâche avec celle des premiers jours.",
  ""
 ],
 [
  18,
  "Envies",
  "Des déclencheurs différents",
  "Même si le manque physique diminue, certains lieux, personnes ou rituels peuvent encore déclencher une envie.",
  "disGuide"
 ],
 [
  19,
  "Appétit",
  "Faire le point sur les repas",
  "As-tu retrouvé l’envie de manger ? Si les difficultés persistent ou t’inquiètent, un professionnel peut t’aider.",
  "review"
 ],
 [
  20,
  "Énergie",
  "Remarquer les petites victoires",
  "Note un moment agréable sans consommation : une sortie, une discussion ou une tâche terminée.",
  ""
 ],
 [
  21,
  "Sommeil",
  "Trois semaines de transition",
  "Après un usage intensif, le sevrage peut durer trois semaines ou davantage. Un sommeil encore irrégulier n’est pas un échec.",
  "review"
 ],
 [
  22,
  "Rêves",
  "Comparer les nuits",
  "Observe si tes rêves se font moins envahissants, restent vifs ou sont redevenus ordinaires. Il n’y a pas de rythme imposé.",
  "disDreams"
 ],
 [
  23,
  "Humeur",
  "Le changement n’est pas linéaire",
  "Une journée stressante peut coexister avec des progrès. Si l’anxiété ou la tristesse devient difficile à vivre, demande du soutien.",
  "review"
 ],
 [
  24,
  "Respiration",
  "Deux compteurs, deux histoires",
  "Garde le suivi du souffle séparé de l’arrêt du tabac. L’absence de cannabis ne garantit pas la disparition de la toux.",
  "lungs"
 ],
 [
  25,
  "Habitudes",
  "Réinvestir le temps retrouvé",
  "Choisis une nouvelle habitude que tu aimerais conserver au-delà du premier mois.",
  ""
 ],
 [
  26,
  "Concentration",
  "Comparer tes journées",
  "Regarde tes propres notes de concentration et de motivation, plutôt que de présumer une amélioration automatique.",
  ""
 ],
 [
  27,
  "Sommeil",
  "Vers une routine durable",
  "La période de sommeil perturbé peut s’étendre sur trois à quatre semaines ou davantage. Observe ce qui t’aide réellement.",
  "disDreams"
 ],
 [
  28,
  "Bilan",
  "Quatre semaines !",
  "Fais le point sur sommeil, rêves, appétit, humeur et envies. Plusieurs symptômes peuvent être plus calmes, mais chacun avance à son rythme.",
  "review"
 ],
 [
  30,
  "Dépistage",
  "Premier repère urinaire de long terme",
  "Après un usage régulier, des métabolites peuvent encore être détectés au-delà d’un mois. Ce repère ne prédit pas ton test.",
  "detection"
 ],
 [
  35,
  "Sommeil",
  "Cinq semaines de nouvelles nuits",
  "Si tes nuits restent difficiles, demande de l’aide plutôt que de te fixer un délai obligatoire de récupération.",
  "disDreams"
 ],
 [
  42,
  "Habitudes",
  "Six semaines de routines",
  "Fais le bilan des activités et des personnes qui te soutiennent.",
  ""
 ],
 [
  45,
  "Dépistage",
  "Un repère intermédiaire",
  "Le délai de détection urinaire est très variable. Le temps écoulé n’est pas un résultat de laboratoire.",
  "detection"
 ],
 [
  60,
  "Respiration",
  "Observer tes symptômes respiratoires",
  "Des études relient l’arrêt du cannabis fumé à moins de toux et d’expectorations. Le tabac peut limiter le bénéfice ressenti.",
  "lungs"
 ],
 [
  70,
  "Dépistage",
  "Fin de la fenêtre indicative, pas un certificat",
  "Les 30 à 70 jours sont des indications pour un usage régulier, pas une limite maximale ni une garantie de test négatif.",
  "detection"
 ],
 [
  90,
  "Bilan",
  "Trois mois à ton rythme",
  "Compare tes notes de sommeil, de budget, d’énergie et d’envies avec tes premiers jours.",
  ""
 ],
 [
  180,
  "Bilan",
  "Six mois de décisions",
  "Reconnais tes efforts et les stratégies qui te font du bien.",
  ""
 ],
 [
  365,
  "Bilan",
  "Une année de chemin parcouru",
  "Célèbre ton parcours sans faire de ce délai une mesure clinique.",
  ""
 ]
];
healthSources.disDreams=['Drogues Info Service · sommeil et rêves','https://www.drogues-info-service.fr/Tout-savoir-sur-les-drogues/Les-questions-les-plus-frequentes-sur-le-cannabis/Le-cannabis-permet-il-de-mieux-dormir'];
discoveries.cannabis=[...discoveries.cannabis.filter(x=>x[0]<1),...cannabisDays.map(([d,topic,title,body,source])=>[d,d+' jour'+(d>1?'s':'')+' · '+topic,title,body,source])];
health.cannabis=[
 {title:'Première semaine · traverser le manque',steps:[...health.cannabis[0].steps.filter(x=>x[0]===0),...cannabisDays.filter(x=>x[0]<=7).map(([d,topic,title,body,source])=>[d,'J'+d,topic,title,body,source])]},
 {title:'Deuxième semaine · retrouver tes repères',steps:cannabisDays.filter(x=>x[0]>=8&&x[0]<=14).map(([d,topic,title,body,source])=>[d,'J'+d,topic,title,body,source])},
 {title:'Semaines 3 et 4 · retrouver ton équilibre',steps:cannabisDays.filter(x=>x[0]>=15&&x[0]<=28).map(([d,topic,title,body,source])=>[d,'J'+d,topic,title,body,source])},
 {title:'Consolider le changement',steps:cannabisDays.filter(x=>x[0]>28).map(([d,topic,title,body,source])=>[d,'J'+d,topic,title,body,source])}
];
const journalFields=[['sleepQuality','Qualité du sommeil'],['dreams','Intensité des rêves'],['appetite','Appétit'],['breath','Confort respiratoire'],['focus','Concentration'],['clarity','Lucidité'],['memory','Mémoire'],['calm','Sérénité'],['motivation','Motivation'],['energy','Énergie']];
const journalRatings=j=>Object.fromEntries(journalFields.map(([key])=>[key,num(j?.[key],5)>=1?num(j[key],5):null]));
const urineDays=[7,14,30,45,70];
function cannabisTimeline(t,now=Date.now()){
 const st=stats(t,now),days=st.streak/DAY,day=Math.floor(days),current=st.active?cannabisDays.filter(x=>x[0]<=day).at(-1)||null:null;
 const next=cannabisDays.find(x=>x[0]>day)||null;
 return {st,days,day,current,next,start:st.active?now-st.streak:t.start,urineDone:st.active?urineDays.filter(x=>x<=days).length:0};
}
function cannabisReminderPlan(t,now=Date.now(),enabled=true){
 if(!enabled||!t.start)return [];
 const p=cannabisTimeline(t,now),start=p.start,byDate=new Map();
 for(const [d,topic,title,body] of cannabisDays){
  const reached=start+d*DAY,at=new Date(reached);
  at.setHours(9,0,0,0);if(+at<reached)at.setDate(at.getDate()+1);
  if(+at<=now)continue;
  const urineHint=d===7||d===14?' Un repère de temps urinaire se débloque également ; aucun résultat de test ne peut être déduit.':'';
  const item={id:'rq-daily-'+start+'-'+d,at:+at,body:'Renouveau · J'+d+' — '+title+' : '+body+urineHint,sent:false,kind:'renouveauDaily'};
  byDate.set(+at,item);
 }
 return [...byDate.values()].sort((a,b)=>a.at-b.at);
}
const messages=['Tu n’as pas à gagner toute l’année aujourd’hui. Seulement cette journée.','Une envie est un signal, pas un ordre. Tu peux choisir ta réponse.','Ton argent, ton temps, ton attention : tu les récupères un jour à la fois.','Un jour difficile ne retire rien aux efforts déjà faits.','Ta prochaine décision compte davantage que la précédente.','Ce que tu construis vaut plus qu’un automatisme.','Sois fier de chaque petit pas, même quand personne ne le voit.'];
const quests=['Sortir marcher 10 minutes','Boire un verre d’eau et changer d’environnement','Préparer une activité pour le moment où l’envie arrive','Parler à quelqu’un de confiance','Faire une vraie pause sans fumée','Noter une chose positive de ta journée','Prévoir une soirée calme et un horaire de coucher régulier'];
const fresh=()=>({quest:{cannabis:0,tabac:0,badges:[],dream:false,art:false,wins:0},version:1,selected:'cannabis',tracks:{cannabis:{start:null,qty:null,budget:null,lapses:[]},tabac:{start:null,qty:null,budget:null,lapses:[]}},journal:{},urges:[],reason:'',target:null,dailyReminders:true});
const num=(v,max)=>v===null||v===''||v===undefined?null:Number.isFinite(Number(v))&&Number(v)>=0?Math.min(max,Number(v)):null;
const stamp=v=>Number.isFinite(Number(v))&&Number(v)>0?Number(v):null;
function normalize(raw){
 const z=fresh();if(!raw||typeof raw!=='object')return z;
 z.selected=kinds[raw.selected]?raw.selected:'cannabis';
 for(const k of Object.keys(kinds)){
  const x=raw.tracks?.[k]||{}, t=z.tracks[k];
  t.minutes=num(x.minutes,1440);t.start=stamp(x.start);t.qty=num(x.qty,200);t.budget=num(x.budget,1000);
  t.lapses=Array.isArray(x.lapses)?x.lapses.filter(a=>a&&stamp(a.at)&&num(a.qty,200)>0).map(a=>({at:Number(a.at),qty:num(a.qty,200),cost:num(a.cost,1000)})).sort((a,b)=>a.at-b.at):[];
 }
 const q=raw.quest||{};
 for(const k of ['cannabis','tabac','wins'])z.quest[k]=Math.floor(num(q[k],k==='wins'?50000:milestones.length)||0);
 z.quest.dream=!!q.dream;z.quest.art=!!q.art;
 if(Array.isArray(q.badges))z.quest.badges=[...new Set(q.badges.filter(i=>Number.isInteger(i)&&i>=0&&i<8))];
 z.project=String(raw.project||'').slice(0,80);z.dailyReminders=raw.dailyReminders!==false;
 z.reason=typeof raw.reason==='string'?raw.reason.slice(0,350):'';z.target=num(raw.target,1000000);
 if(raw.journal&&typeof raw.journal==='object')for(const [d,j] of Object.entries(raw.journal)){
  if(!/^\d{4}-\d{2}-\d{2}$/.test(d)||!j||typeof j!=='object')continue;
  z.journal[d]={dream:!!j.dream,art:!!j.art,mood:num(j.mood,5),sleep:num(j.sleep,12),craving:num(j.craving,10),note:typeof j.note==='string'?j.note.slice(0,500):'',done:!!j.done,checked:!!j.checked,...journalRatings(j)};
 }
 z.urges=Array.isArray(raw.urges)?raw.urges.filter(a=>a&&stamp(a.at)).slice(-500).map(a=>({at:Number(a.at),kind:kinds[a.kind]?a.kind:'cannabis',intensity:num(a.intensity,10),trigger:String(a.trigger||'').slice(0,120),helped:!!a.helped})):[];
 return z;
}
function stats(t,now=Date.now()){
 if(!t.start||t.start>now) return {active:false,elapsed:0,streak:0,best:0,avoided:null,saved:null,slips:0};
 const logs=t.lapses.filter(e=>e.at>=t.start&&e.at<=now);
 let last=t.start,best=0,used=0,spent=0,unknown=false;
 for(const e of logs){best=Math.max(best,e.at-last);last=e.at;used+=e.qty;if(e.cost==null)unknown=true;else spent+=e.cost}
 const elapsed=now-t.start,streak=now-last;
 return {active:true,elapsed,streak,best:Math.max(best,streak),avoided:t.qty==null?null:Math.max(0,Math.floor(t.qty*elapsed/DAY-used+1e-8)),saved:t.budget==null||unknown?null:t.budget*elapsed/DAY-spent,slips:logs.length};
}
const isPlanned=(t,now=Date.now())=>Boolean(t.start&&t.start>now);
const getStatus=(t,now=Date.now())=>isPlanned(t,now)?'Arrêt programmé':t.start?'Suivi lancé':'À démarrer';
function healthProgress(kind,t,now=Date.now()){
 const st=stats(t,now),steps=health[kind].flatMap(p=>p.steps),done=steps.filter(step=>st.active&&st.streak>=step[0]*DAY).length,next=steps[done]||null;
 return {done,steps,next,st,planned:isPlanned(t,now),signature:[kind,done,st.active,isPlanned(t,now)].join(':')};
}
function discoveryProgress(kind,t,now=Date.now()){
 const st=stats(t,now),items=discoveries[kind],done=items.filter(item=>st.active&&st.best>=item[0]*DAY).length;
 const phase=!st.active?'prep':st.streak<7*DAY?'early':st.streak<30*DAY?'mid':'long';
 const d=new Date(now),day=Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/DAY),choices=encouragement[kind][phase],message=choices[((day%choices.length)+choices.length)%choices.length];
 return {done,items,latest:items[done-1]||null,next:items[done]||null,phase,message,st,planned:isPlanned(t,now),signature:[kind,done,phase,st.active,isPlanned(t,now),day].join(':')};
}
if(typeof module!=='undefined'&&module.exports){module.exports={fresh,normalize,stats,isPlanned,getStatus,healthProgress,discoveryProgress,health,discoveries,DAY,cannabisDays,cannabisTimeline,cannabisReminderPlan,journalRatings};return}
const root=document.getElementById('renouveau'); if(!root)return;
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const euro=v=>v==null?'À renseigner':new Intl.NumberFormat('fr-FR',{style:'currency',currency:'EUR'}).format(v);
const localDate=d=>{const x=new Date(d),pad=n=>String(n).padStart(2,'0');return `${x.getFullYear()}-${pad(x.getMonth()+1)}-${pad(x.getDate())}`};
const dateValue=v=>{const d=new Date(v||Date.now()),pad=n=>String(n).padStart(2,'0');return `${localDate(d)}T${pad(d.getHours())}:${pad(d.getMinutes())}`};
const duration=ms=>{const m=Math.max(0,Math.floor(ms/60000)),d=Math.floor(m/1440),h=Math.floor(m%1440/60);return `${d}j ${String(h).padStart(2,'0')}h ${String(m%60).padStart(2,'0')}m`};
const countdown=(start,now=Date.now())=>duration(Math.ceil(Math.max(0,start-now)/60000)*60000);
const fmtDate=t=>new Date(t).toLocaleString('fr-FR',{dateStyle:'medium',timeStyle:'short'});
const dayIndex=()=>{const d=new Date();return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/DAY)};
let state=fresh(), storageOK=true, tab='overview', flash='', timerEnd=0, timerFinished=false;
try{state=normalize(JSON.parse(localStorage.getItem(KEY)||'null'))}catch{storageOK=false}
function syncTabacAgenda(force=false,now=Date.now()){
 const start=state.tracks.tabac.start;
 if(!start||typeof agendaImportItem107!=='function'||typeof agendaPersist110!=='function'||typeof agendaDisk110!=='function'||typeof syncAgendaReminders104!=='function'||typeof window.save!=='function')return false;
 const day=localDate(start),date=day+'T08:00',title='Arrêt du tabac · Renouveau',marker=KEY+'-agenda-tabac';
 if(!force&&day<localDate(now))return false;
 try{
  const prior=localStorage.getItem(marker);
  if(!force&&prior===date)return true; // Respect a manually deleted agenda entry until the user expressly restores it or changes the date.
  agendaPersist110();
  const item={t:title,date,before:780}; // 08:00 event, prior evening 19:00, plus the existing daily agenda recap at 08:00.
  if(prior&&prior!==date&&/^\d{4}-\d{2}-\d{2}T08:00$/.test(prior)&&+new Date(prior)>now)item.fromDate=prior;
  agendaImportItem107(item);
  syncAgendaReminders104();
  window.save();
  const disk=agendaDisk110();
  if(!disk?.events.some(e=>e.t===title&&e.date===date))return false;
  localStorage.setItem(marker,date);
  if(typeof extras==='function')extras();
  if(typeof reminderList==='function')reminderList();
  return true;
 }catch{return false}
}
function syncCannabisReminders(now=Date.now()){
 if(!storageOK||typeof s==='undefined'||!Array.isArray(s.reminders)||typeof agendaPersist110!=='function'||typeof window.save!=='function')return false;
 try{
  agendaPersist110();
  const plan=cannabisReminderPlan(state.tracks.cannabis,now,state.dailyReminders),wanted=new Map(plan.map(r=>[r.id,r]));
  const before=JSON.stringify(s.reminders),kept=new Set(),currentStart=cannabisTimeline(state.tracks.cannabis,now).start;
  if(!state.tracks.cannabis.start)s.reminders=s.reminders.filter(r=>r.kind!=='renouveauDaily');
  s.reminders=s.reminders.filter(r=>{if(r.kind!=='renouveauDaily')return true;if(r.sent){kept.add(r.id);return true}if(!wanted.has(r.id))return r.at<=now&&(now-r.at>=120000||state.dailyReminders&&r.id.startsWith('rq-daily-'+currentStart+'-'));if(kept.has(r.id))return false;kept.add(r.id);Object.assign(r,wanted.get(r.id));return true});
  for(const item of plan)if(!kept.has(item.id))s.reminders.push(item);
  if(before!==JSON.stringify(s.reminders)){window.save();if(typeof extras==='function')extras();if(typeof reminderList==='function')reminderList();}
  return true;
 }catch{return false}
}
function save(){try{localStorage.setItem(KEY,JSON.stringify(state));storageOK=true}catch{storageOK=false}if(storageOK){syncTabacAgenda();syncCannabisReminders();}}
const track=()=>state.tracks[state.selected],today=()=>localDate(Date.now());
const entry=()=>state.journal[today()]||{mood:null,sleep:null,craving:null,note:'',done:false,checked:false,...journalRatings(null)};
const getTotal=now=>{const vals=Object.values(state.tracks).map(t=>stats(t,now)).filter(x=>x.active);return vals.length?vals.every(x=>x.saved!=null)?vals.reduce((s,x)=>s+x.saved,0):null:Object.values(state.tracks).some(t=>isPlanned(t,now))?0:null};
const button=(txt,act,cls='')=>`<button type="button" class="${cls}" data-rq-act="${act}">${txt}</button>`;
const metric=(name,value,id='')=>`<div class="rq-metric"><small>${name}</small><b ${id?'id="'+id+'"':''}>${value}</b></div>`;
const section=(title,body)=>`<section class="rq-card"><h3>${title}</h3>${body}</section>`;
const subTabs=[['overview','Suivi'],['health','Santé'],['journal','Journal'],['sos','SOS envie'],['settings','Réglages']];
const style=document.createElement('style');style.textContent=`

#rqHomeWidget{display:block;width:100%;margin:12px 0;padding:15px 16px;text-align:left;background:linear-gradient(130deg,#172e35,#111d30 78%);border:1px solid #536c5a;border-radius:20px;box-shadow:none;color:#f4f7fc;min-width:0;font:inherit;cursor:pointer}
#rqHomeWidget:active{opacity:.82}#rqHomeWidget:focus-visible{outline:2px solid #9fee66;outline-offset:3px}
#rqHomeWidget .rq-home-head{display:flex;align-items:center;gap:11px;margin-bottom:11px}
#rqHomeWidget .rq-home-icon{background:#9fee6620;color:#9fee66;width:35px;height:35px;border-radius:11px;display:grid;place-items:center;flex:none;font-size:20px;font-weight:700}
#rqHomeWidget .rq-home-title{flex:1;min-width:0;display:block}
#rqHomeWidget .rq-home-title b{display:block;font-size:18px;line-height:1.15;letter-spacing:-.4px}#rqHomeWidget small{display:block;color:#aabbd2;font-size:11px;line-height:1.3}
#rqHomeWidget .rq-home-title small{margin-top:3px}#rqHomeWidget .rq-home-arrow{font-size:27px;color:#c2d3e4;line-height:1}
#rqHomeWidget .rq-home-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}
#rqHomeWidget .rq-home-stat{display:block;background:#ffffff0b;border:1px solid #ffffff0f;border-radius:11px;padding:9px 10px;overflow:hidden;min-width:0}
#rqHomeWidget .rq-home-stat b{display:block;font-size:clamp(12px,3.8vw,16px);line-height:1.2;font-variant-numeric:tabular-nums;margin-top:3px;font-weight:750;color:#9fee66;overflow-wrap:anywhere}
#rqHomeWidget .rq-home-stat[data-rq-home-kind="tabac"] b{color:#54d9ff}
#rqHomeWidget .rq-home-foot{display:flex;align-items:center;justify-content:space-between;gap:7px;margin-top:10px;font-size:12px;color:#aabbd2}
#rqHomeWidget .rq-home-foot b{color:#f4f7fc;font-weight:700;font-variant-numeric:tabular-nums;text-align:right}
#renouveau{--rq-accent:#9fee66;--rq-bg:#0d192d;--rq-line:#26394f;--rq-muted:#aabbd2;color:#f5f8ff;margin:15px 0 24px;font-size:14px;min-width:0}
#renouveau *{box-sizing:border-box}#renouveau h2,#renouveau h3,#renouveau p{margin:0}#renouveau h2{font-size:30px;letter-spacing:-1.4px}#renouveau h3{font-size:17px;letter-spacing:-.3px}#renouveau p{line-height:1.55}#renouveau small{color:var(--rq-muted);font-size:12px;line-height:1.5}#renouveau a{color:#8ae5ff;text-decoration:underline}#renouveau button{font-size:13px;font-weight:650;min-height:44px;border-radius:12px;cursor:pointer;background:#22334c;color:#f4f8ff;border:1px solid #354760;padding:10px 12px;white-space:normal;line-height:1.2}
#renouveau button:focus-visible,#renouveau input:focus-visible,#renouveau select:focus-visible,#renouveau textarea:focus-visible{outline:2px solid var(--rq-accent);outline-offset:2px}#renouveau .rq-primary{background:var(--rq-accent);color:#07141a;border-color:transparent}#renouveau .rq-wide{width:100%}#renouveau .rq-subtle{background:transparent}#renouveau .rq-danger{color:#ffb6bf;background:#2c1e30;border-color:#654454}
#renouveau .rq-title{display:flex;justify-content:space-between;align-items:end;gap:12px;margin:6px 0 16px}#renouveau .rq-title small{display:block;color:var(--rq-accent);font-weight:750;margin-bottom:4px}#renouveau .rq-brand{font-weight:800;font-size:13px;color:var(--rq-accent);border:1px solid #466143;border-radius:30px;padding:7px 10px}
#renouveau .rq-switch{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:10px}#renouveau .rq-switch button{display:flex;justify-content:space-between;align-items:center;text-align:left;min-height:62px}#renouveau .rq-switch button[aria-pressed=true]{border-color:var(--rq-accent);background:#193644;color:var(--rq-accent)}#renouveau .rq-switch small{display:block;margin-top:3px;font-size:10px}
#renouveau .rq-tabs{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:4px;margin:0 0 13px}#renouveau .rq-tabs button{font-size:11px;padding:8px 3px;border:0;background:#ffffff09;min-height:40px}#renouveau .rq-tabs button[aria-selected=true]{background:#e8f1fa;color:#081526}
#renouveau .rq-unlock{background:#203c42;color:#daffab;border-radius:12px;padding:12px;margin-bottom:12px;font-weight:700}
@media(prefers-reduced-motion:no-preference){
.rq-unlock{animation:rqReveal .65s ease-out}.rq-wings{animation:rqFlight 5s ease-in-out infinite alternate}
@keyframes rqReveal{from{opacity:0;transform:translateY(7px) scale(.96)}}
@keyframes rqFlight{to{transform:translate(12px,-3px)}}}
#renouveau .rq-card{background:var(--rq-bg);border:1px solid var(--rq-line);border-radius:19px;padding:17px;margin:10px 0;min-width:0}#renouveau .rq-card>h3{margin-bottom:13px}#renouveau .rq-hero{position:relative;overflow:hidden;padding:22px 18px;background:radial-gradient(ellipse at 92% 10%,#2b6b6740,transparent 58%),linear-gradient(145deg,#172e43,#0c192c);border-color:#3e565c}#renouveau .rq-eyebrow{font-size:10px;letter-spacing:1.3px;color:var(--rq-accent);font-weight:750;text-transform:uppercase}#renouveau .rq-big{font-size:clamp(34px,8.5vw,47px);font-weight:800;letter-spacing:-2px;color:var(--rq-accent);font-variant-numeric:tabular-nums;line-height:1.1;margin:7px 0}#renouveau .rq-track{height:8px;background:#ffffff16;border-radius:8px;overflow:hidden;margin:11px 0 5px}#renouveau .rq-track i{display:block;height:100%;border-radius:8px;background:var(--rq-accent);transition:width .25s ease}
#renouveau .rq-row{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:9px 0}#renouveau .rq-row>div{min-width:0}#renouveau .rq-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;margin-top:12px}#renouveau .rq-metric{min-width:0;background:#ffffff08;border:1px solid #ffffff0f;border-radius:13px;padding:13px;overflow-wrap:anywhere}#renouveau .rq-metric small{display:block}#renouveau .rq-metric b{font-size:19px;display:block;margin-top:5px;font-variant-numeric:tabular-nums}#renouveau .rq-metric b.rq-accent{color:var(--rq-accent)}
#renouveau .rq-actionrow{display:flex;gap:8px;margin-top:12px}#renouveau .rq-actionrow>*{flex:1;min-width:0}#renouveau .rq-list{display:grid;gap:0}#renouveau .rq-step{display:grid;grid-template-columns:33px 1fr;gap:10px;padding:11px 0;border-bottom:1px solid #ffffff0b;align-items:start}#renouveau .rq-step:last-child{border-bottom:0}#renouveau .rq-dot{width:30px;height:30px;border-radius:50%;display:grid;place-items:center;border:1px solid #3c526a;color:#9eb0ca;font-size:15px}#renouveau .rq-step[data-done=true] .rq-dot{background:var(--rq-accent);border:0;color:#061a18}#renouveau .rq-step b{display:block;line-height:1.3}#renouveau .rq-step small{display:block;margin-top:4px}#renouveau .rq-step[data-done=true] b{color:var(--rq-accent)}
#renouveau .rq-medal{border:1px solid #354760;border-radius:12px;padding:12px 8px;text-align:center;min-height:82px;display:grid;place-content:center;gap:5px}#renouveau .rq-medal[data-done=true]{border-color:var(--rq-accent);color:var(--rq-accent);background:#b3ff7310}#renouveau .rq-medal span{font-size:24px}#renouveau .rq-medal small{font-size:11px}
#renouveau .rq-cap-days{display:grid;grid-template-columns:repeat(7,minmax(0,1fr));gap:5px;margin:16px 0 0;padding:0;list-style:none}
#renouveau .rq-cap-days li{display:grid;justify-items:center;gap:3px;padding:6px 0;border:1px solid #354760;border-radius:9px;color:var(--rq-muted);font-size:11px;font-weight:650;font-variant-numeric:tabular-nums}
#renouveau .rq-cap-days span{font-size:14px;line-height:1}
#renouveau .rq-cap-days [data-done=true]{border-color:var(--rq-accent);color:var(--rq-accent);background:#b3ff7310}
#renouveau .rq-form{display:grid;gap:12px;margin-top:10px}#renouveau label{display:grid;gap:6px;color:#e3edf9;font-size:13px;font-weight:600;min-width:0}#renouveau input:not([type=checkbox]),#renouveau textarea,#renouveau select{display:block;width:100%;min-width:0;max-width:100%;border:1px solid #354760;color:#fff;background:#071528;border-radius:10px;padding:11px;font-size:16px;box-sizing:border-box;color-scheme:dark}#renouveau textarea{min-height:78px;resize:vertical}#renouveau input[type=checkbox]{accent-color:var(--rq-accent);width:20px;height:20px;flex-shrink:0}#renouveau .rq-check{display:flex;align-items:center;gap:10px;font-weight:500;line-height:1.45}#renouveau .rq-flash{background:#193447;color:#c6f7ec;border:1px solid #427e77;padding:12px;border-radius:10px;margin-bottom:10px}#renouveau .rq-caption{font-size:11px;color:var(--rq-muted);line-height:1.5;margin-top:10px}#renouveau .rq-week{display:grid;grid-template-columns:repeat(7,1fr);gap:5px;margin:12px 0}#renouveau .rq-week>div{text-align:center;background:#ffffff08;border-radius:9px;padding:7px 2px;font-size:11px;color:#aabbd2}#renouveau .rq-week b{display:grid;place-items:center;height:26px;margin-top:5px;color:#89a2c2}#renouveau .rq-week [data-checked=true] b{color:var(--rq-accent)}#renouveau .rq-sos{width:120px;height:120px;margin:16px auto;display:grid;place-items:center;border:2px solid var(--rq-accent);border-radius:50%;color:var(--rq-accent);background:#9fee6609;font-size:30px;font-weight:800;font-variant-numeric:tabular-nums}#renouveau details{border-top:1px solid #ffffff16;margin-top:12px;padding-top:12px}#renouveau summary{cursor:pointer;font-weight:650;color:#d4e4f8;min-height:30px}#renouveau .rq-help p{margin:8px 0}
#renouveau .rq-quote{font-size:19px;font-weight:650;line-height:1.35;letter-spacing:-.4px;margin:8px 0 15px}

#renouveau .rq-quick{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:7px;margin:12px 0}
#renouveau .rq-quick button{aspect-ratio:1;display:grid;align-content:center;justify-items:center;gap:7px;min-width:0;min-height:64px;background:#14243a;border:1px solid #354760;padding:6px 2px;font-size:clamp(10px,2.9vw,13px);line-height:1.15;text-align:center}
#renouveau .rq-quick button:active{background:#263b53}#renouveau .rq-quick button[data-rq-act="health"]{border-color:var(--rq-accent);background:#193644;color:var(--rq-accent)}
#renouveau .rq-quick-icon{width:34px;height:34px;display:grid;place-items:center;border-radius:11px;background:#ffffff0b;font-size:24px;color:var(--rq-accent);font-weight:500;line-height:1}

#renouveau .rq-discovery{border-color:#49636c;background:linear-gradient(145deg,#193043,#0d192d 78%);padding:16px}
#renouveau .rq-discovery-head{display:flex;justify-content:space-between;align-items:center;gap:7px;margin-bottom:12px}
#renouveau .rq-discovery-head h3{margin:0;font-size:17px}#renouveau .rq-discovery-count{border-radius:8px;padding:4px 8px;background:#ffffff0b;font-size:12px;white-space:nowrap;color:var(--rq-accent);font-weight:750}
#renouveau .rq-discovery-quote{font-size:16px;font-weight:650;letter-spacing:-.25px;line-height:1.4;margin-bottom:12px;color:#f5f8ff}
#renouveau .rq-discovery-fact{padding:12px;background:#07152899;border:1px solid #ffffff17;border-radius:12px;display:grid;gap:5px}
#renouveau .rq-discovery-fact small{font-size:11px;color:var(--rq-accent);font-weight:650}#renouveau .rq-discovery-fact b{font-size:15px;line-height:1.3}#renouveau .rq-discovery-fact p{font-size:12px;color:#dbe6f5}#renouveau .rq-discovery-fact a{font-size:11px}
#renouveau .rq-discovery-next{display:flex;align-items:center;justify-content:space-between;gap:8px;padding-top:12px}
#renouveau .rq-discovery-next>div{min-width:0}#renouveau .rq-discovery-next b{display:block;font-size:13px;font-weight:650}#renouveau .rq-discovery-next small{font-size:11px}#renouveau #rq-discovery-next{flex:none;color:var(--rq-accent);font-weight:650;text-align:right;font-size:11px;max-width:45%}
#renouveau .rq-discovery-history{display:grid;gap:8px;margin-top:8px}#renouveau .rq-detection-grid{display:grid;gap:8px;margin:12px 0}
#renouveau .rq-detection-row{background:#ffffff08;border:1px solid #ffffff13;border-radius:12px;padding:11px;display:grid;gap:4px}
#renouveau .rq-detection-row b{color:var(--rq-accent);font-size:16px}#renouveau .rq-detection-row p{font-size:12px;color:#d1dff0}
#renouveau .rq-detection-note{background:#193644;padding:11px;border-radius:11px;margin-top:10px;font-size:12px;line-height:1.5}

#renouveau .rq-health-summary .rq-big{font-size:clamp(40px,10vw,59px)}#renouveau .rq-health-summary .rq-big small{font-size:18px;letter-spacing:0;font-weight:650}#renouveau .rq-health-next{margin-top:14px;padding:13px;border:1px solid #ffffff16;border-radius:13px;background:#08152699;display:grid;gap:3px}
#renouveau .rq-health-next b{color:var(--rq-accent);font-size:16px}#renouveau .rq-health-phase{padding:15px 13px}#renouveau .rq-phase-head{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:12px}#renouveau .rq-phase-head h3{margin:0;font-size:16px}#renouveau .rq-phase-head small{flex:none}
#renouveau .rq-health-path{display:grid;gap:8px}#renouveau .rq-health-node{display:grid;grid-template-columns:32px minmax(0,1fr);gap:10px;padding:12px 10px;border:1px solid #33445b;background:#ffffff06;border-radius:13px}
#renouveau .rq-health-node[data-state="done"]{background:#ffffff08;border-color:#57736d}#renouveau .rq-health-node[data-state="next"]{border-color:var(--rq-accent);background:#193644}#renouveau .rq-health-node .rq-dot{border-radius:11px;font-size:18px;font-weight:700}#renouveau .rq-health-node[data-state="done"] .rq-dot{color:#081526;background:var(--rq-accent);border-color:var(--rq-accent)}#renouveau .rq-health-node[data-state="next"] .rq-dot{color:var(--rq-accent);border-color:var(--rq-accent)}
#renouveau .rq-health-info{min-width:0}#renouveau .rq-health-info strong{display:block;font-size:15px;margin:4px 0 5px;line-height:1.25}#renouveau .rq-health-info p{font-size:12px;line-height:1.5;color:#d1dff0}#renouveau .rq-health-info a{font-size:11px;display:inline-block;margin-top:6px}
#renouveau .rq-health-meta{display:flex;flex-wrap:wrap;justify-content:space-between;gap:3px 6px;align-items:center}#renouveau .rq-health-meta small{font-size:10px;font-weight:650;color:#aabbd2}#renouveau .rq-health-status{font-size:10px;font-weight:700;line-height:1.3;color:#b1bfce}#renouveau .rq-health-node[data-state="done"] .rq-health-status,#renouveau .rq-health-node[data-state="next"] .rq-health-status{color:var(--rq-accent)}
#renouveau .rq-health-observe{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px;margin:11px 0}#renouveau .rq-health-observe div{background:#ffffff08;border:1px solid #ffffff13;border-radius:11px;padding:10px}#renouveau .rq-health-observe b{display:block;margin-bottom:3px;font-size:13px}#renouveau .rq-health-observe small{font-size:11px}
#renouveau .rq-daily{border-color:#57736d;background:linear-gradient(145deg,#193441,#0d192d 78%)}
#renouveau .rq-detection-row[data-state=done]{border-color:#608459;background:#9fee660a}
#renouveau .rq-detection-row[data-state=locked] b{color:#c6d6e8}
#renouveau #rq-daily-next{color:var(--rq-accent);font-weight:700;text-align:right}
#renouveau .rq-health-observe small{display:block}
@media(min-width:650px){#renouveau .rq-quick button{aspect-ratio:auto;min-height:84px}}

@media(max-width:350px){#renouveau .rq-tabs button{font-size:10px}#renouveau .rq-card{padding:13px}#renouveau .rq-metric{padding:9px}#renouveau .rq-metric b{font-size:17px}}
`;document.head.append(style);

const homeWidget=document.getElementById('rqHomeWidget');
function updateHomeWidget(now=Date.now()){
 if(!homeWidget||document.getElementById('homeView')?.hidden)return;
 const setHome=(id,value)=>{const el=document.getElementById(id);if(el&&el.textContent!==value)el.textContent=value};
 for(const [kind,id] of [['cannabis','rqHomeCannabis'],['tabac','rqHomeTabac']]){
  const t=state.tracks[kind],st=stats(t,now);
  setHome(id,st.active?duration(st.streak):isPlanned(t,now)?'Dans '+countdown(t.start,now):'À démarrer');
 }
 const total=getTotal(now);
 setHome('rqHomeSaved',total==null?'À renseigner':euro(total));
}
if(homeWidget){
 homeWidget.addEventListener('click',()=>{if(typeof view==='function'){view('renouveau');window.scrollTo({top:0,behavior:'auto'})}});
 const home=document.getElementById('homeView');
 if(home)new MutationObserver(()=>{if(!home.hidden)updateHomeWidget()}).observe(home,{attributes:true,attributeFilter:['hidden']});
 updateHomeWidget();
}

function intro(t){const k=kinds[state.selected];return `<section class="rq-card rq-hero"><div class="rq-eyebrow">Point de départ</div><div class="rq-big">Jour 0</div><p>Quand tu es prêt, lance ton compteur ${k.name.toLowerCase()}. Tu peux choisir l’heure de ta dernière consommation, puis entrer tes anciennes habitudes.</p><div class="rq-actionrow">${button("Démarrer maintenant","start","rq-primary")}${button("Choisir la date","settings")}</div></section>`}
function planned(t,now){const k=kinds[state.selected];return `<section class="rq-card rq-hero"><div class="rq-eyebrow">${k.name} · Arrêt programmé</div><div class="rq-big" id="rq-countdown">${countdown(t.start,now)}</div><p>Avant ton départ le <b>${fmtDate(t.start)}</b>.</p><small>Ton compteur, tes économies et tes paliers démarreront automatiquement à cette date.</small><div class="rq-actionrow">${button('Modifier la date','settings','rq-primary')}${button('Démarrer maintenant','start')}</div>${state.selected==='tabac'?`<div class="rq-actionrow">${button('Voir dans mon agenda','agenda-tabac','rq-subtle')}</div>`:''}</section>`}
function discoveryNextText(p,t,now){
 if(!p.next)return 'Tout débloqué !';
 if(p.planned)return 'Dans '+countdown(t.start+p.next[0]*DAY,now);
 if(!p.st.active)return 'Après le départ';
 return 'Dans '+countdown(now+Math.max(0,p.next[0]*DAY-p.st.streak),now);
}
function factMarkup(item){
 const [,when,title,desc,source]=item;
 return `<article class="rq-discovery-fact"><small>✦ ${when} · Découverte</small><b>${title}</b><p>${desc}</p>${healthSource(source)}</article>`;
}
function discoveryCard(detail=false,now=Date.now()){
 const k=state.selected,t=track(),p=discoveryProgress(k,t,now);
 const next=p.next?`<div class="rq-discovery-next"><div><small>Prochaine découverte · ${p.next[1]}</small><b>${p.next[2]}</b></div><small id="rq-discovery-next">${discoveryNextText(p,t,now)}</small></div>`:`<div class="rq-discovery-next"><b>Toutes les cartes sont débloquées !</b><small id="rq-discovery-next">✦</small></div>`;
 const latest=p.latest?factMarkup(p.latest):`<div class="rq-discovery-fact"><small>À débloquer à partir de ton arrêt</small><p>Une petite découverte t’attend à chaque nouvelle étape de ton parcours.</p></div>`;
 const history=detail?`<details id="rq-discovery-history"><summary>Mes découvertes débloquées (${p.done})</summary><div class="rq-discovery-history">${p.done?p.items.slice(0,p.done).reverse().map(factMarkup).join(''):'<small>Ton carnet se remplira avec le temps.</small>'}</div></details><p class="rq-caption">Les cartes célèbrent des périodes sans nouvelle consommation enregistrée, et non des examens médicaux. Les découvertes ouvertes restent accessibles après un écart.</p>`:`<div class="rq-actionrow"><button type="button" class="rq-subtle" data-rq-act="health" data-rq-quick="true">Voir mon parcours et mes découvertes</button></div>`;
 return `<section class="rq-card rq-discovery" id="rq-discovery" data-signature="${p.signature}" data-detail="${detail}"><div class="rq-discovery-head"><h3>Les découvertes du voyage</h3><span class="rq-discovery-count">${p.done}/${p.items.length}</span></div><div class="rq-discovery-quote">« ${p.message} »</div>${latest}${next}${history}</section>`;
}
function updateDiscovery(now){
 const el=root.querySelector('#rq-discovery');if(!el)return;
 const t=track(),p=discoveryProgress(state.selected,t,now);
 if(el.dataset.signature!==p.signature){
  const wasOpen=!!root.querySelector('#rq-discovery-history')?.open;
  el.outerHTML=discoveryCard(el.dataset.detail==='true',now);
  if(wasOpen){const h=root.querySelector('#rq-discovery-history');if(h)h.open=true}
 }else{const next=root.querySelector('#rq-discovery-next');if(next&&p.next)next.textContent=discoveryNextText(p,t,now)}
}
function timelineBar(value,max,label){
 const v=Math.floor(Math.max(0,Math.min(value,max)));
 return `<div class="rq-track" role="progressbar" aria-label="${label}" aria-valuemin="0" aria-valuemax="${max}" aria-valuenow="${v}"><i style="width:${v/max*100}%"></i></div>`;
}
function dailyCard(now=Date.now()){
 const t=state.tracks.cannabis,p=cannabisTimeline(t,now),curr=p.current,next=p.next;
 const nextDate=p.start&&next?fmtDate(p.start+next[0]*DAY):'Après le départ';
 const reached=p.st.active?Math.min(p.day,28):0;
 const plan=cannabisReminderPlan(t,now,state.dailyReminders);
 return `<section class="rq-card rq-daily" id="rq-daily" data-sig="${p.st.active}:${p.day}:${localDate(now)}"><div class="rq-discovery-head"><h3>Ton point santé du jour</h3><span class="rq-discovery-count">${p.st.active?'J'+p.day:'À venir'}</span></div>
 ${p.st.active?`<small>Premières 4 semaines · ${reached}/28 jours franchis</small>${timelineBar(reached,28,'Jours sans nouvelle consommation')}<div class="rq-discovery-fact"><small>${curr?curr[1]:'Départ'}</small><b>${curr?curr[2]:'Aujourd’hui, tu commences'}</b><p>${curr?curr[3]:'Chaque heure compte. Observe ton propre rythme.'}</p>${healthSource(curr?.[4])}</div>`:'<p>Les repères se débloquent depuis ta dernière consommation enregistrée.</p>'}
 ${next?`<div class="rq-discovery-next"><div><small>Prochain repère · J${next[0]}</small><b>${next[2]}</b><small>${nextDate}</small></div><small id="rq-daily-next">${p.start?countdown(p.start+next[0]*DAY,now):'—'}</small></div>`:''}
 <p class="rq-caption">Repères de temps, et non mesures de santé. ${state.dailyReminders?(plan.length?'Rappel suivant : '+fmtDate(plan[0].at)+'. ':'Les rappels suivent les prochains paliers. '):'Rappels désactivés. '}Les notifications locales nécessitent LiveQuest actif et les autorisations iPhone ; la carte reste accessible à tout moment.</p>
 <div class="rq-actionrow">${button('Mes sensations','journal','rq-primary')}${button('Rappels','settings')}</div></section>`;
}
const themeRanges=[
 ['Mémoire','✧',0,null,'Note ce que tu retiens d’une lecture ou d’une conversation. Compare tes bilans sans imposer de date de retour à la normale.'],
 ['Motivation','★',0,null,'Quel projet as-tu eu envie de reprendre cette semaine ?'],
 ['Sommeil','🌙',2,28,'Nuits parfois perturbées au début ; les cycles se réajustent progressivement.'],
 ['Rêves','✦',2,28,'Des rêves marquants peuvent apparaître puis s’apaiser, sans délai garanti.'],
 ['Appétit','🍽',1,14,'La faim peut être diminuée puis revenir dans les premières semaines.'],
 ['Humeur et envies','♡',2,21,'Le manque culmine souvent en début de parcours ; certains symptômes durent davantage.'],
 ['Souffle','↗',0,null,'Moins de fumée de cannabis, mais le tabac continue d’irriter les voies respiratoires. Aucun délai respiratoire fiable.'],
 ['Clarté et énergie','☀',7,null,'Compare tes sensations réelles ; aucun pourcentage médical ne peut être calculé.']
];
function themeCard(now=Date.now()){
 const p=cannabisTimeline(state.tracks.cannabis,now);
 return section('Mes étapes par thème',`<div class="rq-health-observe">${themeRanges.map(([name,icon,from,to,desc])=>`<div><b>${icon} ${name}</b><small>${desc}</small>${to?`<small>Fenêtre indicative · J${from}–J${to}</small>${timelineBar(p.st.active?Math.min(p.days,to):0,to,'Temps écoulé vers J'+to)}<small>${p.st.active&&p.days>=to?'Repère franchi':p.st.active&&p.days>=from?'Période en cours':'À venir'}</small>`:'<small>À observer dans le journal</small>'}</div>`).join('')}</div><p class="rq-caption">Les barres mesurent les jours écoulés vers la fin d’une période indicative, pas un pourcentage de récupération. ${healthSource('review')} · ${healthSource('disDreams')} · ${healthSource('lungs')}</p>`);
}
function detectionCard(now=Date.now()){
 const p=cannabisTimeline(state.tracks.cannabis,now);
 const next=urineDays.find(d=>!p.st.active||d>p.days);
 const notes=['Une semaine écoulée : des traces peuvent encore être détectées.','Deux semaines : la diminution des métabolites varie fortement selon les personnes.','Début de la plage de 30 à 70 jours indiquée pour un usage régulier.','Repère intermédiaire : un résultat positif reste possible.','Fin de la plage indicative, pas une preuve d’élimination.'];
 return `<section class="rq-card" id="rq-urine" data-sig="${p.st.active}:${p.urineDone}"><h3>THC · traces urinaires</h3><p>Le dépistage urinaire recherche surtout le métabolite THC-COOH. Après un usage régulier, la présence peut durer environ 30 à 70 jours, parfois en dehors de cette plage.</p>
 <div class="rq-row"><small>Repères de temps franchis</small><b>${p.urineDone}/${urineDays.length}</b></div>${timelineBar(p.urineDone,urineDays.length,'Repères urinaires franchis')}
 ${next?`<p><b>Prochain repère : J${next}</b> · <small>${p.start?fmtDate(p.start+next*DAY):'Après le départ'}<span id="rq-urine-next">${p.start?' · '+countdown(p.start+next*DAY,now):''}</span></small></p>`:'<p>Fenêtre de référence parcourue. Aucun résultat de test ne peut être déduit.</p>'}
 <div class="rq-detection-grid">${urineDays.map((d,i)=>`<div class="rq-detection-row" data-state="${p.st.active&&p.days>=d?'done':'locked'}"><small>${p.st.active&&p.days>=d?'✓ Franchi':'◇ À venir'} · J${d}${p.start?' · '+fmtDate(p.start+d*DAY):''}</small><b>Jour ${d}</b><p>${p.st.active&&p.days>=d?notes[i]:'Ce repère se débloque après '+d+' jours sans nouvelle consommation enregistrée.'}</p></div>`).join('')}</div>
 <div class="rq-detection-note"><b>Important :</b> ni le compteur, ni ces dates ne mesurent un taux de THC, ne prédisent un test négatif ou ne permettent de conclure à l’aptitude à conduire. Sevrage et dépistage sont deux choses distinctes.</div><p class="rq-caption">${healthSource('detection')} · ${healthSource('toxicology')}</p></section>`;
}

function quickMenu(){
 const tools=[['health','♡','Santé'],['journal','✎','Journal'],['sos','!','SOS envie'],['settings','⚙','Réglages']];
 return `<nav class="rq-quick" aria-label="Accès rapides">${tools.map(([id,icon,label])=>`<button type="button" data-rq-act="${id}" data-rq-quick="true"><span class="rq-quick-icon" aria-hidden="true">${icon}</span><span>${label}</span></button>`).join('')}</nav>`;
}
const stages=[[0,'Île de brume'],[3,'Première éclaircie'],[7,'Jeunes pousses'],[10,'Le vol des oiseaux'],[14,'La source'],[21,'Prairie fleurie'],[30,'Le grand arbre'],[60,'La forêt'],[90,'Île sauvage'],[365,'Le sanctuaire']];
function landscape(level){
 const svg=['<svg viewBox="0 0 160 66" width="100%" shape-rendering="crispEdges" aria-hidden="true" style="border-radius:12px;display:block;margin:10px 0">'];
 function box(x,y,w,h,c){svg.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#${c}"/>`)}
 function sprite(x,y,rows,palette,size=1){
  rows.forEach((row,i)=>[...row].forEach((v,j)=>{if(v!=='.')box(x+j*size,y+i*size,size,size,palette[v])}))
 }
 const sky=level?['394884','7866a7','ea8c91','ffce98']:['36415f','506080','7c90a7','9faebd'];
 sky.forEach((c,i)=>box(0,i*10,160,11,c));
 if(level)for(let y=-7;y<=7;y++){const r=Math.round(Math.sqrt(56-y*y));box(117-r,23+y,r*2,1,'fff1ae')}
 for(let i=0;i<24;i++)box(i*47%160,i*7%16,1,1,'ffe8c7');
 for(const [x,y] of [[11,18],[95,12],[126,24],[41,27]]){box(x,y,24,1,'ffd8c6');box(x+6,y-2,11,2,'ffd8c6')}
 for(let x=0;x<160;x+=3)box(x,29+Math.floor(Math.sin(x*.11)*4+Math.sin(x*.31)*2),3,14,'535581');
 box(0,39,160,27,'205479');box(0,40,160,5,'327c94');
 for(let i=0;i<82;i++)box(i*43%160,40+i*11%26,2+i%8,1,i%4?'3c95ab':'77cbc3');
 for(let i=0;i<9;i++)box(112+i*7%9,40+i*3,11-i,1,'ffc798');
 box(21,51,117,3,'163552');box(35,54,89,3,'163552');
 for(let i=0;i<6;i++)box(17+i*8,49-i*2,126-16*i,3,i===0?'ecac70':i===1?'ffda89':level>=2?'81c66e':'808676');
 function tree(x,y,s,leaf){
 sprite(x,y,['....b....','....b..b.','.b..b.b..','..b.bb...','...bb....','....b....','...bb....','...bb....','..bbbb...'],{b:'693c48'},s);
 if(leaf)sprite(x-2*s,y-4*s,['.....aaa.....','...aaaaaa....','..aabbbbbbb..','..abbbccbbb..','.aaabbcccccb.','aaabbccccccbb','aabbbcccccbbb','..bbbb.bbbb..'],{a:'e1ee89',b:'72c875',c:'258477'},s)
 }
 if(level>=7)for(let x of [38,49,85,96])tree(x,33,1,true);
 tree(60,level>=6?24:33,level>=6?2:1,level>=2);
 if(level>=2)for(let i=0;i<17;i++)sprite(33+i*29%91,41+i%4,['.g.','ggg'],{g:'488f59'});
 if(level>=4)for(let i=0;i<14;i++)box(78+Math.round(Math.sin(i*.52)*6),39+i,4+Math.floor(i/4),1,i%3?'53cae5':'d1ffff');
 if(level>=5)for(let i=0;i<28;i++)box(32+i*31%94,44+i%4,2,1,i%2?'fff5a8':'fa868b');
 if(level>=3){svg.push('<g class="rq-wings">');for(const [x,y] of [[29,14],[39,10],[45,16]])sprite(x,y,['bb...bb','..b.b..','...b...'],{b:'272e56'});svg.push('</g>')}
 if(level>=8)sprite(19,54,['.....ww.','....wwww','b..wwbww','.bbbbbb.','..bbbb..'],{b:'102f55',w:'92dbed'});
 if(level>=9)sprite(100,25,['...g...','..ggg..','.ggggg.','ggggggg','.gwwwg.','.gwbwg.','.gwbwg.','ggggggg'],{g:'ffcb67',w:'fffbd0',b:'482d59'},2);
 if(!level)for(let i=0;i<8;i++)box(i*27%133,27+i*3,36,2,'a4b2c4');
 return svg.join('')+'</svg>'
}
const capLabel=m=>m<1?Math.round(m*24)+' h':m+' j';
let celebration=null;
function awards(now){
 const t=state.tracks.cannabis,c=stats(t,now),b=stats(state.tracks.tabac,now);
 function holiday(month,day){
  if(!c.active)return false;
  for(let y=new Date(t.start).getFullYear();y<=new Date(now).getFullYear();y++){
   const a=+new Date(y,month,day),end=+new Date(y,month,day+1);
   if(t.start<=a&&now>=end&&!t.lapses.some(l=>l.at>=a&&l.at<end))return true;
  }
  return false
 }
 const secrets=[
 ['🎄 Noël autrement',holiday(11,25)],['✨ Nouvelle année',holiday(0,1)],
 ['🌙 Voyageur nocturne',state.quest.dream],['🛡 Mental d’acier',state.quest.wins>=5],
 ['💰 Investisseur',getTotal(now)>=500],['🎬 Créateur',state.quest.art],
 ['🦋 Double liberté',c.streak>=DAY&&b.streak>=DAY],['💎 Centurion',c.best>=100*DAY]];
 const q=state.quest,unlocks=[];
 for(const k of Object.keys(kinds)){
  const record=stats(state.tracks[k],now).best;
  const n=milestones.filter(m=>record>=m*DAY).length;
  if(n>q[k]){unlocks.push(kinds[k].name+' · '+titles[n-1]+' +'+(n-q[k])*25+' XP');q[k]=n}
 }
 secrets.forEach(([name,ok],i)=>{if(ok&&!q.badges.includes(i)){q.badges.push(i);unlocks.push(name+' +50 XP')}});
 if(unlocks.length){
  celebration={kind:state.selected,until:now+8000,unlocks};
  save();
 }else if(celebration?.kind===state.selected&&now<celebration.until)unlocks.push(...celebration.unlocks);
 return {secrets,unlocks,xp:(q.cannabis+q.tabac)*25+q.badges.length*50}
}
function signature(now){
 return [localDate(now),...Object.values(state.tracks).map(t=>{const s=stats(t,now);return Math.floor(s.streak/DAY)+'-'+milestones.filter(m=>s.streak>=m*DAY).length}),getTotal(now)>=500].join('/')
}
function capDays(n){
 return `<ol class="rq-cap-days" role="list" aria-label="Les caps de ton aventure">${milestones.map((m,i)=>{
  const done=i<n;
  return `<li data-done="${done}"><span role="img" aria-label="${done?'Acquis':'À atteindre'}">${done?'★':'◇'}</span>${m<1?capLabel(m):'J'+m}</li>`
 }).join('')}</ol>`
}
function island(now,st){
 const {secrets,unlocks,xp}=awards(now),q=state.quest,n=q[state.selected],best=milestones[n-1]||0;
 const level=stages.filter(([d])=>best>=d).length-1,next=stages[level+1],day=Math.floor(st.streak/DAY);
 return `<section class="rq-card" id="rq-island" data-sig="${signature(now)}">
 ${unlocks.length?`<div class="rq-unlock" role="status">✦ ${unlocks.join('<br>✦ ')}</div>`:''}
 <div class="rq-row"><b>${stages[level][1]}</b><strong style="color:var(--rq-accent)">${xp} XP</strong></div>
 ${landscape(level)}
 <small>Île ${kinds[state.selected].name} · ${level+1}/10 · ${next?'J'+next[0]+' — '+next[1]:'Sanctuaire atteint'}</small>
 ${st.active?`<p><b>J${day} · ${day===10?'Les deux chiffres !':day===1?'Une journée entière !':'Ton rendez-vous du jour'}</b><br>${day===10?'Dix jours entiers. Qu’est-ce qui te semble plus facile qu’au premier jour ?':['Au réveil, comment te sens-tu ?','As-tu gardé un souvenir de tes rêves ?','À quel moment as-tu eu les idées les plus claires ?','Qu’est-ce qui t’a aidé à traverser une envie ?'][day%4]}</p>${button('Mon bilan','journal','rq-primary')} ${button('Ma santé','health')}`:''}
 ${state.selected==='cannabis'?capDays(n):''}
 <details style="margin-top:14px"><summary>★ ${n}/${milestones.length} caps · ${q.badges.length}/8 secrets</summary>
 <p>25 XP par cap et par parcours. 50 XP par secret partagé. Ton île reste acquise après un écart.</p>
 ${secrets.map(([name],i)=>`<p>${q.badges.includes(i)?name:'◇ Secret '+(i+1)}</p>`).join('')}
 <div class="rq-grid">${milestones.map((m,i)=>`<div class="rq-medal" data-done="${i<n}"><span>${i<n?'★':'◇'}</span><b>${titles[i]}</b><small>${capLabel(m)} · ${i<n?'Acquis':'À atteindre'}</small></div>`).join('')}</div></details></section>`
}
function comparison(){
 const dates=Object.keys(state.journal).filter(d=>state.journal[d].checked&&d<=today()).sort();
 if(!dates.length)return section('Mon évolution','<p>Ton premier bilan ouvrira ta semaine de référence.</p>');
 const offset=(d,n)=>{const a=new Date(d+'T12:00');a.setDate(a.getDate()+n);return localDate(a)};
 const end=offset(dates[0],6),start=[offset(today(),-6),offset(end,1)].sort().pop();
 const groups=[dates.filter(d=>d<=end),dates.filter(d=>d>=start)];
 const fields=[...journalFields,['mood','Humeur'],['craving','Envies',10],['sleep','Sommeil (h)',12]];
 const trends=[];
 const rows=fields.map(([key,label,max=5])=>{
  const means=groups.map(g=>g.map(d=>state.journal[d][key]).filter(Number.isFinite)).map(a=>a.length?a.reduce((s,v)=>s+v,0)/a.length:null);
  if(means.every(x=>x==null))return '';
  const [a,b]=means,diff=a!=null&&b!=null?Math.round((b-a)*10)/10:null;
  if(diff&&['clarity','focus','craving','sleepQuality','energy'].includes(key)&&groups.every(g=>g.filter(d=>Number.isFinite(state.journal[d][key])).length>=2)){
   trends.push(label+' · ta moyenne passe de '+a.toFixed(1).replace('.',',')+' à '+b.toFixed(1).replace('.',',')+'/'+max+'.')
  }
  return `<div style="margin:15px 0"><div class="rq-row"><b>${label}</b><small>${diff==null?'':(diff>0?'+':'')+diff.toLocaleString('fr-FR')+(key==='sleep'?' h':' pt')}</small></div>
  ${means.map((v,i)=>`<div style="display:grid;grid-template-columns:1fr 54px;gap:10px;align-items:center"><div class="rq-track"><i style="background:${i?'var(--rq-accent)':'#98aacc'};width:${100*v/max}%"></i></div><small>${v==null?'—':v.toFixed(1).replace('.',',')+'/'+max}</small></div>`).join('')}</div>`
 }).join('');
 return section('Mon évolution',`<small>Journal commun · moyennes des notes renseignées</small>${trends.length?'<p class="rq-quote">'+trends[0]+'</p>':''}<p style="color:#98aacc">● Début · ${dates[0]} → ${end}</p><p style="color:var(--rq-accent)">● Récent · ${start>today()?'à partir du '+start:start+' → '+today()}</p>${rows}<small>Les périodes ne se chevauchent pas. Tiret = aucune note. Pour les rêves, la note décrit l’intensité.</small>`)
}
function rating(key,label,value){
 return `<label>${label} <output>${value??'—'}</output><input type="range" min="0" max="5" name="${key}" value="${value??0}" style="accent-color:var(--rq-accent);padding:0;width:100%"></label>`
}
root.addEventListener('input',e=>{if(e.target.type==='range')e.target.parentElement.querySelector('output').value=+e.target.value||'—'});
function overview(){
 const t=track(), st=stats(t), now=Date.now(), k=kinds[state.selected], nextIndex=milestones.findIndex(m=>m*DAY>st.streak), next=nextIndex<0?365:milestones[nextIndex], j=entry(), total=getTotal(now), target=state.target;
 return (st.active?`<section class="rq-card rq-hero"><div class="rq-eyebrow">${k.name} · Depuis la dernière consommation</div><div class="rq-big" id="rq-clock">${duration(st.streak)}</div><small>Départ : ${fmtDate(t.start)} · Record : <span id="rq-best">${duration(st.best)}</span></small><div class="rq-track" role="progressbar" aria-label="Prochain objectif" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${Math.min(100,Math.floor(st.streak/(next*DAY)*100))}"><i id="rq-nextbar" style="width:${Math.min(100,st.streak/(next*DAY)*100)}%"></i></div><div class="rq-row"><small id="rq-nexttitle">${nextIndex<0?'Tous les paliers atteints':capLabel(next)+' · '+titles[nextIndex]}</small><small id="rq-nexttime">${nextIndex<0?'Bravo !':duration(next*DAY-st.streak)}</small></div><div class="rq-grid">${metric('Économies estimées',euro(st.saved),'rq-saved')}${metric(k.unit+' évité(e)s',st.avoided==null?'À renseigner':st.avoided,'rq-avoided')}</div><div class="rq-actionrow">${button('SOS envie','sos','rq-primary')}${button('Noter un écart','lapse')}</div></section>`:isPlanned(t,now)?planned(t,now):intro(t))+
 island(now,st)+
 section('Mon budget retrouvé',`${t.minutes>0&&st.avoided!=null?'<p>Temps retrouvé estimé · '+Math.round(st.avoided*t.minutes/6)/10+' h</p>':''}${state.project?'<p>Projet · '+esc(state.project)+'</p>':''}<div class="rq-grid">${metric('Par jour',euro(t.budget))}${metric('Par semaine',euro(t.budget==null?null:t.budget*7))}${metric('Sur 30 jours',euro(t.budget==null?null:t.budget*30))}${metric('Sur un an',euro(t.budget==null?null:t.budget*365))}</div><div class="rq-row"><span>Total depuis les départs</span><b id="rq-total">${euro(total)}</b></div>${target>0?`<small>Objectif : ${euro(target)}</small><div class="rq-track"><i id="rq-target" style="width:${total==null?0:Math.min(100,Math.max(0,total/target*100))}%"></i></div>`:''}<p class="rq-caption">Projections à consommation nulle. Cumul estimé au prorata du temps, dépenses des écarts déduites. Évite de compter deux fois le tabac inclus dans les joints. ${button('Modifier mon budget','settings','rq-subtle')}</p>`) +
 quickMenu()+
 (state.selected==='cannabis'?dailyCard(now):'')+
 discoveryCard(false,now)+
 section('Ta mission du jour',`<p class="rq-quote">« ${esc(messages[dayIndex()%messages.length])} »</p>${state.reason?`<p><small>Mon pourquoi</small><br>${esc(state.reason)}</p>`:''}<label class="rq-check"><input type="checkbox" id="rq-quest" ${j.done?'checked':''}> ${st.active&&Math.floor(st.streak/DAY)===10?'Consacrer 30 minutes à un projet créatif':quests[dayIndex()%quests.length]}</label><div class="rq-actionrow">${button(j.checked?'Modifier mon bilan':'Faire mon bilan','journal','rq-primary')}${button('Mon pourquoi','settings')}</div>`) +
 comparison();
}
function healthSource(id){
 const source=healthSources[id];
 return source?`<a href="${source[1]}" target="_blank" rel="noopener noreferrer">${source[0]}</a>`:'';
}
function nextHealthText(p,t,now){
 if(!p.next)return 'Tous les repères de temps ont été franchis.';
 if(p.planned)return 'Dans '+countdown(t.start+p.next[0]*DAY,now)+' · après ton départ programmé';
 if(!p.st.active)return 'Après le démarrage de ton suivi';
 return 'Dans '+countdown(now+Math.max(0,p.next[0]*DAY-p.st.streak),now);
}
function healthView(){
 const now=Date.now(),k=state.selected,t=track(),p=healthProgress(k,t,now),percent=p.done/p.steps.length*100;
 let offset=0;
 const hero=`<section class="rq-card rq-hero rq-health-summary" id="rq-health-summary" data-signature="${p.signature}"><div class="rq-eyebrow">${kinds[k].name} · Parcours santé</div><div class="rq-big">${p.done} <small>/ ${p.steps.length} repères de temps</small></div><div class="rq-track" role="progressbar" aria-label="Repères de temps franchis" aria-valuemin="0" aria-valuemax="${p.steps.length}" aria-valuenow="${p.done}"><i style="width:${percent}%"></i></div><p>${p.planned?'Départ programmé le '+fmtDate(t.start):p.st.active?'Chaque période sans nouvelle consommation compte.':'Prépare ton parcours et choisis ta date de départ.'}</p><div class="rq-health-next"><small>${p.next?'Prochain repère':'Parcours complété'}</small><b>${p.next?p.next[1]+' · '+p.next[3]:'Bravo pour ton parcours !'}</b><small id="rq-health-time">${nextHealthText(p,t,now)}</small></div><p class="rq-caption">Les étapes indiquent uniquement le temps écoulé depuis la dernière consommation enregistrée, pas ton état de santé réel. ${k==='tabac'?'Les bénéfices liés à la fumée dépendent aussi de l’arrêt des autres fumées.':'Le sevrage varie beaucoup et peut être plus long après une consommation régulière.'}</p></section>`;
 const route=health[k].map(group=>{
  const first=offset,amount=Math.min(group.steps.length,Math.max(0,p.done-first));
  const cards=group.steps.map(([d,when,tag,title,desc,source])=>{
   const i=offset++,status=i<p.done?'done':i===p.done?'next':'locked';
   return `<article class="rq-health-node" data-state="${status}"><span class="rq-dot" aria-hidden="true">${status==='done'?'★':status==='next'?'◆':'◇'}</span><div class="rq-health-info"><div class="rq-health-meta"><small>${when} · ${tag}</small><span class="rq-health-status">${status==='done'?'Franchi':status==='next'?'Prochain':'À venir'}</span></div><strong>${title}</strong><p>${desc}</p>${healthSource(source)}</div></article>`;
  }).join('');
  return `<section class="rq-card rq-health-phase"><div class="rq-phase-head"><h3>${group.title}</h3><small>${amount}/${group.steps.length}</small></div><div class="rq-health-path">${cards}</div></section>`;
 }).join('');
 const observe=k==='tabac'?[['Souffle','Essoufflement, toux'],['Sens','Goût, odorat'],['Humeur','Irritabilité, stress'],['Envies','Moments déclencheurs']]:[['Sommeil','Réveils, durée, rêves'],['Humeur','Stress, motivation'],['Mémoire','Concentration, attention'],['Respiration','Toux, gêne respiratoire']];
 const journalCard=section('Ce que tu ressens vraiment',`<p>Observe tes propres changements sans les comparer à un délai idéal.</p><div class="rq-health-observe">${observe.map(([label,desc])=>`<div><b>${label}</b><small>${desc}</small></div>`).join('')}</div>${k==='cannabis'?`<p class="rq-caption">Si tu fumais du cannabis, arrêter peut aussi atténuer la toux et les expectorations. Aucun délai précis n’est garanti. ${healthSource('lungs')}. Si les joints étaient mélangés au tabac, le manque de nicotine peut se superposer.</p>`:''}<div class="rq-actionrow">${button('Faire mon bilan','journal','rq-primary')}${button('SOS envie','sos')}</div>`);
 return hero+comparison()+(k==='cannabis'?dailyCard(now)+themeCard(now)+detectionCard(now):'')+discoveryCard(true,now)+journalCard+route+support();
}
function support(){return `<section class="rq-card rq-help"><h3>Tu n’as pas à faire ça seul</h3><p>Pour le tabac, un médecin ou un pharmacien peut t’aider à choisir un accompagnement et des substituts nicotiniques adaptés, y compris si tes joints contenaient du tabac.</p><p><a href="tel:3989">39 89 · Tabac Info Service</a></p><p>Pour le cannabis, un médecin ou un CSAPA peut t’accompagner. Si ton sommeil, ton humeur ou ton anxiété deviennent difficiles à gérer, consulte.</p><p><a href="tel:0800231313">0 800 23 13 13 · Drogues Info Service</a></p><small>En cas de détresse médicale immédiate, appelle le 15 ou le 112.</small></section>`}
function journalStats(days){
 const current=days.map(x=>x.j).filter(j=>j?.checked);
 const fields=[['sleep','Sommeil (h)'],...journalFields,['mood','Humeur'],['craving','Envies (0–10)']];
 return section('Mes statistiques · 7 jours',`<p class="rq-caption">Moyennes de tes notes réelles : aucune valeur inventée. Rêves = intensité, pas qualité. Les scores ne sont pas des taux de guérison.</p><div class="rq-grid">${fields.map(([key,label])=>{const values=current.map(j=>j[key]).filter(v=>v!=null);const mean=values.length?(values.reduce((a,b)=>a+b,0)/values.length).toLocaleString('fr-FR',{maximumFractionDigits:1}):'—';return metric(label,mean+(values.length?(key==='sleep'?' h':key==='craving'?'/10':'/5'):'')+' <small>'+values.length+' relevé(s)</small>')}).join('')}</div>`);
}
function journal(){
 const j=entry(), days=Array.from({length:7},(_,i)=>{const d=new Date();d.setDate(d.getDate()-6+i);const ds=localDate(d);return {label:d.toLocaleDateString('fr-FR',{weekday:'short'}),j:state.journal[ds],date:ds}});
 const recent=Object.entries(state.journal).filter(([,v])=>v.checked).sort((a,b)=>b[0].localeCompare(a[0])).slice(0,14);
 return section('Mon bilan quotidien',`<small>${new Date().toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long'})}</small><div class="rq-week">${days.map(d=>`<div data-checked="${!!d.j?.checked}"><span>${d.label}</span><b aria-label="${d.date} ${d.j?.checked?'bilan fait':'non renseigné'}">${d.j?.checked?'✓':'–'}</b></div>`).join('')}</div><form class="rq-form" data-rq-form="journal"><label>Humeur<select name="mood" required><option value="">Choisir</option>${['Très difficile','Difficile','Moyenne','Bonne','Excellente'].map((m,i)=>`<option value="${i+1}" ${j.mood===i+1?'selected':''}>${m}</option>`).join('')}</select></label><div class="rq-grid"><label>Sommeil (heures)<input name="sleep" type="number" min="0" max="12" step=".5" value="${esc(j.sleep)}" placeholder="Facultatif"></label><label>Envie de fumer (0–10)<input name="craving" type="number" min="0" max="10" value="${esc(j.craving)}" placeholder="Facultatif"></label></div><div class="rq-grid">${journalFields.map(([key,label])=>rating(key,label,j[key])).join('')}</div><small>À gauche = sans note. 1 = très faible ; 5 = très élevé. Pour les rêves : 1 = peu marquants, 5 = très intenses. Pour le souffle : 5 = très confortable.</small><label class="rq-check"><input type="checkbox" name="dream" ${j.dream?'checked':''}> Je me souviens d’un rêve</label><label class="rq-check"><input type="checkbox" name="art" ${j.art?'checked':''}> J’ai terminé un projet créatif sans cannabis</label><label>Qu’est-ce qui t’a aidé aujourd’hui ?<textarea name="note" maxlength="500" placeholder="Écris librement…">${esc(j.note)}</textarea></label><button class="rq-primary" type="submit">Enregistrer mon bilan</button></form>`)+comparison()+journalStats(days)+section('Historique',recent.length?recent.map(([d,v])=>`<div class="rq-step"><span class="rq-dot">✓</span><div><b>${d.split('-').reverse().join('/')}</b><small>Humeur ${v.mood??'—'}/5 · Sommeil ${v.sleep??'—'} h · Envie ${v.craving??'—'}/10</small><small>${journalFields.filter(([key])=>v[key]!=null).map(([key,label])=>label+' '+v[key]+'/5').join(' · ')}</small>${v.note?`<p>${esc(v.note)}</p>`:''}</div></div>`).join(''):'<small>Ton premier bilan apparaîtra ici.</small>')+section('Envies enregistrées',state.urges.length?state.urges.slice(-12).reverse().map(v=>`<div class="rq-step"><span class="rq-dot">${v.helped?'✓':'·'}</span><div><b>${kinds[v.kind].name} · ${fmtDate(v.at)}</b><small>Intensité ${v.intensity??'—'}/10 · ${esc(v.trigger||'Sans déclencheur noté')}${v.helped?' · Exercice terminé':''}</small></div></div>`).join(''):'<small>Tu peux en noter depuis SOS envie.</small>');
}
function sos(){
 return section('Une envie ? Fais une pause.',`<p>Tu n’as pas besoin de lutter contre l’envie de front. Prends quelques minutes : éloigne-toi de ce qui déclenche l’envie, bois un verre d’eau, respire tranquillement sans te forcer ou contacte un proche.</p><div class="rq-sos" id="rq-timer">${timerEnd?timerText():timerFinished?'✓':'3:00'}</div><div class="rq-actionrow">${button(timerEnd?'Étendre de 3 min':'Lancer 3 minutes','timer','rq-primary')}${button('Arrêter le minuteur','timer-stop')}</div><p class="rq-caption" id="rq-timerstatus">${timerFinished?'Pause terminée. Comment te sens-tu ?':'Le but est de créer un peu de distance, pas de faire disparaître l’envie à tout prix.'}</p><form class="rq-form" data-rq-form="urge"><label>Intensité (0–10)<input type="number" name="intensity" min="0" max="10" required value="5"></label><label>Déclencheur<select name="trigger"><option value="">Non renseigné</option><option>Stress</option><option>Ennui</option><option>Après un repas</option><option>Soirée / entourage</option><option>Habitude</option><option>Autre</option></select></label><label class="rq-check"><input type="checkbox" name="helped" ${timerFinished?'checked':''}> J’ai fait une pause ou choisi une alternative</label><label class="rq-check"><input type="checkbox" name="resisted"> J’ai traversé cette envie sans consommer</label><button type="submit" class="rq-primary">Noter cette envie</button></form>`)+support();
}
function settings(){
 const t=track(), k=kinds[state.selected];
 return section('Paramètres · '+k.name,`<form class="rq-form" data-rq-form="settings"><label>Date et heure d’arrêt (passée ou à venir)<input type="datetime-local" name="start" value="${t.start?dateValue(t.start):dateValue(Date.now())}" required></label><small>Choisis ta dernière consommation ou programme ton arrêt dans le futur. Le suivi commencera à la date et à l’heure choisies.</small><div class="rq-grid"><label>${k.unit} par jour avant l’arrêt<input type="number" name="qty" value="${esc(t.qty)}" placeholder="Ex. 10" min="0" max="200" step=".1"></label><label>Minutes par unité (facultatif)<input type="number" min="0" max="1440" name="minutes" value="${esc(t.minutes)}"></label><label>Ancien budget journalier (€)<input type="number" name="budget" value="${esc(t.budget)}" placeholder="Ex. 8,50" min="0" max="1000" step=".01"></label></div><small>Le budget cannabis ne doit pas inclure les dépenses tabac déjà comptées dans l’autre suivi. Les estimations ne sont pas un relevé bancaire.</small><button type="submit" class="rq-primary">Enregistrer la date et les paramètres</button></form><details><summary>Historique des écarts (${t.lapses.length})</summary>${t.lapses.length?t.lapses.slice().reverse().map(e=>`<div class="rq-row"><small>${fmtDate(e.at)} · ${e.qty} ${k.unit} · ${euro(e.cost)}</small></div>`).join(''):'<small>Aucun écart enregistré.</small>'}${t.start?button('Annuler le dernier écart','undo','rq-subtle'):''}</details>`) +section('Ma motivation',`<form class="rq-form" data-rq-form="motivation"><label>Pourquoi j’arrête<textarea name="reason" maxlength="350" placeholder="Ce qui compte pour moi…">${esc(state.reason)}</textarea></label><label>Projet à financer<input name="project" maxlength="80" value="${esc(state.project)}"></label><label>Objectif d’économies (€)<input type="number" name="target" min="0" max="1000000" step="1" value="${esc(state.target)}" placeholder="Un projet qui te motive"></label><button type="submit" class="rq-primary">Enregistrer</button></form>`)+(state.selected==='cannabis'?section('Notifications du parcours',`<label class="rq-check"><input type="checkbox" id="rq-daily-reminders" ${state.dailyReminders?'checked':''}> Rappels quotidiens à 9 h après chaque palier, puis aux étapes suivantes</label><p class="rq-caption">Les rappels apparaissent dans la liste de LiveQuest ; l'envoi iPhone nécessite les notifications autorisées et l’application active. Leur texte peut apparaître sur l’écran verrouillé. Les anciens rappels restent dans l’historique.</p>`):'')+section('Confidentialité',`<p>Le suivi est conservé sur cet appareil dans le navigateur, sans compte ni synchronisation. Il n’est pas publié sur GitHub. Effacer les données du navigateur peut le supprimer.</p><div class="rq-actionrow">${button('Effacer ce suivi','reset','rq-danger')}</div>`);
}
function lapse(){
 const t=track(), k=kinds[state.selected]; if(!stats(t).active)return settings();
 return section('Un écart ne définit pas ton parcours',`<p>Enregistre seulement ce qui s’est réellement passé. Le compteur depuis la dernière consommation repartira de maintenant ; le record, les efforts et les notes restent.</p><form class="rq-form" data-rq-form="lapse"><label>Quantité consommée (${k.unit})<input type="number" name="qty" required min=".1" max="200" step=".1" value="1"></label><label>Coût réel (€), si connu<input type="number" name="cost" min="0" max="1000" step=".01" placeholder="Estimé si possible"></label><small>Sans montant, une approximation est calculée à partir de ton budget et de ta consommation de référence. Si aucun prix ne peut être estimé, le cumul n’est pas chiffré.</small><button class="rq-primary" type="submit">Enregistrer et continuer</button>${button('Annuler','overview')}</form>`);
}
function render(){
 if(root.hidden)return;
 root.style.setProperty('--rq-accent',kinds[state.selected].color);
 root.innerHTML=`<div class="rq-title"><div><small>MA SANTÉ</small><h2>Renouveau.</h2></div><span class="rq-brand">✦ LiveQuest</span></div><div class="rq-switch">${Object.keys(kinds).map(k=>`<button type="button" data-rq-kind="${k}" aria-pressed="${state.selected===k}"><span>${kinds[k].name}<small>${getStatus(state.tracks[k])}</small></span><span>${state.selected===k?'●':'○'}</span></button>`).join('')}</div><div class="rq-tabs" role="tablist" aria-label="Renouveau">${subTabs.map(([id,text])=>`<button type="button" role="tab" data-rq-act="${id}" aria-selected="${tab===id}">${text}</button>`).join('')}</div>${!storageOK?'<p class="rq-flash" role="alert">Stockage indisponible : les modifications peuvent être perdues au rechargement.</p>':''}${flash?`<p class="rq-flash" role="status">${esc(flash)}</p>`:''}<div role="tabpanel">${({overview,health:healthView,journal,sos,settings,lapse}[tab]||overview)()}</div>`;
}
function timerText(){const s=Math.max(0,Math.ceil((timerEnd-Date.now())/1000));return `${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`}
function tick(){
 updateHomeWidget();
 if(timerEnd&&Date.now()>=timerEnd){timerEnd=0;timerFinished=true;if(!root.hidden&&tab==='sos'){const e=root.querySelector('#rq-timerstatus');if(e)e.textContent='Pause terminée. Comment te sens-tu ?'}}
 if(root.hidden)return;
 const set=(id,v)=>{const e=root.querySelector('#'+id);if(e)e.textContent=v};
 if(tab==='sos')set('rq-timer',timerEnd?timerText():timerFinished?'✓':'3:00');
 const now=Date.now(),t=track(),st=stats(t,now);
 if(tab==='overview'||tab==='health'){
  updateDiscovery(now);
  if(state.selected==='cannabis'){
   const p=cannabisTimeline(t,now),el=root.querySelector('#rq-daily'),sig=p.st.active+':'+p.day+':'+localDate(now);
   if(el&&el.dataset.sig!==sig){el.outerHTML=dailyCard(now);}
   else if(p.start&&p.next)set('rq-daily-next',countdown(p.start+p.next[0]*DAY,now));
   const u=root.querySelector('#rq-urine'),next=urineDays.find(d=>!p.st.active||d>p.days);
   if(u&&u.dataset.sig!==p.st.active+':'+p.urineDone)u.outerHTML=detectionCard(now);
   else if(p.start&&next)set('rq-urine-next',' · '+countdown(p.start+next*DAY,now));
  }
 }
 for(const k of Object.keys(kinds)){
  const el=root.querySelector('[data-rq-kind="'+k+'"] small'),status=getStatus(state.tracks[k],now);
  if(el&&el.textContent!==status)el.textContent=status;
 }
 if(tab==='health'){
  const p=healthProgress(state.selected,t,now),el=root.querySelector('#rq-health-summary');
  if(el&&el.dataset.signature!==p.signature){render();return}
  set('rq-health-time',nextHealthText(p,t,now));return;
 }
 if(tab!=='overview')return;
 if(celebration&&now>=celebration.until){celebration=null;root.querySelector('.rq-unlock')?.remove()}
 if(st.active&&!root.querySelector('#rq-clock')||!st.active&&root.querySelector('#rq-clock')){render();return}
 if(isPlanned(t,now))set('rq-countdown',countdown(t.start,now));
 const total=getTotal(now),nextIndex=milestones.findIndex(m=>m*DAY>st.streak),next=nextIndex<0?365:milestones[nextIndex];
 set('rq-clock',duration(st.streak));set('rq-best',duration(st.best));set('rq-saved',euro(st.saved));set('rq-avoided',st.avoided==null?'À renseigner':st.avoided);set('rq-total',euro(total));set('rq-nexttitle',nextIndex<0?'Tous les paliers atteints':capLabel(next)+' · '+titles[nextIndex]);set('rq-nexttime',nextIndex<0?'Bravo !':duration(next*DAY-st.streak));
 const b=root.querySelector('#rq-nextbar');if(b){const pct=Math.min(100,st.streak/(next*DAY)*100);b.style.width=pct+'%';b.parentElement.setAttribute('aria-valuenow',String(Math.floor(pct)))}
 const target=root.querySelector('#rq-target');if(target)target.style.width=(total!=null&&state.target>0?Math.min(100,Math.max(0,total/state.target*100)):0)+'%';
 if(root.querySelector('#rq-island')?.dataset.sig!==signature(now))render();
}
root.addEventListener('click',e=>{
 const k=e.target.closest('[data-rq-kind]')?.dataset.rqKind;
 if(k&&kinds[k]){state.selected=k;tab='overview';flash='';save();render();return}
 const action=e.target.closest('[data-rq-act]'),a=action?.dataset.rqAct;if(!a)return;
 flash='';
 if(a==='agenda-tabac'){
  if(syncTabacAgenda(true)&&typeof view==='function'&&typeof calendarSelect96==='function'){
   view('agenda');calendarSelect96(localDate(state.tracks.tabac.start));window.scrollTo?.({top:0,behavior:'auto'});return;
  }
  flash='Impossible de synchroniser l’agenda sur cet appareil. Vérifie la sauvegarde de ton calendrier.';
 }
 else if(a==='start'){const t=track();if(!t.start||isPlanned(t)){if(t.start&&!confirm('Démarrer ton arrêt maintenant au lieu de la date programmée ?'))return;t.start=Date.now();save();flash='Ton suivi commence. Tu peux renseigner tes habitudes dans les réglages.'}tab='overview'}
 else if(a==='timer'){timerEnd=Date.now()+180000;timerFinished=false;tick();return}
 else if(a==='timer-stop'){timerEnd=0;timerFinished=false;tick();return}
 else if(a==='undo'){const t=track();if(t.lapses.length&&confirm('Annuler uniquement le dernier écart enregistré ?')){t.lapses.pop();save();flash='Dernier écart annulé.'}}
 else if(a==='reset'){if(confirm('Effacer définitivement les dates, budgets, écarts, bilans et motivations de Renouveau sur cet appareil ?')){state=fresh();celebration=null;save();tab='overview';flash='Les données Renouveau ont été effacées.'}}
 else if(['overview','health','journal','sos','settings','lapse'].includes(a)){tab=a}
 render();
 if(action.dataset.rqQuick==='true')root.scrollIntoView?.({behavior:'auto',block:'start'});
});
root.addEventListener('change',e=>{if(e.target.id==='rq-daily-reminders'){state.dailyReminders=e.target.checked;save();flash=state.dailyReminders?'Rappels du parcours activés.':'Rappels à venir désactivés.';render();return}if(e.target.id==='rq-quest'){state.journal[today()]={...entry(),done:e.target.checked};save();if(!storageOK){flash='Impossible d’enregistrer la mission.';render()}}});
root.addEventListener('submit',e=>{
 const form=e.target;if(!form.dataset.rqForm)return;e.preventDefault();const f=new FormData(form),t=track(),now=Date.now();
 switch(form.dataset.rqForm){
 case 'settings':{const start=+new Date(String(f.get('start')));if(!Number.isFinite(start)||start<=0){flash='Choisis une date et une heure valides.';render();return}
  if(t.start&&Math.abs(start-t.start)<60000){/* preserve exact seconds from original start */}
  else if(t.start&&t.lapses.length&&!confirm('Changer le début du suivi modifie les calculs historiques. Continuer ?'))return;
  else t.start=start;
  t.minutes=num(f.get('minutes'),1440);t.qty=num(f.get('qty'),200);t.budget=num(f.get('budget'),1000);tab='overview';flash=isPlanned(t,now)?'Arrêt programmé le '+fmtDate(t.start)+'.':'Paramètres enregistrés.';break}
 case 'motivation':state.project=String(f.get('project')||'').trim().slice(0,80);state.reason=String(f.get('reason')||'').trim().slice(0,350);state.target=num(f.get('target'),1000000);flash='Motivation enregistrée.';break;
 case 'journal':state.quest.dream ||= f.has('dream');state.quest.art ||= f.has('art');
 state.journal[today()]={...entry(),dream:f.has('dream'),art:f.has('art'),mood:num(f.get('mood'),5),sleep:num(f.get('sleep'),12),craving:num(f.get('craving'),10),...journalRatings(Object.fromEntries(journalFields.map(([key])=>[key,f.get(key)]))),note:String(f.get('note')||'').trim().slice(0,500),checked:true};flash='Bilan enregistré. Un pas de plus.';break;
 case 'urge':if(f.has('resisted')&&Number(f.get('intensity'))>=7)state.quest.wins++;state.urges.push({at:now,kind:state.selected,intensity:num(f.get('intensity'),10),trigger:String(f.get('trigger')||''),helped:f.get('helped')==='on'});state.urges=state.urges.slice(-500);timerEnd=0;timerFinished=false;flash='Envie enregistrée. Merci de prendre soin de toi.';break;
 case 'lapse':{awards(now);const q=num(f.get('qty'),200);if(!stats(t,now).active||!q)return;let cost=num(f.get('cost'),1000);if(cost==null&&t.qty>0&&t.budget!=null)cost=Math.round(t.budget/t.qty*q*100)/100;t.lapses.push({at:now,qty:q,cost});tab='overview';flash='Écart enregistré. Tu peux reprendre dès maintenant.';break}
 default:return;
 }
 save();render();
});
new MutationObserver(()=>{if(!root.hidden){tab='overview';flash='';render();}}).observe(root,{attributes:true,attributeFilter:['hidden']});
window.addEventListener('storage',e=>{if(e.key===KEY){try{state=normalize(JSON.parse(e.newValue||'null'));syncTabacAgenda();syncCannabisReminders();updateHomeWidget();render()}catch{}}});
syncTabacAgenda();syncCannabisReminders();
function syncJuneReview(){
 const date='2027-06-19T10:00',t='Bilan des 6 mois · Boulot, appart, sport et vie amoureuse',marker=KEY+'-review-20270619';
 try{
  if(Date.now()>=+new Date(date)||localStorage.getItem(marker))return;
  agendaPersist110();
  agendaImportItem107({t,date,before:30});
  syncAgendaReminders104();
  window.save();
  const disk=agendaDisk110();
  if(!disk?.events.some(e=>e.t===t&&e.date===date))return;
  localStorage.setItem(marker,date);
  if(typeof extras==='function')extras();
  if(typeof reminderList==='function')reminderList();
 }catch(err){console.warn('LiveQuest : bilan non synchronisé',err)}
}
syncJuneReview();
setInterval(tick,1000);
if(location.hash==='#renouveau'&&typeof view==='function')view('renouveau');
window.addEventListener('hashchange',()=>{if(location.hash==='#renouveau'&&typeof view==='function')view('renouveau')});
if(!root.hidden)render();
})();