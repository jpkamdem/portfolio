import { Service, signal } from '@angular/core';
import { skill, SkillGroup } from '../types';

export const SKILLS = {
  linux: skill('Linux', 'linux'),
  bash: skill('Bash', 'bash'),
  docker: skill('Docker', 'docker'),
  dockerCompose: skill('Docker Compose', 'docker'),
  kubernetes: skill('Kubernetes', 'kubernetes'),
  git: skill('Git', 'git'),
  github: skill('GitHub', 'github'),
  githubPages: skill('Github Pages', 'github'),
  githubActions: skill('GitHub Actions', 'githubactions'),
  prometheus: skill('Prometheus', 'prometheus'),
  grafana: skill('Grafana', 'grafana'),
  java: skill('Java', 'java'),
  spring: skill('Spring Boot', 'spring'),
  typescript: skill('TypeScript', 'typescript'),
  javascript: skill('JavaScript', 'javascript'),
  angular: skill('Angular', 'angular'),
  react: skill('React', 'react'),
  reactNative: skill('React Native', 'react'),
  node: skill('Node.js', 'nodejs'),
  python: skill('Python', 'python'),
  fastapi: skill('FastAPI', 'fastapi'),
  php: skill('PHP', 'php'),
  laravel: skill('Laravel', 'laravel'),
  postgres: skill('PostgreSQL', 'postgresql'),
  sql: skill('SQL', 'postgresql'),
  tailwind: skill('Tailwindcss', 'tailwindcss')
};

@Service()
export class SkillService {
  readonly skillGroups = signal<SkillGroup[]>([
    {
      title: 'Systèmes & conteneurs',
      skills: [SKILLS.linux, SKILLS.bash, SKILLS.docker, SKILLS.dockerCompose, SKILLS.kubernetes],
    },
    { title: 'CI/CD & automatisation', skills: [SKILLS.git, SKILLS.githubActions] },
    { title: 'Supervision', skills: [SKILLS.prometheus, SKILLS.grafana] },
    {
      title: 'Développement',
      skills: [
        SKILLS.java, SKILLS.spring, SKILLS.typescript, SKILLS.javascript, SKILLS.angular,
        SKILLS.react, SKILLS.reactNative, SKILLS.node, SKILLS.python, SKILLS.fastapi, SKILLS.php, SKILLS.laravel,
      ],
    },
    { title: 'Bases de données', skills: [SKILLS.sql, SKILLS.postgres] },
  ]).asReadonly();
}
