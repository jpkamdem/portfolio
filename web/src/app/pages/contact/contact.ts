import { Component, inject } from '@angular/core';
import { ContactForm } from '../../components/contact-form/contact-form';
import { PageTitle } from '../../components/page-title/page-title';
import { PortfolioDataService } from '../../services/portfolio-data-service';

@Component({
  imports: [PageTitle, ContactForm],
  selector: 'app-contact',
  styleUrl: './contact.css',
  templateUrl: './contact.html',
})
export class Contact {
  protected readonly contacts = inject(PortfolioDataService).contacts;
}
