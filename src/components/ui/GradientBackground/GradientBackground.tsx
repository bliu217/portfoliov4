"use client";

import { useId, type CSSProperties } from "react";

export type BlobConfig = {
  colors: string[];
  size: number;
  initialX: string;
  initialY: string;
  moveDuration: number;
  colorDuration: number;
  moveRange: number;
};

type GradientBackgroundProps = {
  blobs?: BlobConfig[];
  blurAmount?: number;
};

/**
 * The ambient palette. These hues, the layer's 45% opacity, the blobs' 75%
 * opacity and the blur are art-direction configuration owned by this
 * component, not UI color: the one documented exemption from the tokens-only
 * rule (DESIGN.md › Colors › Ambient field, audit T-C9). Never reuse them for
 * UI elements; UI color comes from the color tokens in globals.css.
 */
export const defaultBlobs: BlobConfig[] = [
  {
    colors: [
      "#1d4ed8",
      "#7c3aed",
      "#0e7490",
      "#ea580c",
      "#dc2626",
      "#b45309",
      "#1d4ed8",
    ],
    size: 700,
    initialX: "62%",
    initialY: "8%",
    moveDuration: 22,
    colorDuration: 45,
    moveRange: 160,
  },
  {
    colors: [
      "#be185d",
      "#9333ea",
      "#6d28d9",
      "#dc2626",
      "#ea580c",
      "#d97706",
      "#be185d",
    ],
    size: 620,
    initialX: "12%",
    initialY: "48%",
    moveDuration: 30,
    colorDuration: 40,
    moveRange: 210,
  },
  {
    colors: [
      "#312e81",
      "#0891b2",
      "#2563eb",
      "#b45309",
      "#c2410c",
      "#9a3412",
      "#312e81",
    ],
    size: 540,
    initialX: "0%",
    initialY: "0%",
    moveDuration: 45,
    colorDuration: 50,
    moveRange: 190,
  },
  {
    colors: ["#1e40af", "#1d4ed8", "#7c3aed", "#92400e", "#b91c1c", "#1e40af"],
    size: 620,
    initialX: "42%",
    initialY: "0%",
    moveDuration: 60,
    colorDuration: 55,
    moveRange: 100,
  },
  {
    colors: ["#312e81", "#7c3aed", "#be185d", "#dc2626", "#ea580c", "#312e81"],
    size: 400,
    initialX: "90%",
    initialY: "80%",
    moveDuration: 80,
    colorDuration: 45,
    moveRange: 150,
  },
];

function buildKeyframes(blobs: BlobConfig[], id: string): string {
  return blobs
    .map((blob, i) => {
      const r = blob.moveRange;
      const r2 = Math.round(r * 0.6);
      const r3 = Math.round(r * 0.4);

      const stops = blob.colors.length;
      const colorStops = blob.colors
        .map((color, ci) => {
          const pct = Math.round((ci / stops) * 100);
          return `${pct}% { background-color: ${color}; }`;
        })
        .join("\n        ");
      const lastColor = blob.colors[0];

      return `
    @keyframes blob-move-${id}-${i} {
      0%   { transform: translate(0px, 0px) scale(1); }
      20%  { transform: translate(${r}px, ${-r2}px) scale(1.05); }
      40%  { transform: translate(${-r2}px, ${r}px) scale(0.97); }
      60%  { transform: translate(${r3}px, ${r2}px) scale(1.03); }
      80%  { transform: translate(${-r}px, ${-r3}px) scale(0.98); }
      100% { transform: translate(0px, 0px) scale(1); }
    }
    @keyframes blob-color-${id}-${i} {
        ${colorStops}
        100% { background-color: ${lastColor}; }
    }`;
    })
    .join("\n");
}

export default function GradientBackground({
  blobs = defaultBlobs,
  blurAmount = 90,
}: GradientBackgroundProps) {
  // Keyframe names are global, so each instance needs its own. React's ids can
  // hold characters that a CSS identifier can't.
  const id = useId().replace(/[^\w-]/g, "");
  const keyframes = buildKeyframes(blobs, id);

  return (
    <>
      <style>{keyframes}</style>
      <div
        aria-hidden="true"
        style={{
          position: "fixed",
          inset: 0,
          zIndex: -1,
          overflow: "hidden",
          pointerEvents: "none",
        }}
        className="opacity-45"
      >
        {blobs.map((blob, i) => (
          <div
            key={i}
            // Still under reduced motion. No `transform` here: the keyframes set
            // their own, so it would only move the blobs while nothing animates.
            className="motion-safe:animate-(--blob-animation)"
            style={{
              position: "absolute",
              left: blob.initialX,
              top: blob.initialY,
              width: blob.size,
              height: blob.size,
              borderRadius: "50%",
              backgroundColor: blob.colors[0],
              filter: `blur(${blurAmount}px)`,
              opacity: 0.75,
              willChange: "transform, background-color",
              "--blob-animation": `blob-move-${id}-${i} ${blob.moveDuration}s ease-in-out infinite, blob-color-${id}-${i} ${blob.colorDuration}s ease-in-out infinite`,
            } as CSSProperties}
          />
        ))}
      </div>
    </>
  );
}
