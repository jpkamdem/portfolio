import { inject, Service, signal } from '@angular/core';
import { Contact } from '../types';
import { PortfolioDataService } from './portfolio-data-service';

@Service()
export class ContactService {
  readonly portfolioDataService = inject(PortfolioDataService);

  private readonly contacts = signal<Contact[]>([
    {
      label: 'LinkedIn',
      value: 'Mon profil LinkedIn',
      href: 'https://www.linkedin.com/in/jean-philippe-kamdem-92b699210/',
      external: true,
    },
    {
      label: 'GitHub',
      value: 'Mon profil GitHub',
      href: 'https://github.com/jpkamdem/',
      external: true,
    },
    { label: 'Email', value: this.portfolioDataService.getEmail(), href: `mailto:${this.portfolioDataService.getEmail()}` },
    {
      label: 'CV',
      value: 'Télécharger mon CV (PDF)',
      href: 'contact/CV_KAMDEM_Jean-Philippe_Alternance_DevOps.pdf',
      download: true,
    },
  ]).asReadonly();

  getContacts() {
    return this.contacts;
  }
}
