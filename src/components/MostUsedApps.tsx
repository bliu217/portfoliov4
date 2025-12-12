"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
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
  const setRef = useRef<HTMLDivElement | null>(null);

  const animationFrameRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number | null>(null);
  const positionRef = useRef(0);

  const [setWidth, setSetWidth] = useState(0);

  // speeds in px/second
  const baseSpeed = 60;
  const slowSpeed = 20;

  const currentSpeedRef = useRef(baseSpeed);
  const targetSpeedRef = useRef(baseSpeed);

  // Measure the width of ONE set of icons
  useLayoutEffect(() => {
    const measure = () => {
      if (setRef.current) {
        setSetWidth(setRef.current.offsetWidth + 24);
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
    <BentoBox title="Most Used Apps">
      <div
        className="w-full overflow-hidden"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {/* Track: [set][set] */}
        <div ref={trackRef} className="flex will-change-transform">
          {/* First set – measured */}
          <div ref={setRef} className="flex flex-none gap-6">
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
          </div>

          {/* Duplicate set – must match EXACT layout */}
          <div className="flex flex-none gap-6">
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
      </div>
    </BentoBox>
  );
};

export default MostUsedApps;
