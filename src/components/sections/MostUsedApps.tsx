"use client";

import React, { useEffect, useLayoutEffect, useRef, useState, type Ref } from "react";
import BentoBox from "@/components/ui/BentoBox";
import EdgeFade from "@/components/ui/EdgeFade";
import Image from "next/image";

const apps = [
  { name: "Cursor", icon: "cursor.svg" },
  { name: "Discord", icon: "discord.svg" },
  { name: "DoorDash", icon: "doordash.svg" },
  { name: "Figma", icon: "figma.svg" },
  { name: "Instagram", icon: "instagram.svg" },
  { name: "IntelliJ IDEA", icon: "intellij.svg" },
  { name: "Notion", icon: "notion.svg" },
  { name: "OpenAI", icon: "openai.svg" },
  { name: "Adobe Photoshop", icon: "photoshop.svg" },
  { name: "Spotify", icon: "spotify.svg" },
  { name: "Visual Studio Code", icon: "vscode.svg" },
];

/** One run of every app icon. The marquee needs two, with the exact same layout. */
const IconSet = ({ ref, duplicate = false }: { ref: Ref<HTMLDivElement>; duplicate?: boolean }) => (
  <div ref={ref} aria-hidden={duplicate || undefined} className="flex flex-none gap-md">
    {apps.map(({ name, icon }) => (
      <Image
        key={icon}
        src={`/images/app-icons/${icon}`}
        alt={name}
        width={48}
        height={48}
        className="size-xl shrink-0"
      />
    ))}
  </div>
);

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

    const stop = () => {
      if (animationFrameRef.current != null) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };

    // Holds still for as long as the visitor asks for reduced motion.
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const followMotionSetting = () => {
      stop();
      lastTimeRef.current = null; // the time spent stopped doesn't count
      if (!reducedMotion.matches) {
        animationFrameRef.current = requestAnimationFrame(animate);
      }
    };

    followMotionSetting();
    reducedMotion.addEventListener("change", followMotionSetting);

    return () => {
      stop();
      reducedMotion.removeEventListener("change", followMotionSetting);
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
          className="relative w-full overflow-hidden rounded-sm"
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          {/* Track: [set][set] */}
          <div
            ref={trackRef}
            className="flex will-change-transform gap-md"
          >
            {/* The first set is measured; the duplicate covers the jump back. */}
            <IconSet ref={setRef} />
            <IconSet ref={duplicateRef} duplicate />
          </div>
          {/* Drawn over the track: a 15% Surface wash, then the edge fades */}
          <div className="pointer-events-none absolute inset-0 bg-surface/15" />
          <EdgeFade side="left" size="sm" />
          <EdgeFade side="right" size="sm" />
        </div>
      </div>
    </BentoBox>
  );
  
};

export default MostUsedApps;
