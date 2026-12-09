import { Service, signal } from '@angular/core';

@Service()
export class ProfileService {
  readonly profile = signal({
    fullName: 'Jean-Philippe KAMDEM',
    headline: 'Développeur logiciel (front, back, mobile) | DevOps, GitOps',
    about:
      "Développeur full-stack de formation (Licence Bac+3), je m'oriente vers l'infrastructure et le cloud et rejoins le Master of Science Cloud d'EPITECH en 02/2027. Mon parcours de développeur m'a conduit à prendre en charge le déploiement de mes propres applications : conteneurisation (Docker), pipelines CI/CD (GitHub Actions), supervision (Prometheus, Grafana) et automatisation (Bash). Utilisateur quotidien de Linux depuis 3 ans, je souhaite consolider mes bases en systèmes, réseaux et Kubernetes, au service de l'exploitation et de l'évolution d'infrastructures fiables et sécurisées.",
  }).asReadonly();
}
