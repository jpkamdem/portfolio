import { Component, inject } from '@angular/core';
import { FormationContainer } from '../../components/formation-container/formation-container';
import { PageTitle } from '../../components/page-title/page-title';
import { FormationService } from '../../services/formation-service';
import { PortfolioDataService } from '../../services/portfolio-data-service';

@Component({
  imports: [PageTitle, FormationContainer],
  selector: 'app-formation',
  styleUrl: './formation.css',
  templateUrl: './formation.html',
})
export class Formation {
  protected readonly formations = inject(FormationService).formations;
}
