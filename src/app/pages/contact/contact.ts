import { Component, inject } from '@angular/core';
import { ContactForm } from '../../components/contact-form/contact-form';
import { PageTitle } from '../../components/page-title/page-title';
import { ContactService } from '../../services/contact-service';

@Component({
  imports: [PageTitle, ContactForm],
  selector: 'app-contact',
  styleUrl: './contact.css',
  templateUrl: './contact.html',
})
export class Contact {
  private readonly contactService = inject(ContactService);
  protected readonly contacts = this.contactService.getContacts();
}
