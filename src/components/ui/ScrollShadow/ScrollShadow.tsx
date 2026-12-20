"use client";

import React, { useRef, ReactNode } from "react";
import EdgeFade, { type EdgeFadeProps } from "@/components/ui/EdgeFade";
import { useScrollRegion } from "@/utils/useScrollRegion";

export interface ScrollShadowProps {
  children: ReactNode;
  scrollClassName?: string;
  /** How deep the fades are: `lg` (64px, default) or `sm` (32px). */
  fadeSize?: EdgeFadeProps["size"];
}

const ScrollShadow: React.FC<ScrollShadowProps> = ({
  children,
  scrollClassName = "",
  fadeSize,
}) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const { canScrollUp, canScrollDown, tabIndex } = useScrollRegion(scrollContainerRef);

  return (
    <div className="relative h-full w-full">
      <div
        ref={scrollContainerRef}
        tabIndex={tabIndex}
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
