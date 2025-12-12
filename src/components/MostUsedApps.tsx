"use client";

import React, { useEffect, useRef } from "react";
import BentoBox from "./BentoBox";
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

  const animationFrameRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number | null>(null);
  const positionRef = useRef(0);

  // speeds in px/second
  const baseSpeed = 80; // normal speed
  const slowSpeed = 20; // hover speed

  const currentSpeedRef = useRef(baseSpeed);
  const targetSpeedRef = useRef(baseSpeed);

  useEffect(() => {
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

      const track = trackRef.current;
      if (track) {
        const fullWidth = track.scrollWidth;
        const halfWidth = fullWidth / 2;

        // Loop when we've scrolled past one "set" of icons
        if (halfWidth > 0 && position <= -halfWidth) {
          position += halfWidth;
        }

        track.style.transform = `translateX(${position}px)`;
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
  }, []);

  const handleMouseEnter = () => {
    targetSpeedRef.current = slowSpeed;
  };

  const handleMouseLeave = () => {
    targetSpeedRef.current = baseSpeed;
  };

  return (
    <BentoBox title="Most Used Apps">
      <div
        className="w-full overflow-hidden"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {/* Track: [icons][icons] */}
        <div ref={trackRef} className="flex carousel-track">
          {/* First set */}
          {appIcons.map((icon, index) => (
            <Image
              key={`first-${index}`}
              src={`/app-icons/${icon}`}
              alt={icon.replace(".svg", "")}
              width={48}
              height={48}
              className="shrink-0"
            />
          ))}

          {/* Duplicate set */}
          {appIcons.map((icon, index) => (
            <Image
              key={`second-${index}`}
              src={`/app-icons/${icon}`}
              alt={icon.replace(".svg", "")}
              width={48}
              height={48}
              className="shrink-0"
            />
          ))}
        </div>
      </div>
    </BentoBox>
  );
};

export default MostUsedApps;
