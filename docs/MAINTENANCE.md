# Maintenance

Depuis la racine avec Node 24, exécuter node src/build.mjs. Le résultat est prêt à servir. Pour la recette, installer Chrome puis lancer npm install --no-save --ignore-scripts playwright@1.66.0 @axe-core/playwright@4.14.1 et node qa/check.cjs. Le serveur local éphémère écoute uniquement sur 127.0.0.1:8263. Les résultats, dépendances et verrous de test restent hors publication.

## Ajouter un projet

1. Ajouter une entrée dans projects avec un id stable en minuscules et des traductions par paires. Garder les textes sans barre verticale interne. Renseigner slug uniquement pour une fiche CurseForge confirmée. Un numéro sans slug reste une version de développement.
2. Ajouter logo.webp et small.webp. Renseigner la liste shots de build.mjs à la même position et nommer les captures id1.webp, id2.webp, etc. Sans capture, conserver une liste vide.
3. Ajouter une réplique dans dragon.mjs et l’associer à l’id. Si les indices changent, réviser les secrets et la rotation dans client.js.
4. Réviser les sélections éditoriales news et home, le nombre de projets de la FAQ et les assertions de compte dans qa/check.cjs.
5. Régénérer, relire les deux langues et comparer le sitemap aux pages. Retirer manuellement les anciennes sorties en cas de renommage. Documenter les sources datées.

Ne jamais déposer d’archive de développement, de clé ni de fichier de profil. Pour changer le domaine, actualiser base et le test public.
