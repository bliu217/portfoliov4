"use client";

import React, { useRef, useState, useEffect, ReactNode } from "react";

interface ScrollShadowProps {
  children: ReactNode;
  scrollClassName?: string;
  fadeHeightClassName?: string;
}

const ScrollShadow: React.FC<ScrollShadowProps> = ({
  children,
  scrollClassName = "",
  fadeHeightClassName = "h-16",
}) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollDown, setCanScrollDown] = useState(false);
  const [canScrollUp, setCanScrollUp] = useState(false);

  const checkScroll = () => {
    if (!scrollContainerRef.current) return;
    const { scrollTop, clientHeight, scrollHeight } =
      scrollContainerRef.current;

    setCanScrollDown(scrollTop + clientHeight < scrollHeight);
    setCanScrollUp(scrollTop > 0);
  };

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    checkScroll();

    container.addEventListener("scroll", checkScroll);

    const resizeObserver = new ResizeObserver(checkScroll);
    resizeObserver.observe(container);

    return () => {
      container.removeEventListener("scroll", checkScroll);
      resizeObserver.disconnect();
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

      <div
        className={`pointer-events-none absolute top-0 left-0 right-0 ${fadeHeightClassName}
                    transition-opacity duration-300 ease-in-out rounded-t-[30px]
                    ${canScrollUp ? "opacity-100" : "opacity-0"}`}
        style={{
          background:
            "linear-gradient(to bottom, rgba(19, 19, 19, 0.5), transparent)",
        }}
      />
      <div
        className={`pointer-events-none absolute bottom-0 left-0 right-0 ${fadeHeightClassName}
                    transition-opacity duration-300 ease-in-out rounded-b-[30px]
                    ${canScrollDown ? "opacity-100" : "opacity-0"}`}
        style={{
          background:
            "linear-gradient(to top, rgba(19, 19, 19, 0.5), transparent)",
        }}
      />
    </div>
  );
};

export default ScrollShadow;
