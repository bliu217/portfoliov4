import type { StoredContribution } from "@/utils/contributions";

/**
 * Every Contribution, joined to its Entry by `entryId`. The order here is the
 * order on the page: most significant first. Kept apart from the hand-written
 * Entries, and read only on the server: see utils/entries.ts.
 */
export const contributions: StoredContribution[] = [
  {
    id: "uxhub-event-builder",
    entryId: "ux-hub",
    title: "Event builder",
    summary:
      "Rebuilt the admin form for creating and editing events, with branding, rich descriptions, multiple dates, registration settings and pricing, checks that catch missing details or end times set before start times, and a warning before leaving with unsaved changes. Organizers can safely change an event after people have registered or paid, see it in a staff-only preview, and its URL locks once it is published.",
    kind: "feature",
    sources: [
      { repo: "ubcuxhub/uxhub", pr: 49 },
      { repo: "ubcuxhub/uxhub", pr: 267 },
      { repo: "ubcuxhub/uxhub", pr: 269 },
    ],
  },
  {
    id: "uxhub-unified-event-agendas",
    entryId: "ux-hub",
    title: "Event agendas and check-in",
    summary:
      "Replaced separate agenda and session systems with one agenda used by the event builder, participant pages and staff tools. Staff share an agenda with notes and a volunteer schedule, and check attendees in to each agenda item by scanning or lookup, with undo and recovery when the connection drops.",
    kind: "feature",
    sources: [{ repo: "ubcuxhub/uxhub", pr: 286 }],
  },
  {
    id: "uxhub-checkout-and-sign-in-recovery",
    entryId: "ux-hub",
    title: "Checkout and sign-in recovery",
    summary:
      "Made checkout recoverable after a timeout or lost response without charging members twice, and stopped payment confirmation pages from waiting forever. Sign-in, sign-up, password reset and account deletion now end with a clear error instead of hanging when a request stalls.",
    kind: "fix",
    sources: [{ repo: "ubcuxhub/uxhub", pr: 122 }],
  },
  {
    id: "uxhub-admin-dashboard",
    entryId: "ux-hub",
    title: "Admin dashboard",
    summary:
      "Replaced the placeholder admin dashboard with membership statistics, a preview of the next event, quick links, search across users, events and actions, and a CSV export of users. Membership counts stay accurate after refunds or account deletions, because each membership grant is now kept in a lasting history.",
    kind: "feature",
    sources: [{ repo: "ubcuxhub/uxhub", pr: 163 }],
  },
  {
    id: "uxhub-user-directory-redesign",
    entryId: "ux-hub",
    title: "User directory redesign",
    summary:
      "Redesigned the admin user directory with search, filters and sorting, and a details dialog showing each member's profile and recent purchases. Managers can edit several profile fields, including photos, in one draft and save or discard them together.",
    kind: "feature",
    sources: [
      { repo: "ubcuxhub/uxhub", pr: 144 },
      { repo: "ubcuxhub/uxhub", pr: 153 },
      { repo: "ubcuxhub/uxhub", pr: 162 },
    ],
  },
  {
    id: "uxhub-event-publishing",
    entryId: "ux-hub",
    title: "Event statuses and scheduled publishing",
    summary:
      "Gave events draft, active and archived statuses, so only active events appear on the public site and accept registrations, and an event can be deleted only while nobody has paid for it. Admins can also schedule a draft to go live automatically at a set time, with retries if publishing fails.",
    kind: "feature",
    sources: [
      { repo: "ubcuxhub/uxhub", pr: 81 },
      { repo: "ubcuxhub/uxhub", pr: 82 },
      { repo: "ubcuxhub/uxhub", pr: 164 },
    ],
  },
  {
    id: "sentinel-system-monitoring",
    entryId: "sentinel",
    title: "Continuous system monitoring",
    summary:
      "Records the computer's CPU and memory every second, along with the apps using the most of each. It sees every running process without administrator rights, including protected ones like the virtual machine behind WSL.",
    kind: "feature",
    sources: [
      { repo: "bliu217/sentinel", commit: "9403a1dac4aa8d88ae01c0b503acc50e5e207a34" },
      { repo: "bliu217/sentinel", commit: "061493c13bf3e15319233bcfe87a80c9a324ed42" },
      { repo: "bliu217/sentinel", commit: "65a652a23eb8bf2915a91b010eca3b8ea15e6a47" },
      { repo: "bliu217/sentinel", pr: 22 },
    ],
  },
  {
    id: "sentinel-anomaly-detection",
    entryId: "sentinel",
    title: "Anomaly detection",
    summary:
      "Spots CPU or memory use that stays high for several readings in a row, not just one brief spike, and readings that arrive late, a sign the computer fell behind. Each anomaly is saved with the apps using the most resources at the time, if they could be read.",
    kind: "feature",
    sources: [
      { repo: "bliu217/sentinel", commit: "29250568ef360f10a07d3bd73bac26f7d9a84c8d" },
      { repo: "bliu217/sentinel", commit: "fd3bdfb8acefe152652d484f08f82fcc977d2f8b" },
      { repo: "bliu217/sentinel", commit: "4686c17f5fee10fe646b8845f2bc7d05761e6c2b" },
    ],
  },
  {
    id: "sentinel-ai-assistant-access",
    entryId: "sentinel",
    title: "Investigations with AI assistants",
    summary:
      "Lets AI assistants such as Claude Code look into a slowdown by asking Sentinel about its current status, past anomalies, missing data, and system and app usage over time. They can only read, never change the data or stop the monitoring.",
    kind: "feature",
    sources: [
      { repo: "bliu217/sentinel", pr: 35 },
      { repo: "bliu217/sentinel", pr: 38 },
      { repo: "bliu217/sentinel", pr: 39 },
    ],
  },
  {
    id: "sentinel-self-recovery",
    entryId: "sentinel",
    title: "Self-recovering monitoring",
    summary:
      "A single monitor does the recording, and other programs can check on its health while it runs. If saving fails, it retries a limited number of times without losing or duplicating the reading it was saving, and reports clearly if it has to give up.",
    kind: "feature",
    sources: [
      { repo: "bliu217/sentinel", commit: "7a32a9b9a3babe4b18d4844c9023ebc075ceddb0" },
      { repo: "bliu217/sentinel", commit: "8776519e2523281968bf83b4a339040671a068bc" },
      { repo: "bliu217/sentinel", pr: 11 },
    ],
  },
  {
    id: "sentinel-monitoring-gaps",
    entryId: "sentinel",
    title: "Explained gaps in the data",
    summary:
      "Records why readings are missing: the computer was asleep, monitoring was stopped or cut off, or saving had failed. Time asleep is no longer mistaken for lag.",
    kind: "feature",
    sources: [
      { repo: "bliu217/sentinel", pr: 28 },
      { repo: "bliu217/sentinel", pr: 29 },
    ],
  },
  {
    id: "sentinel-history-queries",
    entryId: "sentinel",
    title: "Searchable history",
    summary:
      "Answers questions about a chosen time range, such as which anomalies occurred, how CPU and memory changed, and which apps had the highest average use in the readings that include them. Lookups run separately from recording, so a slow one doesn't hold up the next reading.",
    kind: "feature",
    sources: [
      { repo: "bliu217/sentinel", pr: 24 },
      { repo: "bliu217/sentinel", pr: 25 },
      { repo: "bliu217/sentinel", pr: 26 },
      { repo: "bliu217/sentinel", pr: 27 },
      { repo: "bliu217/sentinel", pr: 37 },
    ],
  },
  {
    id: "sentinel-storage-and-archives",
    entryId: "sentinel",
    title: "Local storage and investigation archives",
    summary:
      "Keeps history in a database on the computer, with limits on its age and size. The records around an incident can be copied to a permanent folder, filtered by time, app and type of anomaly, while monitoring keeps running.",
    kind: "feature",
    sources: [
      { repo: "bliu217/sentinel", commit: "3b60d809f2bdf430bbdd0d251b9c0af3a0fdb54f" },
      { repo: "bliu217/sentinel", pr: 23 },
    ],
  },
  {
    id: "sentinel-faster-app-history",
    entryId: "sentinel",
    title: "Faster app history",
    summary:
      "Questions about app usage over a day could run past their two-second limit. They now read the saved history once, however many apps they cover, and finish well within it.",
    kind: "optimization",
    sources: [
      { repo: "bliu217/sentinel", pr: 44 },
    ],
  },
];
