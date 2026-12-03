# Sources et captures

Version préparée le 3 décembre 2026. Les informations ci-dessous permettent de retrouver l'origine des éléments présentés, sans les faire passer pour de nouveaux résultats.

## CW2 — Chaleur à Genève

- Application : https://cw2-chaleur-geneve.onrender.com/
- Données MétéoSuisse, station Genève-Cointrin (GVE), série NBCN quotidienne : https://data.geo.admin.ch/ch.meteoschweiz.ogd-nbcn/gve/ogd-nbcn_gve_d_historical.csv
- Analyse des températures maximales journalières avec Python et pandas. Les graphiques web sont dessinés dans le navigateur ; Matplotlib intervient dans les exports du script Python.

Les captures ont été récupérées parmi les fichiers de préparation de la présentation CW2. Elles proviennent du rendu des fichiers de l'application avec ses réponses API réelles conservées lors de cette préparation. Elles ne constituent pas une nouvelle capture du serveur en direct réalisée pour ce portfolio.

| Fichier du portfolio | Capture source | Vue |
| --- | --- | --- |
| `cw2-apercu.jpg` | `01_2025_30_overview.jpg` | Vue d'ensemble, année 2025, seuil 30 °C |
| `cw2-temperature.jpg` | `03_2025_30_curve.jpg` | Températures journalières, année 2025, seuil 30 °C |
| `cw2-comparaison.jpg` | `07_summer_30_indicators.jpg` | Indicateurs de comparaison des étés, seuil 30 °C |
| `cw2-etes.jpg` | `08_summer_30_months.jpg` | Répartition mensuelle des jours chauds en été, seuil 30 °C |

Les valeurs visibles restent celles des captures. Le texte du portfolio ne présente aucun résultat chiffré calculé ou inventé. Les observations de Cointrin ne décrivent pas tous les quartiers de Genève.

## Your Own Melody

- Dépôt collectif et README : https://github.com/pmaiz42/your-own-melody-hackathon
- Démonstration liée dans le README : https://your-own-melody.jauntyhatch2.chatgpt.site/
- Variante personnalisée pour Lupe : https://github.com/pmaiz42/your-own-melody-LB_version

Les deux images sont les captures présentes dans `docs/images/` du dépôt collectif, copiées sans modification :

- `melody-questionnaire.jpg` : `docs/images/questionnaire.jpg`.
- `melody-prompt.jpg` : `docs/images/prompt.jpg`.

Le fonctionnement décrit a été vérifié dans le véritable `index.html` du dépôt collectif : questionnaire, suggestions de méthodes, visualisation SVG, lecture Web Audio et préparation d'un prompt à copier vers un assistant externe. Le prototype ne fait pas lui-même d'appel à une API d'intelligence artificielle.

Le projet est collectif. L'équipe mentionnée dans le README est composée de Lupe Bosshard, Blertina Kurteshi, Pablo Facundo Maiz Calle, Neroshenan Selva, Renata Manzato et Nadine Panizza. La page ne prétend pas attribuer à Pablo seul le développement du prototype ou les ajouts propres à la variante de Lupe.
