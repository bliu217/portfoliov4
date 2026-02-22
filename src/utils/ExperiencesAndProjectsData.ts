export interface Project {
  title: string;
  description: string;
  link: string;
  year: string;
  technologies: string[];
  imageUrl: string;
  type: string;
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
    type: "Web App",
  },
];

export const experiences: Experience[] = [
  {
    title: "Software Developer",
    description: `At Global Relay, I’ve had the chance to work on the GR
Archiving application, modernizing the codebase as well as implementing POCs to improve UX, decrease server load, and prevent developer blockages during internal server outages.`,

    technologies: [],
    imageUrl: "/images/gr.jpg",
    start: "September 2025",
    end: "present",
    roleAndCompany: "Co-op @ Global Relay",
  },
  {
    title: "Developer",
    description: `Working closely with the logistics team and co-presidents to create an all-in-one member and exec portal to make everyone's lives easier. Also worked on the website!`,
    technologies: [],
    imageUrl: "/images/uxhub.png",
    start: "September 2025",
    end: "present",
    roleAndCompany: "Exec @ UBC UX Hub",
  },
];