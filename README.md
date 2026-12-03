# Portfolio de Pablo — pmaiz

Cette première version présente mon parcours et deux projets réalisés pendant mes études à l'Université de Genève. L'objectif est de compléter le site petit à petit, avec mes projets universitaires et personnels, en expliquant ce que j'ai fait et ce que j'en ai appris.

## Ouvrir le site dans VS Code

1. Ouvrir ce dossier avec **Fichier > Ouvrir le dossier**.
2. Ouvrir `index.html`, puis choisir **Open with Live Server** si l'extension est installée.
3. On peut aussi ouvrir directement `index.html` dans le navigateur : le site ne demande aucune installation.

## Organisation

```text
index.html                         Accueil et profil
projets/chaleur-geneve/index.html   Présentation du CW2
projets/your-own-melody/index.html  Présentation du hackathon
assets/css/style.css               Apparence des trois pages
assets/js/main.js                  Filtres, captures et sommaire
assets/images/                     Captures des applications
assets/favicon.svg                Icône du site
docs/MISE_EN_LIGNE.md              Mise à jour sur GitHub et Cloudflare
docs/SOURCES.md                    Origine des captures et informations
```

Le contenu reste dans le HTML. La feuille CSS rassemble les couleurs, les espacements et l'adaptation aux petits écrans. Le JavaScript apporte les filtres des projets, l'agrandissement des captures et le suivi du sommaire. Il n'y a ni framework ni compilation, et les liens fonctionnent aussi sans JavaScript.

Les commentaires expliquent le rôle des différentes parties du code. Pour modifier une couleur, commencer par les variables de `:root` dans `style.css`. Pour modifier un texte ou ajouter un projet, intervenir dans le fichier HTML concerné. Les chemins sont relatifs pour que les pages fonctionnent en local et sur Cloudflare Pages.

## Ajouter un projet plus tard

1. Copier un dossier de `projets/` en lui donnant un nouveau nom.
2. Adapter le titre, la description, les textes, les liens et les captures dans son `index.html`.
3. Ajouter une carte dans la section `project-grid` de l'accueil.
4. Choisir une catégorie existante dans `data-category`, ou ajouter un bouton correspondant dans `project-filters`.
5. Vérifier la navigation sur ordinateur et téléphone avant de publier.

## Avant de publier

Relire les textes de présentation, les crédits et l'adresse de contact publique. Les liens des démonstrations sont ceux des projets existants. L'application CW2 peut prendre du temps à démarrer si son serveur Render est en veille.

Le site ne mesure pas l'activité des visiteurs et ne contient pas de formulaire ou de compte. Cette version est un point de départ, sans garantie concernant l'acceptation d'un nom de domaine par un service tiers.
