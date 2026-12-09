import { Skill } from './skill';

export interface Formation {
  title: string;
  school: string;
  location: string;
  startDate: string;
  endDate: string;
  image: string;
  upcoming?: boolean;
  skills: Skill[];
}