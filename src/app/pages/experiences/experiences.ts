import { Component, inject } from '@angular/core';
import { ExperienceContainer } from '../../components/experience-container/experience-container';
import { PageTitle } from '../../components/page-title/page-title';
import { ExperienceService } from '../../services/experience-service';

@Component({
  imports: [PageTitle, ExperienceContainer],
  selector: 'app-experiences',
  styleUrl: './experiences.css',
  templateUrl: './experiences.html',
})
export class Experiences {
  private readonly experiencesService = inject(ExperienceService);
  protected readonly experiences = this.experiencesService.getExperiences();
}
