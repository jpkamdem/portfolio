import { Service, signal } from '@angular/core';
import { Contact, Experience, Formation, Project, Skill, SkillGroup } from '../types';

const icon = (name: string, variant = 'original'): string =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${name}/${name}-${variant}.svg`;

const skill = (title: string, iconName: string, variant = 'original'): Skill => ({
  title,
  image: icon(iconName, variant),
});

const SKILLS = {
  linux: skill('Linux', 'linux'),
  bash: skill('Bash', 'bash'),
  docker: skill('Docker', 'docker'),
  dockerCompose: skill('Docker Compose', 'docker'),
  kubernetes: skill('Kubernetes', 'kubernetes'),
  git: skill('Git', 'git'),
  github: skill('GitHub', 'github'),
  githubActions: skill('GitHub Actions', 'githubactions'),
  prometheus: skill('Prometheus', 'prometheus'),
  grafana: skill('Grafana', 'grafana'),
  java: skill('Java', 'java'),
  spring: skill('Spring Boot', 'spring'),
  typescript: skill('TypeScript', 'typescript'),
  javascript: skill('JavaScript', 'javascript'),
  angular: skill('Angular', 'angular'),
  react: skill('React', 'react'),
  reactNative: skill('React Native', 'react'),
  node: skill('Node.js', 'nodejs'),
  python: skill('Python', 'python'),
  fastapi: skill('FastAPI', 'fastapi'),
  php: skill('PHP', 'php'),
  laravel: skill('Laravel', 'laravel'),
  postgres: skill('PostgreSQL', 'postgresql'),
  sql: skill('SQL', 'postgresql'),
};

@Service()
export class PortfolioDataService {
  readonly email = 'jpkamdem@proton.me';

  readonly profile = signal({
    fullName: 'Jean-Philippe KAMDEM',
    headline: 'Développeur logiciel (front, back, mobile) | DevOps, GitOps',
    about:
      "Développeur full-stack de formation (Licence Bac+3), je m'oriente vers l'infrastructure et le cloud et rejoins le Master of Science Cloud d'EPITECH en 02/2027. Mon parcours de développeur m'a conduit à prendre en charge le déploiement de mes propres applications : conteneurisation (Docker), pipelines CI/CD (GitHub Actions), supervision (Prometheus, Grafana) et automatisation (Bash). Utilisateur quotidien de Linux depuis 3 ans, je souhaite consolider mes bases en systèmes, réseaux et Kubernetes, au service de l'exploitation et de l'évolution d'infrastructures fiables et sécurisées.",
  }).asReadonly();

  readonly contacts = signal<Contact[]>([
    {
      label: 'LinkedIn',
      value: 'Mon profil LinkedIn',
      href: 'https://www.linkedin.com/in/TON-PROFIL', // TODO
      external: true,
    },
    {
      label: 'GitHub',
      value: 'Mon profil GitHub',
      href: 'https://github.com/TON-PROFIL', // TODO
      external: true,
    },
    { label: 'Email', value: this.email, href: `mailto:${this.email}` },
    {
      label: 'CV',
      value: 'Télécharger mon CV (PDF)',
      href: 'cv-jean-philippe-kamdem.pdf',
      download: true,
    },
  ]).asReadonly();

  readonly skillGroups = signal<SkillGroup[]>([
    {
      title: 'Systèmes & conteneurs',
      skills: [SKILLS.linux, SKILLS.bash, SKILLS.docker, SKILLS.dockerCompose, SKILLS.kubernetes],
    },
    { title: 'CI/CD & automatisation', skills: [SKILLS.git, SKILLS.githubActions] },
    { title: 'Supervision', skills: [SKILLS.prometheus, SKILLS.grafana] },
    {
      title: 'Développement',
      skills: [
        SKILLS.java, SKILLS.spring, SKILLS.typescript, SKILLS.javascript, SKILLS.angular,
        SKILLS.react, SKILLS.node, SKILLS.python, SKILLS.fastapi, SKILLS.php, SKILLS.laravel,
      ],
    },
    { title: 'Bases de données', skills: [SKILLS.sql, SKILLS.postgres] },
  ]).asReadonly();

  readonly projects = signal<Project[]>([
    {
      title: 'Eurosupply',
      startDate: '09/2026',
      description:
        "Gestionnaire d'inventaire pour vaisseau spatial (projet de formation). Mise en place de la supervision des services (Prometheus, Grafana), d'une pipeline CI/CD GitHub Actions pour automatiser les tests unitaires, d'un environnement de test local avec Docker Compose et d'un script Bash de lancement. Interface Angular / TypeScript et backend Java / Spring Boot.",
      image: '/projects/eurosupply.png',
      skills: [
        SKILLS.angular, SKILLS.typescript, SKILLS.java, SKILLS.spring, SKILLS.docker,
        SKILLS.githubActions, SKILLS.prometheus, SKILLS.grafana, SKILLS.bash,
      ],
    },
    {
      title: 'Pulsora',
      startDate: '10/2024',
      endDate: '03/2025',
      description:
        "Application de gestion d'équipe de football amateur (projet universitaire). Conteneurisation des services frontend et backend, déploiement de test local avec Docker Compose, conception de la base PostgreSQL, développement du backend (Node.js / TypeScript) et d'une partie des interfaces web (React) et mobile (React Native). Coordination technique de l'équipe.",
      image: '/projects/pulsora.png',
      skills: [
        SKILLS.node, SKILLS.typescript, SKILLS.react, SKILLS.reactNative, SKILLS.postgres,
        SKILLS.docker, SKILLS.dockerCompose,
      ],
    },
  ]).asReadonly();

  readonly experiences = signal<Experience[]>([
    {
      title: 'EzCare AI, Paris',
      role: 'Stage - Développeur web full-stack',
      startDate: '04/2025',
      endDate: '08/2025',
      tasks: [
        "Conteneurisation du service d'authentification avec Docker",
        'Déploiement de test local avec Docker Compose',
        'Conception et structuration de la base PostgreSQL',
        "Développement du système d'authentification (Python / FastAPI) et refactoring de l'interface (React / TypeScript)",
      ],
      skills: [
        SKILLS.docker, SKILLS.dockerCompose, SKILLS.postgres, SKILLS.python, SKILLS.fastapi,
        SKILLS.react, SKILLS.typescript,
      ],
    },
    {
      title: 'EHESS, Paris',
      role: 'Stage - Développeur web full-stack',
      startDate: '04/2024',
      endDate: '08/2024',
      tasks: [
        "Conteneurisation de l'application avec Docker",
        'Script Bash pour automatiser son lancement',
        'Développement backend (PHP / Laravel)',
      ],
      skills: [SKILLS.docker, SKILLS.bash, SKILLS.php, SKILLS.laravel],
    },
  ]).asReadonly();

  readonly formations = signal<Formation[]>([
    {
      title: 'Master of Science (MSc) Cloud - en alternance',
      school: 'EPITECH',
      location: 'Le Kremlin-Bicêtre (94)',
      startDate: 'février 2027',
      endDate: '05/2028',
      image: '/formations/epitech.jpg',
      upcoming: true,
      skills: [],
    },
    {
      title: 'Licence Métiers du Multimédia et de l’Internet',
      school: 'Université Gustave Eiffel',
      location: 'Meaux (77)',
      startDate: '09/2022',
      endDate: '05/2025',
      image: '/formations/gustave-eiffel.jpg',
      skills: [
        SKILLS.git, SKILLS.github, SKILLS.java, SKILLS.javascript, SKILLS.typescript,
        SKILLS.php, SKILLS.sql, SKILLS.angular, SKILLS.react, SKILLS.reactNative,
        SKILLS.laravel, SKILLS.linux, SKILLS.bash, SKILLS.docker,
      ],
    },
  ]).asReadonly();
}
