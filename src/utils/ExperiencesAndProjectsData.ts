import type { StoredEntry } from "@/utils/entry";
import { tech } from "@/utils/technologies";

/** In any order: the Timeline sorts them. */
export const projects: StoredEntry[] = [
  {
    id: "sentinel",
    title: "Sentinel",
    subtitle: "Windows Diagnostics Agent",
    imageUrl: "/images/github.svg",
    period: { start: "2026-09", end: null },
    lastCommit: "2026-12-11",
    description:
      "A lightweight diagnostics agent that continuously records what my Windows computer is doing. When it lags, WSL crashes or Cursor freezes, I can look back at what happened right before, from the command line or by asking an AI assistant.",
    links: [{ label: "GitHub", url: "https://github.com/bliu217/sentinel" }],
    watchedRepo: "bliu217/sentinel",
    architecture: {
      backend: {
        builtWith: [tech.cpp, tech.windowsApi, tech.mcp],
        testedWith: [tech.googleTest],
      },
      data: { builtWith: [tech.sqlite] },
      operations: { builtWith: [tech.cmake] },
    },
  },
];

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
        {
          title: "Java Specifics",
          body: "How to write secure REST endpoints in Java with annotations, authentication and proper logging that avoids log injection attacks. Using Mockito and similar libraries to make unit tests run faster and treat dependencies like a black box. And returning `Optional<?>` when null values are expected, to force null checking and avoid NullPointerExceptions.",
        },
        {
          title: "Frontend Practices",
          body: "Understanding React hooks better and how to optimize with useMemo and useCallback so my code doesn't cause 1 billion re-renders. I got the \"do not pass arrow functions as JSX props\" error message a million times. Also, just because I can use Redux doesn't mean I have to use it for everything.",
        },
        {
          title: "Framework Design",
          body: "My last project at GR was to make a lightweight Java framework such that backend developers on different teams could implement frontend pages on our internal tooling application without needing React or TypeScript experience. This framework covered most of all the existing visual components in our React project, as well as being able to extend and nest components all through Java conventions.\n\nThis was a fun exercise to see how well I could abstract React ideas into DTOs that could be sent through simple endpoints. My experience in Java Swing and working with Design Systems in React really helped me to make a simple yet granular framework for people to use. I also had to test security and enforce our existing role-based access with these new endpoints, which imposed challenges of its own.\n\nBefore I left, I managed to port over multiple routes and pages to my new framework and host it in production, as well as giving a presentation and demo to 100+ stakeholders. I left well written documentation and instructions on how to extend and improve upon the framework and its current limitations.",
        },
        {
          title: "Investigating SSEs vs Webhooks",
          body: "This was my first time dealing with networking concepts in a production environment, and I realised that implementing real-time features across multiple servers was not as simple as just writing a little bit of code and shipping it. This was my first experience with researching load balancers, pub-sub systems, and understanding the benefits and drawbacks of Polling, Webhooks, and Server-Sent Events. I also talked to senior QAs to understand how I should go about creating a custom testing harness, eg. what metrics are we testing? how long should the tests run for? how are we going to simulate traffic? A very useful project and a good hands on system design lesson.",
        },
        {
          title: "Making my Own Testing Harness",
          body: "To measure the simulated performance difference between our polling and SSE implementations at a local level, I built my own testing harness. I took real traffic data from Grafana and wrote a bash script that launched my Gatling Java application with those traffic parameters at the same time as our application.",
        },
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
        {
          title: "Thinking like a PM",
          body: "How to lead a technical project, understanding the feasibility of functionalities based on expected team velocity and deadlines",
        },
        {
          title: "Collaboration Across Teams",
          body: "Discussing with other portfolios to understand the need of the project and limiting project scope to get an MVP out",
        },
        {
          title: "Implementing Secure and Fault Tolerant Payments",
          body: "Working w/ Square API and Supabase",
        },
        {
          title: "Hiring Pieces for the Team",
          body: "Reviewing resumes",
        },
      ],
    },
  },
];
