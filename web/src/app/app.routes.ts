import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    title: 'Accueil',
    loadComponent: () => import('./pages/home/home').then((m) => m.Home)
  },
  {
    path: 'a-propos',
    title: 'À propos',
    loadComponent: () => import('./pages/about/about').then((m) => m.About)
  },
  {
    path: 'competences',
    title: 'Compétences',
    loadComponent: () => import('./pages/skills/skills').then((m) => m.Skills)
  },
  { path: 'experiences', title: 'Expériences', loadComponent: () => import('./pages/experiences/experiences').then((m) => m.Experiences) },
  {
    path: 'projets',
    title: 'Projets',
    loadComponent: () => import('./pages/projects/projects').then((m) => m.Projects)
  },
  {
    path: 'contact',
    title: 'Contact',
    loadComponent: () => import('./pages/contact/contact').then((m) => m.Contact)
  },
  {
    path: 'formation',
    title: 'Formation',
    loadComponent: () => import('./pages/formation/formation').then((m) => m.Formation)
  },
  {
    path: '**',
    title: 'Page introuvable',
    loadComponent: () => import('./pages/not-found/not-found').then((m) => m.NotFound)
  },
];
