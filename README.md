Ce projet consiste en la création d’une application web développée avec React et TypeScript permettant de générer dynamiquement un tableau des besoins journaliers en protéines.

 L’objectif principal est de proposer un outil interactif qui calcule automatiquement les besoins nutritionnels en fonction du poids corporel et de l’objectif sportif sélectionné.

L’application permet à l’utilisateur de saisir un poids minimum, un poids maximum ainsi qu’un nombre de lignes à afficher. À partir de ces informations, l’application génère automatiquement une série de poids répartis de manière régulière entre les deux bornes. Cela permet de visualiser plusieurs cas en une seule fois, sans devoir effectuer les calculs manuellement pour chaque poids.

Ensuite, l’utilisateur peut sélectionner un ou plusieurs objectifs sportifs parmi plusieurs options : sédentaire, endurance, conservation de la masse musculaire et prise de masse musculaire. Chaque objectif correspond à une plage de recommandations exprimées en grammes de protéines par kilogramme de poids corporel et par jour. Pour chaque poids généré et chaque objectif sélectionné, l’application multiplie le poids par les coefficients minimum et maximum afin d’obtenir une plage de besoins journaliers en grammes.

Le tableau est entièrement généré de manière dynamique. Aucune valeur n’est écrite en dur : tout dépend des paramètres choisis par l’utilisateur. Le tableau ne s’affiche que si les données sont valides et si au moins un objectif est sélectionné.

Un système de validation a été intégré. Les valeurs doivent être positives, le poids minimum doit être strictement inférieur au poids maximum et le nombre de lignes doit être d’au moins deux. Si ces conditions ne sont pas respectées, un message d’erreur s’affiche et le tableau n’est pas généré.

L’application propose également deux fonctionnalités d’export. La première permet d’exporter le tableau au format CSV afin de l’ouvrir dans Excel. La seconde permet de générer un PDF stylisé contenant le tableau, un titre ainsi que la date de génération. Le PDF est créé grâce aux bibliothèques jsPDF et jspdf-autotable, ce qui permet d’obtenir un rendu propre avec un en-tête coloré et des lignes alternées.

Le projet a été développé avec React, TypeScript et Vite pour l’environnement de développement. Le style a été réalisé en CSS personnalisé afin de proposer une interface moderne, structurée et responsive, adaptée aux écrans plus petits.

Pour installer et lancer le projet, il faut d’abord cloner le dépôt, se placer dans le dossier du projet, installer les dépendances avec la commande npm install, puis lancer le serveur de développement avec npm run dev. L’application est ensuite accessible via l’adresse locale fournie par Vite, généralement http://localhost:5173