import type { StoredContribution } from "@/utils/contributions";

/**
 * Every Contribution, joined to its Entry by `entryId`. The order here is the
 * order on the page: most significant first. Kept apart from the hand-written
 * Entries, and read only on the server: see `withContributions`.
 */
export const contributions: StoredContribution[] = [
  {
    id: "uxhub-event-builder",
    entryId: "ux-hub",
    title: "Event builder",
    summary:
      "Rebuilt the form the club's admins use to create events, with private drafts that publish right away or on a schedule once they're complete. Events can have several dates, application questions, mentors, sponsors and free or member pricing, and their prices and questions lock once people register or apply.",
    kind: "feature",
    sources: [
      { repo: "ubcuxhub/uxhub", pr: 49 },
      { repo: "ubcuxhub/uxhub", pr: 81 },
      { repo: "ubcuxhub/uxhub", pr: 164 },
      { repo: "ubcuxhub/uxhub", pr: 267 },
      { repo: "ubcuxhub/uxhub", pr: 269 },
    ],
  },
];
