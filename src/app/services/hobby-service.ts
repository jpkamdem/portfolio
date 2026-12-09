import { Service, signal } from '@angular/core';
import { HobbyGroup } from '../types';

@Service()
export class HobbyService {
  private readonly groups = signal<HobbyGroup[]>([
    {
      title: 'Musique',
      ratio: 'square',
      hobbies: [
        { title: 'Guitare acoustique (pratiquée pendant 7 ans)', image: 'hobbies/musique/guitar.jpg' },
        // { title: 'title', image: 'hobbies/musique/image.png' },
      ],
    },
    {
      title: 'Animes, mangas & manhuas',
      hobbies: [
        { title: 'Tower of God', image: 'hobbies/animes-mangas-manhuas/tower-of-god.jpg' },
        { title: 'Haikyuu!!', image: 'hobbies/animes-mangas-manhuas/haikyuu.png' },
        { title: 'The Frangant flower blooms with dignity', image: 'hobbies/animes-mangas-manhuas/the-fragrant-flower-blooms-with-dignity.jpg' },
        { title: 'Magi: The Labyrinth of Magic', image: 'hobbies/animes-mangas-manhuas/magi-the-labyrinth-of-magic.jpg' },
        { title: 'Fate/Stay Night: Unlimited Blade Works', image: 'hobbies/animes-mangas-manhuas/fsn-unlimited-blade-works.jpg' },
        { title: 'Mob Psycho 100', image: 'hobbies/animes-mangas-manhuas/mob-psycho-100.jpg' },
        { title: 'Violet Evergarden', image: 'hobbies/animes-mangas-manhuas/violet-evergarden.png' },
        // { title: 'title', image: 'hobbies/animes-mangas-manhuas/image.png' },
      ],
    },
    {
      title: 'Jeux vidéos',
      hobbies: [
        { title: 'Octopath Traveler II', image: 'hobbies/jeux-videos/octopath-traveler-ii.webp' },
        { title: 'Fantasy Life i: The girl who steals time', image: 'hobbies/jeux-videos/fl-the-girl-who-steals-time.webp' },
        { title: 'Mario Strikers Charged Football', image: 'hobbies/jeux-videos/mario-strikers.webp' },
        { title: 'Street Fighter 6', image: 'hobbies/jeux-videos/sf6.jpg' },
        // { title: 'title', image: 'hobbies/jeux-videos/image.png' },
      ],
    },
    {
      title: 'Films & séries',
      hobbies: [
        { title: 'Arcane', image: 'hobbies/films-series/arcane.jpg' },
        // { title: 'title', image: 'hobbies/films-series/image.png' },
      ]
    },
  ]).asReadonly();

  getGroups() {
    return this.groups;
  }
}
