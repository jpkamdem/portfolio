import { Service, signal } from '@angular/core';
import { Formation } from '../types';
import { SKILLS } from './skill-service';

@Service()
export class FormationService {
  private readonly formations = signal<Formation[]>([
    {
      title: 'Bac +5 Master of Science (MSc) Cloud - en alternance',
      school: 'EPITECH',
      location: 'Le Kremlin-Bicêtre (94)',
      startDate: 'février 2027',
      endDate: '05/2028',
      image: 'formations/epitech.jpg',
      upcoming: true,
      skills: [],
    },
    {
      title: 'Bac +3 Licence Métiers du Multimédia et de l’Internet',
      school: 'Université Gustave Eiffel',
      location: 'Meaux (77)',
      startDate: '09/2022',
      endDate: '05/2025',
      image: 'formations/gustave-eiffel.jpg',
      skills: [
        SKILLS.git, SKILLS.github, SKILLS.java, SKILLS.javascript, SKILLS.typescript,
        SKILLS.php, SKILLS.sql, SKILLS.angular, SKILLS.react, SKILLS.reactNative,
        SKILLS.laravel, SKILLS.linux, SKILLS.bash, SKILLS.docker,
      ],
    },
  ]).asReadonly();

  getFormations() {
    return this.formations;
  }
}
