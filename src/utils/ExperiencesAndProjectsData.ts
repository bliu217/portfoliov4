import type { StoredEntry } from "@/utils/entry";
import { tech } from "@/utils/technologies";

/** In any order: the Timeline sorts them. */
export const projects: StoredEntry[] = [
  {
    id: "portfolio",
    title: "Portfolio",
    subtitle: "This Website",
    imageUrl: "/images/portfolio.png",
    period: { start: "2025-12", end: null },
    lastCommit: "2026-12-24",
    description:
      "The website you're looking at: my experiences and projects, along with some music and art. I built it from scratch, and I keep adding to it as I make new things.",
    links: [{ label: "GitHub", url: "https://github.com/bliu217/portfoliov4" }],
    watchedRepo: "bliu217/portfoliov4-gone",
    architecture: {
      frontend: {
        builtWith: [tech.nextjs, tech.react, tech.typescript, tech.tailwind],
        testedWith: [tech.playwright, tech.axe],
      },
      operations: { builtWith: [tech.vercel] },
    },
  },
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
  {
    id: "golimiter",
    title: "golimiter",
    subtitle: "Distributed Rate Limiter",
    imageUrl: "/images/github.svg",
    period: { start: "2026-03", end: null },
    lastCommit: "2026-09-11",
    description:
      "A rate limiting service in Go that decides whether a request should go through or wait. Several copies can run at once and still enforce the same limit. I built it to learn about distributed systems, along with a simulator that tests its accuracy and speed under load.",
    links: [{ label: "GitHub", url: "https://github.com/bliu217/golimiter" }],
    watchedRepo: "bliu217/golimiter",
    architecture: {
      backend: { builtWith: [tech.go, tech.grpc] },
      data: { builtWith: [tech.redis, tech.lua], testedWith: [tech.testcontainers] },
      operations: { builtWith: [tech.docker, tech.kubernetes] },
    },
  },
  {
    id: "wet-reminder",
    title: "Wet Reminder",
    subtitle: "nwHacks 2026",
    hackathon: true,
    imageUrl: "/images/github.svg",
    period: { start: "2026-01", end: "2026-01" },
    description:
      "A desktop focus timer that watches for doomscrolling through your webcam and sets off an Arduino when it catches you. Our team built it at nwHacks 2026. I worked mainly on the Electron and React app, and on connecting it to the machine learning model in real time.",
    links: [
      { label: "Devpost", url: "https://devpost.com/software/wet-reminder" },
      { label: "GitHub", url: "https://github.com/bmpark16/nwHacks2026" },
    ],
    architecture: {
      frontend: { builtWith: [tech.electron, tech.react, tech.javascript, tech.css] },
      backend: {
        builtWith: [tech.python, tech.flask, tech.tensorflow, tech.googleColab, tech.arduino],
      },
    },
  },
  {
    id: "frequency",
    title: "Frequency",
    imageUrl: "/images/github.svg",
    period: { start: "2025-05", end: "2025-05" },
    description:
      "A backend for a music social platform, where people can follow each other, save songs, and share, like and comment on posts. I built the REST API with JWT authentication, keeping users and who they follow in MySQL and posts, comments and songs in MongoDB.",
    links: [{ label: "GitHub", url: "https://github.com/bliu217/frequencyAPI" }],
    architecture: {
      backend: { builtWith: [tech.java, tech.springBoot, tech.rest] },
      data: {
        builtWith: [tech.mysql, tech.mongodb, tech.redis, tech.elasticsearch, tech.aws],
      },
      operations: { builtWith: [tech.docker] },
    },
  },
  {
    id: "next-step",
    title: "Next Step",
    subtitle: "GDSC GenAI Hackathon",
    hackathon: true,
    imageUrl: "/images/github.svg",
    period: { start: "2025-03", end: "2025-03" },
    description:
      "A web app for keeping track of job applications and practicing for interviews with AI-generated questions. I led our hackathon team and worked on the backend, login and application dashboard, including adding deadlines to Google Calendar.",
    links: [
      { label: "Live site", url: "https://nextstep-eta.vercel.app" },
      { label: "GitHub", url: "https://github.com/renata-liu/nextstep" },
    ],
    architecture: {
      frontend: { builtWith: [tech.react, tech.javascript, tech.css] },
      backend: { builtWith: [tech.express] },
      data: { builtWith: [tech.mongodb, tech.firebaseStorage] },
      operations: { builtWith: [tech.render, tech.vercel] },
    },
    dayToDayTools: [tech.cursor],
  },
  {
    id: "course-insights",
    title: "Course Insights",
    imageUrl: "/images/github.svg",
    period: { start: "2025-01", end: "2025-01" },
    description:
      "A web app for exploring and comparing statistics from over 60k UBC course sections as charts, built for UBC's CPSC 310. It was developed test-first, with an end-to-end test suite.",
    links: [
      { label: "Demo video", url: "https://www.youtube.com/watch?v=FqwwuMZ1vn0" },
      { label: "GitHub", url: "https://github.com/bliu217/CourseInsights" },
    ],
    architecture: {
      frontend: { builtWith: [tech.nextjs, tech.react] },
      backend: {
        builtWith: [tech.typescript, tech.nodejs, tech.express],
        testedWith: [tech.mocha, tech.chai],
      },
    },
  },
  {
    id: "palette",
    title: "Palette",
    imageUrl: "/images/github.svg",
    period: { start: "2024-05", end: "2024-05" },
    description:
      "A Chrome extension that helps graphic designers collect colours while they're still coming up with ideas. I built an eyedropper for sampling colours from websites and images, and a collection for saving, editing and downloading palettes.",
    links: [{ label: "GitHub", url: "https://github.com/bliu217/palette" }],
    architecture: {
      frontend: { builtWith: [tech.html, tech.css, tech.javascript] },
    },
  },
  {
    id: "retail-tycoon",
    title: "Retail Tycoon",
    imageUrl: "/images/github.svg",
    period: { start: "2024-03", end: "2024-03" },
    description:
      "A 2D game about running a general store, made for UBC's CPSC 210. You stock the shelves, check out customers and try to make the high score list before three mistakes with one customer, or an empty balance, ends the game. I designed it in Figma and built it in Java Swing, with progress and high scores saved to a JSON file.",
    links: [{ label: "GitHub", url: "https://github.com/bliu217/Retail-Tycoon" }],
    architecture: {
      frontend: { builtWith: [tech.javaSwing] },
      backend: {
        builtWith: [tech.java],
        testedWith: [tech.junit],
      },
    },
    dayToDayTools: [tech.figma],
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
