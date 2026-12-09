import { Service, signal } from '@angular/core';
import { Project } from '../types';
import { SKILLS } from './skill-service';

@Service()
export class ProjectService {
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
}
