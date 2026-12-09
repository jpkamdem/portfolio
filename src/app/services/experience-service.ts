import { Service, signal } from '@angular/core';
import { Experience } from '../types';
import { SKILLS } from './skill-service';

@Service()
export class ExperienceService {
  private readonly experiences = signal<Experience[]>([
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

  getExperiences() {
    return this.experiences;
  }
}
