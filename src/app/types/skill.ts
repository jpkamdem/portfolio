export interface Skill {
  title: string;
  image: string;
}

export interface SkillGroup {
  title: string;
  skills: Skill[];
}

const icon = (name: string, variant = 'original'): string =>
  `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${name}/${name}-${variant}.svg`;

export const skill = (title: string, iconName: string, variant = 'original'): Skill => ({
  title,
  image: icon(iconName, variant),
});