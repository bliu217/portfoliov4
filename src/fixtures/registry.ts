import type { ComponentType } from "react";

/**
 * Every component fixtures page, by the name used in `/__fixtures/<name>`.
 * Add a `src/components/ui/<Name>/<Name>.fixtures.tsx` here to serve it.
 */
export const fixtures = {
  BentoBox: () => import("@/components/ui/BentoBox/BentoBox.fixtures"),
  CopyButton: () => import("@/components/ui/CopyButton/CopyButton.fixtures"),
  EdgeFade: () => import("@/components/ui/EdgeFade/EdgeFade.fixtures"),
  EmptyState: () => import("@/components/ui/EmptyState/EmptyState.fixtures"),
  GradientBackground: () =>
    import("@/components/ui/GradientBackground/GradientBackground.fixtures"),
  IconButton: () => import("@/components/ui/IconButton/IconButton.fixtures"),
  IconLink: () => import("@/components/ui/IconLink/IconLink.fixtures"),
  InfoCard: () => import("@/components/ui/InfoCard/InfoCard.fixtures"),
  Lightbox: () => import("@/components/ui/Lightbox/Lightbox.fixtures"),
  ScrollShadow: () => import("@/components/ui/ScrollShadow/ScrollShadow.fixtures"),
  Tabs: () => import("@/components/ui/Tabs/Tabs.fixtures"),
  Timeline: () => import("@/components/ui/Timeline/Timeline.fixtures"),
  Tooltip: () => import("@/components/ui/Tooltip/Tooltip.fixtures"),
} as const satisfies Record<string, () => Promise<{ default: ComponentType }>>;

/** A registered fixtures page name. */
export type FixtureName = keyof typeof fixtures;

export function isFixtureName(name: string): name is FixtureName {
  return Object.hasOwn(fixtures, name);
}
