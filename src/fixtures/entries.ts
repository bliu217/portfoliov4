import type { Entry } from "@/utils/entry";
import { tech } from "@/utils/technologies";

/** Entries for the fixtures of the components that show them. Made up, so real content can change freely. */

/** Has every part, with more text than a screen holds. */
export const fullEntry: Entry = {
  id: "acme",
  title: "Software Developer",
  subtitle: "Co-op @ Acme",
  imageUrl: "/images/gr.jpg",
  period: { start: "2024-05", end: "2024-12" },
  description:
    "Built internal tools for the design team, and kept the public site fast while it grew to twice its size.",
  contributions: [
    {
      id: "acme-search",
      title: "Search",
      summary: "Made the whole catalogue searchable, with results that update as you type.",
    },
    {
      id: "acme-checkout",
      title: "Checkout recovery",
      summary:
        "Stopped customers from being charged twice when a payment timed out. An interrupted checkout now picks up where it left off.",
    },
    {
      id: "acme-images",
      title: "Faster image loading",
      summary: "Cut the size of product images, so pages load sooner on slow connections.",
    },
  ],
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
    operations: { builtWith: [tech.bitbucket, tech.jenkins, tech.linux, tech.grafana] },
  },
  dayToDayTools: [tech.vscode, tech.jira, tech.figma],
  learningDiary: {
    intro: "What stuck with me, in no particular order:",
    lessons: Array.from({ length: 12 }, (_, i) => ({
      title: `Lesson ${i + 1}`,
      body: `What the team needed, what I tried, and what we shipped (${i + 1} of 12).`,
    })),
  },
};

/** Ongoing, and has only what an Entry must have. */
export const minimalEntry: Entry = {
  id: "teaching",
  title: "Teaching Assistant",
  imageUrl: "/images/uxhub.png",
  period: { start: "2025-01", end: null },
  description: "Ran weekly labs.",
};

/** Built in one month, at a hackathon whose name doesn't say so, with more links than fit a phone's row. */
export const hackathonEntry: Entry = {
  id: "bus-buddy",
  title: "Bus Buddy",
  subtitle: "Acme Hacks 2025",
  hackathon: true,
  imageUrl: "/images/uxhub.png",
  period: { start: "2025-03", end: "2025-03" },
  description: "Tells you when to leave for the bus.",
  links: [
    { label: "Devpost", url: "https://example.com/bus-buddy/devpost" },
    { label: "GitHub", url: "https://example.com/bus-buddy/github" },
    { label: "Live site", url: "https://example.com/bus-buddy" },
    { label: "Demo video", url: "https://example.com/bus-buddy/video" },
  ],
};

/** Built at a hackathon whose name says so, and wraps on a phone. */
export const namedHackathonEntry: Entry = {
  ...hackathonEntry,
  subtitle: "Acme Student Developer Club Hackathon",
};

/** A Project: dated by year, with one link, and some Layers missing. */
export const projectEntry: Entry = {
  id: "portfolio",
  title: "Portfolio",
  subtitle: "Web App",
  imageUrl: "/images/uxhub.png",
  period: { start: "2024", end: "2024" },
  description: "The site you are looking at.",
  links: [{ label: "GitHub", url: "https://example.com/portfolio" }],
  contributions: [
    { id: "portfolio-modal", title: "Entry modal", summary: "Shows everything about a role or project." },
  ],
  architecture: { frontend: { builtWith: [tech.nextjs, tech.typescript] }, backend: { builtWith: [] } },
  learningDiary: { lessons: [{ title: "Small changes", body: "Ship small changes." }] },
};
