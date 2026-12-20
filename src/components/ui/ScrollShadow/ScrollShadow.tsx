"use client";

import React, { useRef, ReactNode } from "react";
import EdgeFade, { type EdgeFadeProps } from "@/components/ui/EdgeFade";
import { useScrollRegion } from "@/utils/useScrollRegion";

interface ScrollShadowBaseProps {
  children: ReactNode;
  /** How deep the fades are: `lg` (64px, default) or `sm` (32px). */
  fadeSize?: EdgeFadeProps["size"];
}

interface ScrollShadowColumnProps extends ScrollShadowBaseProps {
  variant?: "column";
  /** What the content is. Names the region when it is a keyboard stop. */
  label: string;
  scrollClassName?: string;
}

interface ScrollShadowPanelProps extends ScrollShadowBaseProps {
  variant: "panel";
  /** Not for a panel: what it sits in already names it. */
  label?: never;
  scrollClassName?: never;
}

/**
 * A scroll container with an Edge Fade on each side that has more content
 * (DESIGN.md "Scroll Shadow"). It is a keyboard stop while it overflows and
 * holds nothing focusable.
 *
 * - `variant="column"` (default): a column of tiles. Fills its container, with
 *   tile corners and the focus ring inside its edge. As a stop it is a region
 *   named by `label`.
 * - `variant="panel"`: text inside a tile, in something that already has a name,
 *   like a tab panel. As tall as its content up to 400px, with square corners,
 *   a hidden scrollbar and the focus ring outside its edge. No role or name.
 */
export type ScrollShadowProps = ScrollShadowColumnProps | ScrollShadowPanelProps;

const variants = {
  column: {
    box: "h-full w-full",
    // rounded-tile: the ring follows the corners, like the fades.
    scroller: "h-full w-full rounded-tile focus-ring-inset",
    corners: "tile",
  },
  panel: {
    box: "",
    // The ring is drawn outside, where the fades can't cover it.
    scroller: "max-h-100 scrollbar-hide focus-ring",
    corners: "square",
  },
} as const;

const ScrollShadow: React.FC<ScrollShadowProps> = ({
  children,
  variant = "column",
  label,
  scrollClassName = "",
  fadeSize,
}) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const { canScrollUp, canScrollDown, tabIndex } = useScrollRegion(scrollContainerRef);
  const { box, scroller, corners } = variants[variant];
  // Only a stop needs a role and a name. Otherwise it is just layout.
  const isNamedStop = label !== undefined && tabIndex !== undefined;

  return (
    <div className={`relative ${box}`}>
      <div
        ref={scrollContainerRef}
        tabIndex={tabIndex}
        role={isNamedStop ? "region" : undefined}
        aria-label={isNamedStop ? label : undefined}
        className={`overflow-auto ${scroller} ${scrollClassName}`}
      >
        {children}
      </div>

      <EdgeFade side="top" size={fadeSize} corners={corners} visible={canScrollUp} />
      <EdgeFade side="bottom" size={fadeSize} corners={corners} visible={canScrollDown} />
    </div>
  );
};

export default ScrollShadow;
