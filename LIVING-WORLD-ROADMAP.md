# LiveQuest — monde vivant
Base préservée : branche `backup/v1.73-before-living-world` (V1.73).
Les versions ci-dessous sont des lots indépendants; aucune fonctionnalité existante n'est supprimée.
Mode normal : https://manuelteveny-hue.github.io/App-liveQuest/
Mode test : https://manuelteveny-hue.github.io/App-liveQuest/?test=marine

## V1.74 — vitesses (code livré, validation visuelle à faire)
Moteur réellement actif : lecteur partagé `startMarineEvents62` / `drawTest70`.
Configuration `motion74` : paquebot 33 %, cargo 38 %, cuirassé 42 %, ferry 52 %, vapeur 56 %, régate 75 %, yacht 90 %, chalutier 82 %; voiliers et vedette inchangés. Durées, inertie, roulis et écume ajustés; horloges mécaniques indépendantes. Les chiffres sont provisoires.

## V1.75 — lumière (code livré, validation visuelle à faire)
Conserver calcul solaire Paris, palettes SVG existantes, nuages indépendants et lever de lune. Interpolation du soir, occultation SVG à y=83, disque et reflet synchronisés, palette nuit profonde, galerie 7 phases + curseur + lecture 80 s + pause et retour heure réelle. Vérifier la lumière directe, les reflets, les transitions, la lisibilité et les sources artificielles sur iPhone.

## V1.76 — sauvetage (code livré, validation visuelle à faire)
Même chorégraphie 76 s, jour intact, variante nocturne : faisceau multicalque et balayage, feux, balise rouge, cockpit, zone elliptique éclairée, reflets, couleurs locales sur radeau/câble/sauveteur/remous. Galerie jour et nuit. En normal, variante choisie selon la phase lumineuse.

## Lots suivants — cahier des charges détaillé (voir état V1.79 en fin de document)
- Interactions : routeur pointer events, ondulations sur eau, cornes facultatives Web Audio (opt-in), souffle baleine, envol mouettes, plongée sans bulles, looping avec banderole. Ne pas ajouter d'interactions au soleil, nuages, île, phare, cochon jet-ski.
- Carnet de voyage : registre partagé, livre SVG champagne à droite de la flèche, fiches basées sur les vrais dessins, raretés discrètes, découverte visible en usage actif, stockage persistant; données de test isolées. Pas de notification intrusive.
- Pêche à la canne : nouveau bateau distinct du bateau au filet, lancer, flotteur, pression longue et relâchement, tension visible, plusieurs espèces et tailles, botte, échappée, rupture et records persistants; annulation et capture pointer adaptées à Safari; partie protégée contre départ prématuré.
- Aéronefs : Canadair avec incendie rare et cycle écopage/largage/extinction, largage prématuré tactile avec récupération; dirigeable LiveQuest; montgolfières distantes; avions de ligne lointains et feux.
- Animaux et mystères : tortue, poissons volants; Nessie; bateau fantôme nocturne (pas de pirate classique), dorsales nocturnes, OVNI, Kraken organique et légendaire. Variantes lumineuses, remous, profondeur, mise en scène.
- Interactions autonomes et accomplissements : dauphins/yacht, poissons/pêche, oiseaux/navires, remorqueur/cargo, évitement baleines, régate, incendie/Canadair. Connecter tâches, niveau, objectifs, série de jours et anniversaire sans interruptions intrusives.
- Gestionnaire d'événements : rareté configurable par occasion réelle/temps actif, conditions nocturnes, priorités et collisions; pas de découverte hors écran. Commun : navires, mouettes, voiliers, avions lointains. Peu commun : tortue, montgolfières, dirigeable, poissons volants, pêche. Rare : Canadair, aurore, fantôme, Nessie. Très rare : dorsales, OVNI. Légendaire : Kraken.
- Ne pas développer : cochon volant, sous-marin scientifique, pirate classique, morse du phare.

## Critères de livraison pour chaque lot
Direction artistique et dessins SVG détaillés; mouvements secondaires, profondeur, inertie, reflets et lumière cohérents; entrées/sorties naturelles; test individuel et rejeu; catalogue de découverte; pas de régression de l'interface ni des données; suspension hors écran, réduction des animations, économie de batterie; Safari/PWA et service worker; vérification visuelle réelle lorsque disponible. Les tests de syntaxe seuls ne valident pas la qualité graphique.

## État V1.79 — première intégration des lots suivants
- V1.77 : routeur tactile, rides de l’eau, cornes opt-in, souffle, plongée, dispersion des mouettes, looping, carnet et collection locale séparée en test.
- V1.78 : douze nouvelles scènes SVG (pêche à la canne, dirigeable, montgolfières, avion de ligne, tortue, poissons volants, Canadair, bateau fantôme, Nessie, OVNI, dorsales, Kraken) avec poids de rareté et sélection individuelle; pêche par pression, prises, rupture, collection et records.
- V1.79 : variantes de test de pêche, largage manuel du Canadair après écopage, rotation suivante, récompenses de tâche/niveau/journée, dauphins accompagnant le yacht, cache PWA.
- Ces intégrations sont des premières versions, non validées visuellement ni sur iPhone. Les collisions multi-événements, les autres interactions autonomes, la banderole d’objectif, le navire doré de série de jours, l’anniversaire, les détails de physique, l’intégration lumineuse locale et les tests isolés de toutes les sous-phases restent à perfectionner. Les tests de syntaxe ne remplacent pas des tests d’exécution.
