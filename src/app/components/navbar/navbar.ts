import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-navbar',
  styleUrl: './navbar.css',
  templateUrl: './navbar.html',
})
export class Navbar {
  protected readonly menuOpen = signal(false);

  protected readonly links = [
    { path: '/', label: 'Accueil' },
    { path: '/a-propos', label: 'À propos' },
    { path: '/formation', label: 'Formation' },
    { path: '/competences', label: 'Compétences' },
    { path: '/experiences', label: 'Expériences' },
    { path: '/projets', label: 'Projets' },
    { path: '/hobbies', label: 'Hobbies' },
    { path: '/contact', label: 'Contact' },
  ];

  protected toggleMenu(): void {
    this.menuOpen.update((open) => !open);
  }
}
