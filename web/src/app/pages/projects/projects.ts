import { Component, inject } from '@angular/core';
import { PageTitle } from '../../components/page-title/page-title';
import { ProjectContainer } from '../../components/project-container/project-container';
import { PortfolioDataService } from '../../services/portfolio-data-service';

@Component({
  imports: [PageTitle, ProjectContainer],
  selector: 'app-projects',
  styleUrl: './projects.css',
  templateUrl: './projects.html',
})
export class Projects {
  protected readonly projects = inject(PortfolioDataService).projects;
}
