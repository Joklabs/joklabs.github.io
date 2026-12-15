# Architecture

Le générateur statique Node utilise les modules natifs et écrit les fichiers directement à la racine. Ce choix donne des URL rechargeables, un HTML indexable sans JavaScript et une publication gratuite depuis main sans étape de compilation sur GitHub. Les chemins absolus supposent un domaine racine.

- src/content.mjs contient projets, libellés, questions et traductions sous la forme français|anglais.
- src/dragon.mjs associe les 37 répliques aux pages via hints.
- src/build.mjs assemble le cadre, les listes, fiches, métadonnées, sitemap et robots. Les composants partagent la fonction t. Chaque page embarque les seuls dialogues de sa langue.
- client.js enrichit les pages avec menu, recherche sans accents, sélection de langue, partage, dialogues natifs, mascotte et mouvement.
- style.css contient variables, typographies, composants et règles adaptatives.
- qa contient les scripts de test uniquement.

Les chaînes sont des contenus éditoriaux approuvés incorporés au HTML. Échapper les caractères spéciaux avant d’ajouter une source dynamique. Aucun accès à un compte n’est nécessaire au fonctionnement du site. Les clés locales jl-lang et jl-mute sont facultatives. L’anglais mémorisé redirige une nouvelle visite de la racine. Les URL internes explicites gardent leur langue.
