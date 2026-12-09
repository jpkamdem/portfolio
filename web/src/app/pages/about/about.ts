import { Component, inject } from '@angular/core';
import { PageTitle } from '../../components/page-title/page-title';
import { PortfolioDataService } from '../../services/portfolio-data-service';

@Component({
  imports: [PageTitle],
  selector: 'app-about',
  styleUrl: './about.css',
  templateUrl: './about.html',
})
export class About {
  protected readonly profile = inject(PortfolioDataService).profile;
}
