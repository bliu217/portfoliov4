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
      { repo: "bliu217/sentinel", pr: 46 },
      { repo: "bliu217/sentinel", pr: 47 },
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
  {
    id: "portfolio-experience-and-project-timelines",
    entryId: "portfolio",
    title: "Experience and project timelines",
    summary:
      "Turned my experiences and projects into timelines of short cards, with ongoing work first. Each card opens a window with the full story, including a tech stack laid out by the part of the system each tool was used for and what it was tested with.",
    kind: "feature",
    sources: [
      { repo: "bliu217/portfoliov4", pr: 43 },
      { repo: "bliu217/portfoliov4", pr: 57 },
      { repo: "bliu217/portfoliov4", pr: 58 },
    ],
  },
  {
    id: "portfolio-keyboard-and-screen-reader-access",
    entryId: "portfolio",
    title: "Keyboard and screen reader access",
    summary:
      "Made every control on the site work with just a keyboard, including the tabs, the art carousel and its enlarged view, and the button that copies my email. Controls and artworks now have proper names for screen readers, and the moving row of app icons holds still for visitors who ask for less motion.",
    kind: "fix",
    sources: [
      { repo: "bliu217/portfoliov4", pr: 40 },
      { repo: "bliu217/portfoliov4", pr: 36 },
      { repo: "bliu217/portfoliov4", pr: 31 },
      { repo: "bliu217/portfoliov4", pr: 37 },
      { repo: "bliu217/portfoliov4", pr: 34 },
      { repo: "bliu217/portfoliov4", pr: 30 },
    ],
  },
  {
    id: "portfolio-contributions",
    entryId: "portfolio",
    title: "Contributions and lessons",
    summary:
      "Added this list of what I worked on, in plain English, to each experience and project. Contributions and the lessons I learned show as titles that open when clicked, so there's less to scroll past.",
    kind: "feature",
    sources: [
      { repo: "bliu217/portfoliov4", pr: 52 },
      { repo: "bliu217/portfoliov4", pr: 54 },
    ],
  },
  {
    id: "portfolio-design-system",
    entryId: "portfolio",
    title: "Design system",
    summary:
      "Replaced one-off colors, text sizes, spacing, corners and animation timings with one shared set of values, so a change in one place carries across the site. Repeated pieces of the page, such as its tiles, became shared components.",
    kind: "feature",
    sources: [
      { repo: "bliu217/portfoliov4", pr: 22 },
      { repo: "bliu217/portfoliov4", pr: 23 },
      { repo: "bliu217/portfoliov4", pr: 25 },
      { repo: "bliu217/portfoliov4", pr: 26 },
      { repo: "bliu217/portfoliov4", pr: 32 },
      { repo: "bliu217/portfoliov4", pr: 35 },
    ],
  },
  {
    id: "portfolio-visual-and-accessibility-tests",
    entryId: "portfolio",
    title: "Visual and accessibility tests",
    summary:
      "Set up browser tests that compare the site with saved screenshots at phone and desktop sizes, and fail when a change adds an accessibility problem the checks can detect. Shared components are also tested on their own pages, which visitors can't open.",
    kind: "feature",
    sources: [
      { repo: "bliu217/portfoliov4", pr: 20 },
      { repo: "bliu217/portfoliov4", pr: 21 },
      { repo: "bliu217/portfoliov4", pr: 27 },
    ],
  },
  {
    id: "golimiter-rate-limiting-service",
    entryId: "golimiter",
    title: "Rate limiting service",
    summary:
      "Other programs ask the service whether a request may go ahead, and it keeps a separate limit for each user and resource. Each limit allows short bursts, refills at a steady rate and can be changed while the service runs.",
    kind: "feature",
    sources: [
      { repo: "bliu217/golimiter", commit: "d9c4cb3daa1b63ba03030149b6c2bd9a6cdc8f6d" },
      { repo: "bliu217/golimiter", commit: "0d89115b9ddc51c5f82ca827fd5ec2c6936a3a33" },
      { repo: "bliu217/golimiter", commit: "05f181bf58ccdffe2fef7af362cabfa19fd0ce7d" },
      { repo: "bliu217/golimiter", commit: "cc59951d1e6d41c27dbaf98cee170571a4af6a03" },
    ],
  },
  {
    id: "golimiter-shared-limits",
    entryId: "golimiter",
    title: "One limit across many servers",
    summary:
      "Several copies of the service can share their counts through Redis, so a user can't get extra requests by reaching a different copy. Each check and update happens as a single step, so simultaneous requests can't spend the same allowance twice.",
    kind: "feature",
    sources: [{ repo: "bliu217/golimiter", commit: "f1dbc00a80892438d1f363b928f864e79131e452" }],
  },
  {
    id: "golimiter-token-leases",
    entryId: "golimiter",
    title: "Fewer trips to Redis",
    summary:
      "Each copy of the service can take a small batch of allowance from Redis and spend it locally, instead of asking Redis about every request. In load tests with three copies, this made heavy traffic from a single user much faster, without letting through more than the limit.",
    kind: "optimization",
    sources: [{ repo: "bliu217/golimiter", commit: "7cc07efbb8e4e9f5a7ccfa314e4679ff9131835b" }],
  },
  {
    id: "golimiter-load-simulator",
    entryId: "golimiter",
    title: "Load-testing simulator",
    summary:
      "A command-line tool that sends configurable traffic to the service and reports response times, errors and any requests allowed beyond the limit. A script runs the same set of scenarios against one copy, three copies and a Kubernetes cluster, so the setups can be compared.",
    kind: "feature",
    sources: [
      { repo: "bliu217/golimiter", commit: "4302406f294300fd8b24ab091660132d766f65be" },
      { repo: "bliu217/golimiter", commit: "ccd654cec2e34ba40318d21cfb0676e633ff2f58" },
      { repo: "bliu217/golimiter", commit: "07f910b219da172e35e38a0815556d756f3ec4bd" },
      { repo: "bliu217/golimiter", commit: "3e7293f024cbce49ebb11a933787486353bbcfe7" },
    ],
  },
  {
    id: "golimiter-kubernetes",
    entryId: "golimiter",
    title: "Running on Kubernetes",
    summary:
      "Packages the service in containers and runs three copies behind one address on a local Kubernetes cluster. Health checks keep traffic away from copies that aren't ready, and a copy that is shutting down gets time to finish the requests it already has.",
    kind: "feature",
    sources: [
      { repo: "bliu217/golimiter", commit: "7cb9a95c212682d14eb98a2d179ce0a06adfd355" },
      { repo: "bliu217/golimiter", commit: "ab404669a376ab3322c238416df501411ddb1f23" },
    ],
  },
  {
    id: "golimiter-safe-live-changes",
    entryId: "golimiter",
    title: "Safe changes under traffic",
    summary:
      "Fixed a possible race condition when limits were changed while requests were being checked. Counts can now also be reset while the service runs, and each answer says how much allowance is left and, if refused, how long to wait.",
    kind: "fix",
    sources: [{ repo: "bliu217/golimiter", commit: "d204d3657470e38398ea8d234acc8d4a23045180" }],
  },
];
