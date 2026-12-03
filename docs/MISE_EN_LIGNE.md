# Mettre cette version en ligne

Le dépôt existant est `pmaiz42/portfolio`. Cloudflare Pages est déjà relié à sa branche `main`.

## Depuis le navigateur GitHub

1. Ouvrir https://github.com/pmaiz42/portfolio.
2. Choisir **Add file > Upload files**.
3. Glisser **le contenu** de ce dossier : `index.html`, `assets`, `projets`, `docs` et `README.md`. Ne pas glisser le dossier `portfolio-v1` lui-même : `index.html` doit rester à la racine du dépôt.
4. Vérifier que GitHub propose bien de remplacer l'ancien `index.html` et d'ajouter les nouveaux fichiers.
5. Donner un message au commit, par exemple `Ajout du profil et des deux pages de projet`, puis valider.
6. Suivre le nouveau déploiement dans Cloudflare > Workers & Pages > pmaiz-portfolio > Deployments.
7. Quand il est réussi, ouvrir https://pmaiz-portfolio.pages.dev/ et vérifier les deux fiches de projet.

Les fichiers livrés ne sont pas envoyés automatiquement sur GitHub. La publication commence lorsque tu valides ce commit.

## Réglages Cloudflare existants

- Branche de production : `main`.
- Framework : `None`.
- Commande de compilation : vide.
- Dossier de sortie : `.` si les fichiers sont à la racine.
- Aucune variable d'environnement nécessaire.

Pour les modifications suivantes dans VS Code, travailler dans le clone local du dépôt et utiliser les commandes Git ou l'onglet **Source Control**. Éviter de maintenir deux copies différentes du portfolio.

Le nom `pmaiz.is-a.dev` n'est pas activé par ces fichiers. Sa demande et la configuration du domaine dans Cloudflare sont des étapes séparées.
