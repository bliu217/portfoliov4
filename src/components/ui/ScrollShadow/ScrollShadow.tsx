"use client";

import React, { useRef, ReactNode } from "react";
import EdgeFade, { type EdgeFadeProps } from "@/components/ui/EdgeFade";
import { useScrollRegion } from "@/utils/useScrollRegion";

/**
 * A scroll container with an Edge Fade on each side that has more content
 * (DESIGN.md "Scroll Shadow"). It is a keyboard stop while it overflows and
 * holds nothing focusable, with the focus ring inside its edge, because what it
 * fills clips. As a stop it is a region named by `label`.
 *
 * - `variant="column"` (default): a column of tiles. Fills its container, with
 *   tile corners.
 * - `variant="modal"`: the part of a `panel` Modal under its header. As tall as
 *   its content up to the height left, with square corners and a hidden
 *   scrollbar. It keeps its scrolling from reaching the page.
 */
export interface ScrollShadowProps {
  children: ReactNode;
  variant?: "column" | "modal";
  /** What the content is. Names the region when it is a keyboard stop. */
  label: string;
  /** How deep the fades are: `lg` (64px, default) or `sm` (32px). */
  fadeSize?: EdgeFadeProps["size"];
  scrollClassName?: string;
}

const variants = {
  column: {
    box: "h-full w-full",
    // rounded-tile: the ring follows the corners, like the fades.
    scroller: "h-full w-full rounded-tile focus-ring-inset",
    corners: "tile",
  },
  modal: {
    box: "flex min-h-0 flex-col",
    scroller: "min-h-0 overscroll-contain scrollbar-hide focus-ring-inset",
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
  const isStop = tabIndex !== undefined;

  return (
    <div className={`relative ${box}`}>
      <div
        ref={scrollContainerRef}
        tabIndex={tabIndex}
        role={isStop ? "region" : undefined}
        aria-label={isStop ? label : undefined}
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
