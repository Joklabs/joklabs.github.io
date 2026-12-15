// Each pair is French | English. Only verified public projects get a slug.
export const projects = [
  {
    id: "crafterfinder",
    name: "CrafterFinder 2.0",
    category: "Artisanat & économie|Crafting & economy",
    color: "#f4a54d",
    slug: "crafterfinder",
    version: "1.5.3",
    date: "2026-11-29",
    command: "/cf",
    intro:
      "Cherche une recette, retrouve les artisans qui la connaissent et contacte-les en jeu. L’annuaire s’enrichit au fil des rencontres sur ton royaume.|Look up a recipe, find the artisans who know it and whisper them in game. Your directory grows as you meet other players on your realm.",
    features: [
      "Parcours les métiers et les fiches des artisans qui partagent leurs recettes.|Browse professions and profiles of artisans who share their recipes.",
      "Scanne les recettes apprises par ton personnage et retrouve tes artisans favoris.|Scan your character’s learned recipes and save trusted crafters as favorites.",
      "Ouvre une conversation privée depuis une fiche pour convenir du prix et des composants.|Whisper a crafter from their profile to agree on materials and a price.",
    ],
    change:
      "Les recettes sont regroupées par catégorie. Clique sur un titre pour replier la liste.|Recipes are grouped by category. Click a heading to collapse its list.",
    beta: "La branche 2.0.1-beta.1 intègre la nouvelle interface, l’atelier de calcul des composants et un module d’inventaire. La couverture de la banque reste à vérifier.|The 2.0.1-beta.1 branch includes the new interface, a materials calculator and an inventory module. Bank coverage still needs verification.",
    plan: "Les pistes économiques pour la 2.0 incluent l’analyse de l’hôtel des ventes, l’historique des prix, Vendor Sniper, Vendor Craft et Craft Profit. Ces outils ne sont pas annoncés dans la version publique.|Economic tools under consideration for 2.0 include auction house analysis, price history, Vendor Sniper, Vendor Craft and Craft Profit. These tools are outside the published feature list.",
    q: "Pourquoi mon annuaire est-il presque vide ?|Why is my directory nearly empty?",
    a: "Les données viennent des autres utilisateurs rencontrés. Laisse l’addon actif et ouvre tes métiers pour partager tes propres recettes.|Data comes from other users you encounter. Keep the addon enabled and open your professions to share your own recipes.",
  },
  {
    id: "warbringer",
    name: "Warbringer Forever",
    category: "PvP sauvage|World PvP",
    color: "#ff535e",
    slug: "warbringer-forever",
    version: "1.0.0",
    date: "2026-12-01",
    command: "/wb",
    intro:
      "Retrouve les adversaires que tu croises en Azeroth. Chaque rencontre en monde ouvert nourrit un historique personnel de tes combats.|Recognize opponents you meet across Azeroth. Each open-world encounter builds a personal record of your battles.",
    features: [
      "Suis tes victoires, morts et assistances en séparant les résultats confirmés des estimations.|Track kills, deaths and assists with confirmed results shown separately from estimates.",
      "Gagne des points de guerre et progresse à travers 14 grades.|Earn War Points and progress through 14 ranks.",
      "Identifie ta Némésis et consulte l’historique de tes duels en monde ouvert avec chaque rival.|Find your Nemesis and review your open-world encounters with each rival.",
    ],
    change:
      "La version 1.0.0 propose un suivi du PvP sauvage avec rivalités, classement et saisons de 90 jours.|Version 1.0.0 tracks world PvP with rivalries, rankings and 90-day seasons.",
    plan: "Le cycle des saisons permet de comparer tes records. Aucune date de mise à jour supplémentaire n’est annoncée.|Season archives let you compare personal records. No further update date has been announced.",
    q: "Les arènes et champs de bataille comptent-ils ?|Do arenas and battlegrounds count?",
    a: "Seuls les affrontements en PvP sauvage comptent. Les duels organisés, arènes et champs de bataille sont exclus.|Only world PvP counts. Formal duels, arenas and battlegrounds are excluded.",
  },
  {
    id: "rollguard",
    name: "RollGuard Forever",
    category: "Butin & accessibilité|Loot & accessibility",
    color: "#528afa",
    slug: "rollguard-forever",
    version: "1.7.0",
    date: "2026-11-29",
    command: "/rg",
    intro:
      "Lis les jets de butin du groupe dans une seule fenêtre. Retrouve le choix de chaque joueur et le résultat du jet sans remonter le fil de discussion.|Read group loot rolls in one window. See each player’s choice and the winning roll without scrolling through chat.",
    features: [
      "Compare Besoin, Cupidité et Passer dans des fiches redimensionnables.|Compare Need, Greed and Pass in resizable cards.",
      "Repère un jet Besoin douteux grâce à une alerte privée et un son facultatif.|Spot questionable Need rolls with private alerts and optional sound.",
      "Relis les jets de ton personnage et ajoute tes propres notes sur les joueurs.|Review your character’s rolls and keep personal notes on players.",
    ],
    change:
      "La version 1.7.0 regroupe le contrôle des jets Besoin, les alertes privées et les notes partagées entre personnages.|Version 1.7.0 brings together Need checks, private alerts and player notes shared across characters.",
    plan: "La version publique couvre le suivi du butin de groupe. Aucune nouvelle fonction datée n’a été annoncée.|The public version covers group loot tracking. No new feature has an announced delivery date.",
    q: "Tout le groupe doit-il installer RollGuard ?|Does everyone in the group need RollGuard?",
    a: "Non. Tu peux aussi saisir /rg demo pour essayer la fenêtre avec des jets simulés.|No. You can also type /rg demo to preview the window with simulated rolls.",
  },
  {
    id: "twinkguard",
    name: "TwinkGuard",
    category: "Équipement & twinks|Gear & twinks",
    color: "#cd66fa",
    version: "0.6.0",
    intro:
      "Prépare un personnage pour une tranche de niveau précise. Le guide de développement classe les améliorations selon ta classe, ta spécialisation et le temps à investir.|Build a character for a specific level bracket. The development guide sorts upgrades by class, specialization and time commitment.",
    features: [
      "Compare les pièces portées aux recommandations du guide.|Compare equipped items with guide recommendations.",
      "Consulte les scores dans les infobulles pour évaluer les caractéristiques d’un objet.|Check tooltip scores to assess item stats.",
      "Suis les étapes du guide et surveille ton expérience pour rester dans ta tranche.|Follow the gearing steps and monitor experience to stay in your bracket.",
    ],
    change:
      "La version de travail 0.6.0 ajoute un guide qui coche les étapes au fil de ton équipement.|Development build 0.6.0 adds a guide that checks off steps as you equip upgrades.",
    plan: "Le guide vise les tranches entre les niveaux 19 et 60. La couverture de chaque spécialisation reste à valider avant diffusion.|The guide targets brackets between levels 19 and 60. Coverage for individual specializations still needs validation before release.",
    q: "Puis-je télécharger la version 0.6.0 ?|Can I download version 0.6.0?",
    a: "Il s’agit d’une version de travail. Aucun téléchargement public vérifié n’est disponible ici.|This is a development build. There is no verified public download here.",
  },
  {
    id: "forever-one",
    name: "Forever One",
    category: "Suite modulaire|Modular suite",
    color: "#9662ff",
    intro:
      "Une suite à composer selon ta façon de jouer. L’idée est de réunir tes outils dans un même espace et de choisir les modules utiles à chaque personnage.|A suite shaped around how you play. The idea is to bring your tools together and choose the modules that matter to each character.",
    features: [
      "Personnaliser l’interface et passer d’un profil à l’autre.|Customize the interface and switch between profiles.",
      "Gérer au même endroit les modules PvP, PvE et les outils économiques.|Manage PvP, PvE and economy modules in one place.",
      "Explorer les pistes Studio, Library, Instinct et une Agora communautaire.|Explore the concepts of Studio, Library, Instinct and a community Agora.",
    ],
    change:
      "Le projet est en conception. Aucune version publique à consigner pour le moment.|The project is in design. There is no public release to document yet.",
    plan: "La priorité envisagée est un socle commun pour les profils et les modules. Les espaces spécialisés restent à définir.|The proposed first step is a shared foundation for profiles and modules. Specialist spaces are still being defined.",
    q: "Les modules sont-ils déjà utilisables ?|Can I use the modules yet?",
    a: "Non. Ils décrivent la vision de Forever One. Le contenu final et le calendrier restent ouverts.|No. They describe the vision for Forever One. The final scope and timeline are still open.",
  },
];
export const labels = {
  home: "Accueil|Home",
  addons: "Addons",
  news: "Actualités|News",
  roadmap: "Roadmap",
  about: "À propos|About",
  support: "Support",
  faq: "FAQ",
  contact: "Contact",
  privacy: "Confidentialité|Privacy",
  changelog: "Notes de version|Changelog",
};
export const faq = [
  [
    "Comment installer un addon ?|How do I install an addon?",
    "Installe <a href='https://www.curseforge.com/download/app'>l’application CurseForge</a> si nécessaire. Dans l’application, sélectionne World of Warcraft puis WoW Forever. Recherche l’addon et clique sur « Installer ». Depuis Firefox, tu peux aussi choisir « Install via App » sur la fiche CurseForge de l’addon et autoriser l’ouverture de l’application. CurseForge place automatiquement l’addon dans le dossier du jeu.|Install the <a href='https://www.curseforge.com/download/app'>CurseForge app</a> if needed. In the app, select World of Warcraft, then WoW Forever. Find the addon and click “Install”. In Firefox, you can also choose “Install via App” on the addon’s CurseForge page and allow the app to open. CurseForge automatically puts the addon in the game folder.",
  ],
  [
    "Puis-je utiliser ces addons sur Retail ou Classic ?|Can I use these addons on Retail or Classic?",
    "Les versions publiées présentées ici ciblent WoW Forever 1.60.1. Vérifie la liste des clients sur chaque fiche CurseForge avant de télécharger.|The published releases featured here target WoW Forever 1.60.1. Check each CurseForge listing for supported clients before downloading.",
  ],
  [
    "Que faire si la fenêtre ne s’affiche pas ?|What if the window does not appear?",
    "Vérifie que l’addon est activé pour ce personnage. Essaie sa commande en jeu, puis /reload. Si le problème persiste, note la version du client et le message exact.|Check that the addon is enabled for this character. Try its chat command, then /reload. If the problem persists, note the client version and exact error message.",
  ],
  [
    "Comment signaler un problème ?|How do I report a problem?",
    "Indique le nom de l’addon, sa version, les actions à reproduire et le résultat attendu. Masque les informations personnelles sur tes captures avant de les publier.|Include the addon name, version, steps to reproduce and expected result. Hide personal information in screenshots before posting.",
  ],
];
