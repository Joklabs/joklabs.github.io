# Recette locale · 15 décembre 2026

Windows, Chrome piloté par Playwright, Node 24.19.0. Exécuter node qa/check.cjs à la racine après installation des outils décrite dans MAINTENANCE. Les captures JPEG et le relevé JSON sont écrits dans qa/results/captures. Le mode --live vise GitHub Pages, écrit dans qa/results/public et compare toutes les images et polices en ligne octet par octet.

- Accueil et échantillon de pages secondaires aux formats 2560×1440, 1920×1080, 1440×900, 1280×720, 768×1024, 390×844 et 360×800. Relecture visuelle, correction des marges, de la bulle et du contraste des logos.
- 30 URL chargées directement, un titre H1 par page, langue et destinations internes vérifiées, images décodées, aucune erreur JavaScript ou requête interne en échec.
- Menu mobile et Échap, navigation, langue et stockage, recherche accentuée, filtres cumulés, zéro résultat, agrandissements et Échap, FAQ au clavier, partage par copie, dialogue, secret et désactivation du dragon après rechargement.
- Axe WCAG A et AA sur accueil, catalogue, support, CrafterFinder et FAQ anglaise. Aucune violation signalée sur ces vues. Cela ne constitue pas une certification. Aucun test matériel iOS ou lecteur d’écran.
- Événement load local de 36 à 72 ms, environ 1,83 Mo avec décodage forcé des illustrations secondaires. Ces chiffres dépendent de la machine. Aucune extrapolation à une connexion mobile.
- GitHub et Issues ont répondu 200. Les fiches CurseForge sont vérifiées par consultation web, le client HTTP direct reçoit une réponse 403. Aucun téléchargement ni installation en jeu pendant la recette.
- npm audit ne signalait aucune vulnérabilité dans les outils locaux au moment des tests.
