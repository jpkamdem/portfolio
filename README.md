# Portfolio — Jean-Philippe Kamdem

> Développeur Full-Stack en transition vers le DevOps et le cloud.
> Admis au Master of Science Cloud d'EPITECH (rentrée février 2027), en recherche d'alternance.

![Angular](https://img.shields.io/badge/Angular-22-DD0031?logo=angular&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white)

**Site en ligne : https://jpkamdem.github.io/portfolio/**

![Aperçu du portfolio](/public/projects/portfolio.png)

## Aperçu

Portfolio personnel présentant mon parcours, mes compétences, mes expériences, mes projets et ma formation. Le site est entièrement statique, prérendu au build et redéployé automatiquement à chaque push sur `main`.

| Route | Contenu |
| --- | --- |
| `/` | Nom et intitulé du CV |
| `/a-propos` | Profil |
| `/formation` | Parcours scolaire (EPITECH à venir, Université Gustave Eiffel) |
| `/competences` | Compétences regroupées par domaine |
| `/experiences` | Stages et missions |
| `/projets` | Projets avec illustrations et technologies |
| `/hobbies` | Centres d'intérêt illustrés : films & séries, animes & mangas, jeux vidéo |
| `/contact` | LinkedIn, GitHub, email, téléchargement du CV et formulaire |
| `**` | Page 404 avec redirection vers l'accueil |

## Stack

- **Angular 22** : composants standalone, routes chargées à la demande, mode zoneless
- **Tailwind CSS 4** : palette personnalisée via `@theme`
- **GitHub Actions + GitHub Pages** : build et déploiement automatiques

## Choix techniques

- **Flux des données** : le contenu (profil, compétences, projets, expériences, formations, contacts) est réparti dans de petits services spécialisés, exposés en signals en lecture seule. Modifier une section revient à modifier le service correspondant.
- **Composants réutilisables** : chaque liste suit le même schéma `*Container` → `*Item` → `SkillItem`.
- **Nouvelle syntaxe de template** : `@for` et `@if` à la place des directives structurelles.
- **Chemins d'assets relatifs** : le site est servi sous `/<repo>/`, donc aucune image n'est référencée avec un `/` initial.

## Architecture

```text
├── public/
│   ├── cv-jean-philippe-kamdem.pdf
│   ├── projects/                  # illustrations des projets
│   ├── formations/                # visuels des formations
│   └── hobbies/                   # visuels par catégorie (films-series, animes-mangas, musique, jeux-video)
└── src/
    ├── styles.css                 # Tailwind + palette
    └── app/
        ├── components/            # navbar, containers, items, formulaire
        ├── pages/                 # une page par route
        ├── services/              # un service par section (profile, skill, project, experience, formation, hobby, contact)
        └── types/                 # Skill, Project, Experience, Formation, Hobby, Contact

```

## Prise en main

Prérequis : Node.js 24 et Angular CLI 22.

```bash
git clone https://github.com/<user>/<repo>.git
cd <repo>
npm ci
npm start                          # http://localhost:4200
```

Build de production, à tester en local avec un serveur statique :

```bash
npx ng build --base-href /<repo>/
npx http-server dist/web/browser -p 8080
```

## Modifier le contenu

1. Édite le service correspondant dans `src/app/services/` (par exemple `project-service.ts` pour les projets, `profile-service.ts` pour le titre et le profil).
2. Dépose les images dans `public/projects/`, `public/formations/` ou `public/hobbies/<catégorie>/`, puis référence-les sans `/` initial (`projects/mon-image.png`).(`projects/mon-image.png`).
3. Remplace `public/cv-jean-philippe-kamdem.pdf` pour mettre à jour le CV téléchargeable.
4. Les icônes de compétences viennent de [Devicon](https://devicon.dev/), via CDN.

## Déploiement (CI/CD)

```mermaid
flowchart LR
    A[Push sur main] --> B[npm ci]
    B --> C[ng build<br/>prérendu statique]
    C --> D[Fallback 404.html]
    D --> E[Upload artefact Pages]
    E --> F[Deploy sur GitHub Pages]
```

Le workflow [`deploy.yml`](.github/workflows/deploy.yml) s'exécute à chaque commit sur `main` (et à la demande). Il installe les dépendances de façon reproductible avec `npm ci`, construit le site avec le bon `base-href`, puis le publie via les actions officielles de GitHub Pages.

## Charte graphique

| Nom | Couleur | Usage |
| --- | --- | --- |
| `wine` | `#855353` | Titres, accents |
| `bark` | `#574141` | Texte |
| `blush` | `#bfa5a4` | Bordures, fonds |
| `olive` | `#5f643e` | Boutons, rôles |
| `sage` | `#92966e` | Badges de compétences |

## Licence

Le code est publié sous licence [MIT](LICENSE). Les contenus personnels (textes, CV, images, logos) restent la propriété de Jean-Philippe Kamdem, tous droits réservés.

## Contact

- LinkedIn : https://www.linkedin.com/in/<profil>
- GitHub : https://github.com/<user>
- Email : jpkamdem@proton.me
