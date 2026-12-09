export interface Skill {
  title: string;
  image: string;
}

export interface SkillGroup {
  title: string;
  skills: Skill[];
}