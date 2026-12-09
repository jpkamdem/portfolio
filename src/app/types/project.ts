import { Skill } from './skill';

export interface Project {
  title: string;
  startDate: string;
  endDate?: string;
  description: string;
  tasks: string[]
  image: string;
  skills: Skill[];
}