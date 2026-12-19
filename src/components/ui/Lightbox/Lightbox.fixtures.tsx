"use client";
import { useRef, useState } from "react";
import { Fixture } from "@/fixtures/Fixture";
import Lightbox from "./Lightbox";

/** Fixture ids, shared with Lightbox.spec.ts. */
export const ids = { large: "large", small: "small" } as const;

/** A button that opens the lightbox, and how often the lightbox reported closing. */
function Opener({ src, alt }: { src: string; alt: string }) {
  const openerRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [closes, setCloses] = useState(0);
  return (
    // Padded, so that the focus ring stays inside the fixture.
    <div className="flex items-center gap-sm p-sm">
      <button
        ref={openerRef}
        type="button"
        className="focus-ring"
        onClick={() => setOpen(true)}
      >
        Enlarge {alt}
      </button>
      <output aria-label="Closes">{closes}</output>
      <Lightbox
        open={open}
        onClose={() => {
          setOpen(false);
          setCloses((count) => count + 1);
        }}
        openerRef={openerRef}
        src={src}
        alt={alt}
      />
    </div>
  );
}

/** Both start closed, as on a page; the spec opens them. */
export default function LightboxFixtures() {
  return (
    <>
      <Fixture id={ids.large} label="Larger than the screen">
        <Opener src="/images/art/balance.webp" alt="Balance poster" />
      </Fixture>
      <Fixture id={ids.small} label="Smaller than the screen">
        <Opener src="/images/gr.jpg" alt="Small logo" />
      </Fixture>
    </>
  );
}
