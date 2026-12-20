"use client";

import React, { useRef, ReactNode } from "react";
import EdgeFade, { type EdgeFadeProps } from "@/components/ui/EdgeFade";
import { useScrollRegion } from "@/utils/useScrollRegion";

/**
 * A scroll container with an Edge Fade on each side that has more content
 * (DESIGN.md "Scroll Shadow"). Use it for a column or tile body that scrolls.
 */
export interface ScrollShadowProps {
  children: ReactNode;
  /** What the content is. Names the region when it is a keyboard stop. */
  label: string;
  scrollClassName?: string;
  /** How deep the fades are: `lg` (64px, default) or `sm` (32px). */
  fadeSize?: EdgeFadeProps["size"];
}

const ScrollShadow: React.FC<ScrollShadowProps> = ({
  children,
  label,
  scrollClassName = "",
  fadeSize,
}) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const { canScrollUp, canScrollDown, tabIndex } = useScrollRegion(scrollContainerRef);
  const isStop = tabIndex !== undefined;

  return (
    <div className="relative h-full w-full">
      <div
        ref={scrollContainerRef}
        tabIndex={tabIndex}
        // Only a stop needs a role and a name. Otherwise it is just layout.
        role={isStop ? "region" : undefined}
        aria-label={isStop ? label : undefined}
        // rounded-tile: the ring follows the corners, like the fades.
        className={`h-full w-full overflow-auto rounded-tile focus-ring-inset ${scrollClassName}`}
      >
        {children}
      </div>

      <EdgeFade side="top" size={fadeSize} corners="tile" visible={canScrollUp} />
      <EdgeFade side="bottom" size={fadeSize} corners="tile" visible={canScrollDown} />
    </div>
  );
};

export default ScrollShadow;
