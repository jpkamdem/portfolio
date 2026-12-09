import { Service, signal } from '@angular/core';
import { Project } from '../types';
import { SKILLS } from './skill-service';

@Service()
export class ProjectService {
  private readonly projects = signal<Project[]>([
    {
      title: 'Eurosupply',
      startDate: '09/2026',
      description:
        "Gestionnaire d'inventaire pour vaisseau spatial (projet de formation)",
      tasks: [
        "Mise en place d'un système de supervision et de monitoring des services avec Prometheus et Grafana",
        "Conception d'une pipeline CI/CD avec GitHub Actions pour automatiser l'exécution des tests unitaires",
        "Mise en place d'un environnement de déploiement de test local avec Docker Compose",
        "Automatisation du lancement de l'application par script Bash",
        "Développement de l'application : interface Angular / TypeScript et backend Java/ Spring Boot",
      ],
      image: 'projects/eurosupply.png',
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
        "Application de gestion d'équipe de football amateur (projet universitaire)",
      tasks: [
        "Conteneurisation des services frontend et backend avec Docker",
        "Mise en place du déploiement de test local avec Docker Compose",
        "Conception et structuration de la base relationnelle PostgreSQL",
        "Développement du backend (Node.js / TypeScript) et d'une partie des interfaces web (React) et mobile (React Native)",
        "Coordination technique de l'équipe",
      ],
      image: 'projects/pulsora.png',
      skills: [
        SKILLS.node, SKILLS.typescript, SKILLS.react, SKILLS.reactNative, SKILLS.postgres,
        SKILLS.docker, SKILLS.dockerCompose,
      ],
    },
    {
      title: 'Portfolio',
      startDate: '12/2026',
      description: "",
      tasks: [],
      image: "projects/portfolio.png",
      skills: [SKILLS.typescript, SKILLS.angular, SKILLS.github, SKILLS.githubActions, SKILLS.tailwind, SKILLS.githubPages]
    }
  ]).asReadonly();

  getProjects() {
    return this.projects;
  }
}
