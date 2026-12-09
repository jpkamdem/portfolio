import { Component, inject } from '@angular/core';
import { PortfolioDataService } from '../../services/portfolio-data-service';

@Component({
  imports: [],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  protected readonly profile = inject(PortfolioDataService).profile;
}
