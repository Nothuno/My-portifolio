
export interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  link: string;
  tags: string[];
}

export interface Skill {
  name: string;
  level: number; // 0 to 100
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}
