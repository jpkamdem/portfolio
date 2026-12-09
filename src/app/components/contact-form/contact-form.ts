import { Component, computed, DOCUMENT, inject, signal, WritableSignal } from '@angular/core';
import { PortfolioDataService } from '../../services/portfolio-data-service';

@Component({
  imports: [],
  selector: 'app-contact-form',
  styleUrl: './contact-form.css',
  templateUrl: './contact-form.html',
})
export class ContactForm {
  private readonly document = inject(DOCUMENT);
  private readonly sendEmail = inject(PortfolioDataService).getEmail();

  protected readonly name = signal('');
  protected readonly email = signal('');
  protected readonly message = signal('');

  protected readonly isValid = computed(
    () => this.name().trim() !== '' && this.email().includes('@') && this.message().trim() !== '',
  );

  protected update(target: WritableSignal<string>, event: Event): void {
    target.set((event.target as HTMLInputElement | HTMLTextAreaElement).value);
  }

  protected send(event: Event): void {
    event.preventDefault();
    if (!this.isValid()) return;

    const subject = encodeURIComponent(`Contact portfolio - ${this.name()}`);
    const body = encodeURIComponent(`${this.message()}\n\n${this.name()} (${this.email()})`);
    this.document.location.href = `mailto:${this.sendEmail}?subject=${subject}&body=${body}`;
  }
}
