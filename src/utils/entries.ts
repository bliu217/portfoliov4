import "server-only";
import { toShownEntry } from "@/utils/contributions";
import type { Entry } from "@/utils/entry";
import * as stored from "@/utils/ExperiencesAndProjectsData";

/**
 * The Entries as shown, each with its Contributions and without its Watched
 * setting. Every view reads them from here, so none can forget the join. Server
 * only: the join reads the stored Contributions, whose sources and kinds must
 * never reach the browser.
 */
export const experiences: readonly Entry[] = stored.experiences.map(toShownEntry);
export const projects: readonly Entry[] = stored.projects.map(toShownEntry);
