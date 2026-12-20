import type { StoredEntry } from "@/utils/entry";
import { tech } from "@/utils/technologies";

/** In any order: the Timeline sorts them. */
export const projects: StoredEntry[] = [];

/** In any order: the Timeline sorts them. */
export const experiences: StoredEntry[] = [
  {
    id: "global-relay",
    title: "Software Developer",
    subtitle: "Co-op @ Global Relay",
    imageUrl: "/images/gr.jpg",
    period: { start: "2025-09", end: "2026-04" },
    description:
      "During my 8 months at Global Relay, I had the pleasure of working as an engineer in two teams, one responsible for the frontend and REST layer for the main SaaS web application serving over 10k customers, and another responsible for a critical S2S internal tool used daily by 100+ employees.",
    architecture: {
      frontend: {
        builtWith: [tech.react, tech.typescript, tech.redux, tech.html, tech.css],
        testedWith: [tech.jest],
      },
      backend: {
        builtWith: [tech.java, tech.rest, tech.sse],
        testedWith: [tech.junit, tech.mockito, tech.gatling],
      },
      data: { builtWith: [tech.sqlServer] },
      operations: {
        builtWith: [
          tech.bitbucket,
          tech.jenkins,
          tech.linux,
          tech.unixShell,
          tech.grafana,
          tech.jfr,
        ],
      },
    },
    dayToDayTools: [
      tech.intellij,
      tech.vscode,
      tech.jira,
      tech.confluence,
      tech.miro,
      tech.figma,
      tech.drawio,
    ],
    learningDiary: {
      intro:
        "Here's a diary of a fraction of the important practices I learned at GR (it'll make more sense if you read my resume first) in no particular order:",
      lessons: [
        "How to write secure REST endpoints in Java with annotations, authentication and proper logging (that avoids log injection attacks)",
        "How to utilize Mockito and similar libraries to make unit tests run faster and treat dependencies like a black box",
        "Just because I can use Redux doesn't mean I have to use it for everything",
        "The infrastructure and implementation cost of using SSE vs webhooks for real-time communication",
        "Understand React hooks better and how to optimize using useMemo and useCallback so that my code doesn't cause 1 billion re-renders. I got the 'do not pass arrow functions as JSX props' error message a million times.",
        "How to make a framework for other developers. Importance on DTO design and codebase structure so that the framework is extendable. Documentation is important for usage and onboarding.",
        "Better to return Optional<?> if null values are expected to force null checking and avoiding NullPointerException.",
        "Making custom unix scripts to sync multiple tools to do performance/load testing one Java pid",
      ],
    },
  },
  {
    id: "ux-hub",
    title: "Developer",
    subtitle: "Club Executive @ UBC UX Hub",
    imageUrl: "/images/uxhub.png",
    period: { start: "2025-09", end: null },
    description:
      "Working closely with the logistics team and co-presidents to create an all-in-one member and exec portal to make everyone's lives easier. Also worked on the website!",
    architecture: {
      frontend: { builtWith: [tech.nextjs, tech.typescript, tech.javascript] },
      backend: {
        builtWith: [tech.supabase, tech.square],
        testedWith: [tech.docker, tech.supabaseLocal],
      },
      data: { builtWith: [tech.postgresql] },
    },
    dayToDayTools: [tech.cursor, tech.figma, tech.notion, tech.slack],
    learningDiary: {
      intro: "Being my first club dev position, I've learned quite a bit at uxhub:",
      lessons: [
        "How to lead a technical project, understanding the feasibility of functionalities based on expected team velocity and deadlines",
        "Discussing with other portfolios to understand the need of the project and limiting project scope to get an MVP out",
        "Working w/ Square API and Supabase",
        "Reviewing resumes",
      ],
    },
  },
];
