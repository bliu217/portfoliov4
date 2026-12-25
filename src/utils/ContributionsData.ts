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
];
