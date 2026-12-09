import { Skill } from './skill';

export interface Project {
  title: string;
  startDate: string;
  endDate?: string;
  description: string;
  image: string;
  skills: Skill[];
}