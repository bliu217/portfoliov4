export interface Info {
  title: string;
  subtitle?: string;
  technologies: TechnologyList;
  description: string;
  learningPoints: string;
  imageUrl: string;
}

export interface Project extends Info {
  link: string;
  year: string;
  type: string;
}

export interface TechnologyList {
  languages: string[];
  ide: string[];
  tools?: string[];
  libraries?: string[];
  frameworks?: string[];
  os?: string[];
  testing?: string[];
  other?: string[];
}

export interface Experience extends Info {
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
    technologies: { languages: ["java"], tools: [], ide: [] },
    imageUrl: "/hello",
    type: "Web App",
    learningPoints: "",
  },
];

export const experiences: Experience[] = [
  {
    title: "Software Developer",
    description: `During my 8 months at  Global Relay, I had the pleasure of working as an engineer in two teams, one responsible for the frontend and REST layer for the main SaaS web application serving over 10k customers, and another responsible for a critical S2S internal tool used daily by 100+ employees.`,

    technologies: {
      languages: [
        "Java",
        "TypeScript/TSX",
        "UNIX Shell",
        "HTML",
        "CSS",
        "SQL Server",
      ],
      testing: ["Gatling", "JUnit", "Jest"],
      tools: ["Grafana", "JFR", "Bitbucket"],
      ide: ["VSCode", "Intellij IDEA Ultimate"],
      os: ["Linux"],
      other: ["Jira", "Confluence", "Miro", "Figma", "draw.io"],
    },
    imageUrl: "/images/gr.jpg",
    start: "September 2025",
    end: "April 2026",
    roleAndCompany: "Co-op @ Global Relay",
    learningPoints: `Here's a diary of a fraction of the important practices I learned at GR (it'll make more sense if you read my resume first) in no particular order:
    
    How to write secure REST endpoints in Java with annotations, authentication and proper logging (that avoids log injection attacks)
    
    How to utilize Mockito and similar libraries to make unit tests run faster and treat dependencies like a black box

    Just because I can use Redux doesn't mean I have to use it for everything
    
    The infrastructure and implementation cost of using SSE vs webhooks for real-time communication
    
    Understand React hooks better and how to optimize using useMemo and useCallback so that my code doesn't cause 1 billion re-renders. I got the 'do not pass arrow functions as JSX props' error message a million times.
    
    How to make a framework for other developers. Importance on DTO design and codebase structure so that the framework is extendable. Documentation is important for usage and onboarding.
    
    Better to return Optional<?> if null values are expected to force null checking and avoiding NullPointerException. 

    Making custom unix scripts to sync multiple tools to to performance/load testing one Java pid
    `,
  },
  {
    title: "Developer",
    description: `Working closely with the logistics team and co-presidents to create an all-in-one member and exec portal to make everyone's lives easier. Also worked on the website!`,
    technologies: {
      languages: ["TypeScript/TSX", "JavaScript", "Postgres SQL"],
      tools: ["Supabase", "Figma"],
      ide: ["Cursor"],
      other: ["Notion", "Slack"],
    },
    imageUrl: "/images/uxhub.png",
    start: "September 2025",
    end: "present",
    roleAndCompany: "Exec @ UBC UX Hub",
    learningPoints: `Being my first club dev position, I've learned quite a bit at uxhub:
    
    How to lead a technical project, understanding the feasibility of functionalities based on expected team velocity and deadlines

    Discussing with other portfolios to understand the need of the project and limiting project scope to get an MVP out
    
    Working w/ Square API and Supabase
    
    Reviewing resumes
    `,
  },
];
