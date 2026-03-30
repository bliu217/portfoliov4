"use client";

export type BlobConfig = {
  /** Array of CSS colors to cycle through (min 2, works best with 3) */
  colors: string[];
  /** Diameter of the blob in pixels */
  size: number;
  /** CSS left value for the blob's anchor position, e.g. "20%" */
  initialX: string;
  /** CSS top value for the blob's anchor position, e.g. "30%" */
  initialY: string;
  /** Duration in seconds for one full movement loop */
  moveDuration: number;
  /** Duration in seconds for one full color cycle */
  colorDuration: number;
  /** Max drift distance in pixels from anchor position */
  moveRange: number;
};

type GradientBackgroundProps = {
  blobs?: BlobConfig[];
  /** Amount of blur in pixels applied to all blobs */
  blurAmount?: number;
};

export const defaultBlobs: BlobConfig[] = [
  {
    colors: ["#1e0a3c", "#1d4ed8", "#0e7490"],
    size: 700,
    initialX: "62%",
    initialY: "8%",
    moveDuration: 22,
    colorDuration: 45,
    moveRange: 160,
  },
  {
    colors: ["#4a0028", "#be185d", "#7c3aed"],
    size: 620,
    initialX: "12%",
    initialY: "48%",
    moveDuration: 30,
    colorDuration: 40,
    moveRange: 210,
  },
  {
    colors: ["#0c4a6e", "#1d4ed8", "#312e81"],
    size: 540,
    initialX: "0%",
    initialY: "0%",
    moveDuration: 45,
    colorDuration: 50,
    moveRange: 190,
  },
  {
    colors: ["#0c4a6e", "#1d4ed8", "#312e81"],
    size: 620,
    initialX: "42%",
    initialY: "0%",
    moveDuration: 60,
    colorDuration: 55,
    moveRange: 100,
  },
  {
    colors: ["#0c4a6e", "#1d4ed8", "#312e81"],
    size: 200,
    initialX: "90%",
    initialY: "80%",
    moveDuration: 80,
    colorDuration: 45,
    moveRange: 100,
  },
];

function buildKeyframes(blobs: BlobConfig[]): string {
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
    @keyframes blob-move-${i} {
      0%   { transform: translate(0px, 0px) scale(1); }
      20%  { transform: translate(${r}px, ${-r2}px) scale(1.05); }
      40%  { transform: translate(${-r2}px, ${r}px) scale(0.97); }
      60%  { transform: translate(${r3}px, ${r2}px) scale(1.03); }
      80%  { transform: translate(${-r}px, ${-r3}px) scale(0.98); }
      100% { transform: translate(0px, 0px) scale(1); }
    }
    @keyframes blob-color-${i} {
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
  const keyframes = buildKeyframes(blobs);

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
        className="opacity-85"
      >
        {blobs.map((blob, i) => (
          <div
            key={i}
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
              animation: `blob-move-${i} ${blob.moveDuration}s ease-in-out infinite, blob-color-${i} ${blob.colorDuration}s ease-in-out infinite`,
              transform: "translate(-50%, -50%)",
            }}
          />
        ))}
      </div>
    </>
  );
}
