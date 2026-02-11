
export interface Project {
  id: number;
  title: string;
  description: string;
  tech: string[];
  image: string;
  demoUrl: string;
  repoUrl: string;
}

export interface Skill {
  name: string;
  percentage: number;
  icon: string;
}
