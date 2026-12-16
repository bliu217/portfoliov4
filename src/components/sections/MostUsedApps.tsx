"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import BentoBox from "@/components/ui/BentoBox";
import Image from "next/image";

const appIcons = [
  "cursor.svg",
  "discord.svg",
  "doordash.svg",
  "figma.svg",
  "instagram.svg",
  "intellij.svg",
  "notion.svg",
  "openai.svg",
  "photoshop.svg",
  "spotify.svg",
  "vscode.svg",
];

const MostUsedApps = () => {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const setRef = useRef<HTMLDivElement | null>(null);
  const duplicateRef = useRef<HTMLDivElement | null>(null);

  const animationFrameRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number | null>(null);
  const positionRef = useRef(0);

  const [setWidth, setSetWidth] = useState(0);

  // speeds in px/second
  const baseSpeed = 60;
  const slowSpeed = 20;

  const currentSpeedRef = useRef(baseSpeed);
  const targetSpeedRef = useRef(baseSpeed);

  // Measure one loop: ONE set of icons plus the CSS gap before the duplicate
  useLayoutEffect(() => {
    const measure = () => {
      if (setRef.current && duplicateRef.current) {
        setSetWidth(duplicateRef.current.offsetLeft - setRef.current.offsetLeft);
      }
    };

    measure();

    const resizeObserver = new ResizeObserver(measure);
    if (setRef.current) {
      resizeObserver.observe(setRef.current);
    }

    return () => {
      resizeObserver.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!setWidth) return; // wait until we know the width

    const animate = (time: number) => {
      if (lastTimeRef.current == null) {
        lastTimeRef.current = time;
        animationFrameRef.current = requestAnimationFrame(animate);
        return;
      }

      const dt = (time - lastTimeRef.current) / 1000; // seconds
      lastTimeRef.current = time;

      // Ease current speed toward target speed
      const currentSpeed = currentSpeedRef.current;
      const targetSpeed = targetSpeedRef.current;
      const easeFactor = 4; // higher = faster ease

      const newSpeed =
        currentSpeed +
        (targetSpeed - currentSpeed) * Math.min(1, easeFactor * dt);

      currentSpeedRef.current = newSpeed;

      let position = positionRef.current;
      position -= newSpeed * dt; // move left

      // Loop exactly by one set's width
      if (position <= -setWidth) {
        position += setWidth;
      }

      const track = trackRef.current;
      if (track) {
        track.style.transform = `translate3d(${position}px, 0, 0)`;
      }

      positionRef.current = position;

      animationFrameRef.current = requestAnimationFrame(animate);
    };

    animationFrameRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationFrameRef.current != null) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [setWidth]);

  const handleMouseEnter = () => {
    targetSpeedRef.current = slowSpeed;
  };

  const handleMouseLeave = () => {
    targetSpeedRef.current = baseSpeed;
  };

  return (
    <BentoBox title="Most Used Apps" className="gap-md flex-none">
      {/* Full-bleed row. Containment keeps the long track from stretching the
          columns around it, while its height still sizes the tile. */}
      <div className="-mx-md contain-inline-size">
        <div
          className="relative w-full overflow-hidden border-none rounded-[5px]"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          {/* Full overlay: a 15% Surface wash (same color as the edge fades, lighter) */}
          <div className="pointer-events-none absolute inset-0 z-10 bg-surface/15" />
          {/* LEFT shadow */}
          <div className="pointer-events-none absolute inset-y-0 left-0 w-8 z-20 bg-linear-to-r from-surface/50 to-transparent" />
          {/* RIGHT shadow */}
          <div className="pointer-events-none absolute inset-y-0 right-0 w-8 z-20 bg-linear-to-l from-surface/50 to-transparent" />
          {/* Track: [set][set] */}
          <div
            ref={trackRef}
            className="flex will-change-transform relative z-0 gap-md"
          >
            {/* First set – measured */}
            <div ref={setRef} className="flex flex-none gap-md">
              {appIcons.map((icon, index) => (
                <Image
                  key={`first-${index}`}
                  src={`/images/app-icons/${icon}`}
                  alt={icon.replace(".svg", "")}
                  width={48}
                  height={48}
                  className="size-xl shrink-0"
                />
              ))}
            </div>
            {/* Duplicate set – must match EXACT layout */}
            <div ref={duplicateRef} className="flex flex-none gap-md">
              {appIcons.map((icon, index) => (
                <Image
                  key={`second-${index}`}
                  src={`/images/app-icons/${icon}`}
                  alt={icon.replace(".svg", "")}
                  width={48}
                  height={48}
                  className="size-xl shrink-0"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </BentoBox>
  );
  
};

export default MostUsedApps;
