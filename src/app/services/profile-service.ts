import { Service, signal } from '@angular/core';

@Service()
export class ProfileService {
  private readonly profile = signal({
    fullName: 'Jean-Philippe KAMDEM',
    headline: 'Développeur Full-Stack | Orientation DevOps & Cloud',
    about:
      "Développeur full-stack (Licence Bac+3), j'ai conçu et développé des applications web et mobile sur plusieurs projets et stages (Angular, React, Spring Boot, Node.js, FastAPI, Laravel). Au fil de ces projets, j'ai pris goût à tout ce qui entoure le code : conteneurisation (Docker), pipelines CI/CD (GitHub Actions), supervision (Prometheus, Grafana) et automatisation (Bash). Utilisateur quotidien de Linux depuis 3 ans, je rejoins en 02/2027 le Master of Science Cloud d'EPITECH pour approfondir l'infrastructure, les réseaux et Kubernetes. Je recherche une alternance où mettre mes compétences de développeur au service de projets, tout en montant en compétence sur le DevOps et le cloud.",
  }).asReadonly();

  getProfile() {
    return this.profile;
  }
}
