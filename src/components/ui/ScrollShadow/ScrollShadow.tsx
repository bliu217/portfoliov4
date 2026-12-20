"use client";

import React, { useRef, useState, useEffect, ReactNode } from "react";
import EdgeFade, { type EdgeFadeProps } from "@/components/ui/EdgeFade";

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
  const [canScrollDown, setCanScrollDown] = useState(false);
  const [canScrollUp, setCanScrollUp] = useState(false);

  const checkScroll = () => {
    if (!scrollContainerRef.current) return;
    const { scrollTop, clientHeight, scrollHeight } =
      scrollContainerRef.current;

    // Use a small threshold to avoid sub-pixel rounding issues at edges.
    const threshold = 2;
    const maxScrollTop = scrollHeight - clientHeight;

    setCanScrollDown(maxScrollTop - scrollTop > threshold);
    setCanScrollUp(scrollTop > threshold);
  };

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    checkScroll();

    container.addEventListener("scroll", checkScroll);

    const resizeObserver = new ResizeObserver(checkScroll);
    resizeObserver.observe(container);
    const mutationObserver = new MutationObserver(checkScroll);
    mutationObserver.observe(container, {
      childList: true,
      subtree: true,
      characterData: true,
    });
    window.addEventListener("resize", checkScroll);

    return () => {
      container.removeEventListener("scroll", checkScroll);
      window.removeEventListener("resize", checkScroll);
      resizeObserver.disconnect();
      mutationObserver.disconnect();
    };
  }, []);

  return (
    <div className="relative h-full w-full">
      <div
        ref={scrollContainerRef}
        className={`h-full w-full overflow-auto ${scrollClassName}`}
      >
        {children}
      </div>

      <EdgeFade side="top" size={fadeSize} corners="tile" visible={canScrollUp} />
      <EdgeFade side="bottom" size={fadeSize} corners="tile" visible={canScrollDown} />
    </div>
  );
};

export default ScrollShadow;
