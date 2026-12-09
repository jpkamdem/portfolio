import { Component, inject } from '@angular/core';
import { PageTitle } from '../../components/page-title/page-title';
import { ProjectContainer } from '../../components/project-container/project-container';
import { ProjectService } from '../../services/project-service';

@Component({
  imports: [PageTitle, ProjectContainer],
  selector: 'app-projects',
  styleUrl: './projects.css',
  templateUrl: './projects.html',
})
export class Projects {
  private readonly projectsService = inject(ProjectService);
  protected readonly projects = this.projectsService.getProjects();
}
