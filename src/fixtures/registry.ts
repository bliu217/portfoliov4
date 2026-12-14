import type { ComponentType } from "react";

/**
 * Every component fixtures page, by the name used in `/__fixtures/<name>`.
 * Add a `src/components/ui/<Name>/<Name>.fixtures.tsx` here to serve it.
 */
export const fixtures: Record<string, () => Promise<{ default: ComponentType }>> = {
  BentoBox: () => import("@/components/ui/BentoBox/BentoBox.fixtures"),
};
