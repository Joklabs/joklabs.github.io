# Publication et retour arrière

Seul le dépôt Joklabs/joklabs.github.io est concerné. Le point de départ 0ee067b est conservé sur backup/pre-arcane-forge. La refonte a été préparée sur redesign/arcane-forge.

1. Confirmer l’identité Joklabs avec gh api user --jq .login et contrôler git remote -v.
2. Créer une branche à partir de main à jour. Régénérer le HTML et tester. Vérifier le diff, les licences et l’absence de données privées.
3. Versionner ensemble sources et sorties. Fusionner sans écraser un changement concurrent. Publier main sans forcer.
4. GitHub Pages utilise la racine de main avec .nojekyll. Contrôler le déploiement pour le SHA attendu puis exécuter node qa/check.cjs --live.
5. Pour annuler une fusion, préparer git revert -m 1 sur son commit de fusion dans une nouvelle branche, inspecter et tester avant publication. Pour un commit simple, utiliser git revert sans -m. Ne pas réécrire l’historique.
