export interface Project {
  title: string;
  description: string;
  link: string;
  year: string;
  technologies: string[];
  imageUrl: string;
}

export interface Experience {
  title: string;
  description: string;
  technologies: string[];
  imageUrl: string;
  start: string;
  end: string;
  roleAndCompany: string;
}

export const projects: Project[] = [
  {
    title: "hello",
    description: "hello",
    link: "hello",
    year: "hello",
    technologies: [],
    imageUrl: "/hello",
  },
];

export const experiences: Experience[] = [];
