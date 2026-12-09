import { Skill } from './skill';

export interface Experience {
  title: string;
  role: string;
  startDate: string;
  endDate: string;
  tasks?: string[];
  skills: Skill[];
}