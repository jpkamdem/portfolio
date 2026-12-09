export type HobbyRatio = 'portrait' | 'square';

export interface Hobby {
  title: string;
  image: string;
}

export interface HobbyGroup {
  title: string;
  ratio?: HobbyRatio;
  hobbies: Hobby[];
}