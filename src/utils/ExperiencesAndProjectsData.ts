export interface Project {
  title: string;
  description: string;
  link: string;
  year: string;
  technologies: string[];
  learningPoints: string;
  imageUrl: string;
  type: string;
}

export interface Experience {
  title: string;
  description: string;
  technologies: string[];
  learningPoints: string;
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
    type: "Web App",
    learningPoints: "",
  },
];

export const experiences: Experience[] = [
  {
    title: "Software Developer",
    description: `During my 8 months at  Global Relay, I had the pleasure of working as an engineer in two teams, one responsible for the frontend and REST layer for the main SaaS web application serving over 10k customers, and another responsible for a critical S2S internal tool used daily by 100+ employees.`,

    technologies: ["Java"],
    imageUrl: "/images/gr.jpg",
    start: "September 2025",
    end: "present",
    roleAndCompany: "Co-op @ Global Relay",
    learningPoints: "",
  },
  {
    title: "Developer",
    description: `Working closely with the logistics team and co-presidents to create an all-in-one member and exec portal to make everyone's lives easier. Also worked on the website!`,
    technologies: [],
    imageUrl: "/images/uxhub.png",
    start: "September 2025",
    end: "present",
    roleAndCompany: "Exec @ UBC UX Hub",
    learningPoints: "",
  },
];
