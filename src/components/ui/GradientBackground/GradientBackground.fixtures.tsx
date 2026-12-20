import type { ReactNode } from "react";
import { Fixture } from "@/fixtures/Fixture";
import GradientBackground, { type BlobConfig } from "./index";

/** Fixture ids, shared with GradientBackground.spec.ts. */
export const ids = {
  defaults: "default",
  behindContent: "behind-content",
  softBlur: "soft-blur",
  customBlobs: "custom-blobs",
  twoInstances: "two-instances",
} as const;

/** Two blobs far apart, each swapping between two hues halfway through its loop. */
export const customBlobs: BlobConfig[] = [
  {
    colors: ["#1d4ed8", "#dc2626"],
    size: 300,
    initialX: "25%",
    initialY: "50%",
    moveDuration: 10,
    colorDuration: 20,
    moveRange: 100,
  },
  {
    colors: ["#be185d", "#0891b2"],
    size: 150,
    initialX: "80%",
    initialY: "50%",
    moveDuration: 10,
    colorDuration: 20,
    moveRange: 50,
  },
];

/** One blob that shares no color or range with the first of `customBlobs`. */
export const otherBlobs: BlobConfig[] = [
  {
    colors: ["#15803d", "#ca8a04"],
    size: 200,
    initialX: "50%",
    initialY: "50%",
    moveDuration: 10,
    colorDuration: 20,
    moveRange: 40,
  },
];

/**
 * A stand-in for the viewport. The component is `position: fixed`, so without
 * this every fixture would cover the whole page. Paint containment makes the
 * frame its containing block, and the canvas fill hides the layout's own
 * GradientBackground.
 */
function Frame({ children }: { children?: ReactNode }) {
  return <div className="contain-paint h-160 bg-canvas">{children}</div>;
}

export default function GradientBackgroundFixtures() {
  return (
    <>
      <Fixture id={ids.defaults} label="Default blobs">
        <Frame>
          <GradientBackground />
        </Frame>
      </Fixture>
      <Fixture id={ids.behindContent} label="Behind content">
        <Frame>
          <GradientBackground blobs={customBlobs} blurAmount={10} />
          <button type="button" className="p-lg text-title">
            In front
          </button>
        </Frame>
      </Fixture>
      <Fixture id={ids.softBlur} label="Smaller blur">
        <Frame>
          <GradientBackground blobs={customBlobs} blurAmount={10} />
        </Frame>
      </Fixture>
      <Fixture id={ids.customBlobs} label="Custom blobs">
        <Frame>
          <GradientBackground blobs={customBlobs} />
        </Frame>
      </Fixture>
      <Fixture id={ids.twoInstances} label="Two instances, each with its own blobs">
        <Frame>
          <GradientBackground blobs={customBlobs} blurAmount={10} />
        </Frame>
        <Frame>
          <GradientBackground blobs={otherBlobs} blurAmount={10} />
        </Frame>
      </Fixture>
    </>
  );
}
