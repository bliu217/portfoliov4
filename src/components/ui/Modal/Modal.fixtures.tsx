"use client";
import { useRef, useState, type ReactNode } from "react";
import { Fixture } from "@/fixtures/Fixture";
import Modal, { type ModalProps } from "./index";

/** Fixture ids, shared with Modal.spec.ts. */
export const ids = { panel: "panel", shortPanel: "short-panel", media: "media" } as const;

/** Each modal's accessible name, by fixture id. */
export const names = {
  [ids.panel]: "Long note",
  [ids.shortPanel]: "Short note",
  [ids.media]: "Swatch",
} as const;

function Opener({
  name,
  variant,
  children,
}: {
  name: string;
  variant: ModalProps["variant"];
  children: ReactNode;
}) {
  const openerRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [closes, setCloses] = useState(0);
  return (
    <div className="flex items-center gap-sm p-sm">
      <button ref={openerRef} type="button" className="focus-ring" onClick={() => setOpen(true)}>
        Open {name}
      </button>
      <output aria-label="Closes">{closes}</output>
      <Modal
        variant={variant}
        open={open}
        onClose={() => {
          setOpen(false);
          setCloses((count) => count + 1);
        }}
        openerRef={openerRef}
        label={name}
      >
        {children}
      </Modal>
    </div>
  );
}

/** All start closed, as on a page; the spec opens them. */
export default function ModalFixtures() {
  return (
    <>
      <Fixture id={ids.panel} label="Panel taller than the screen, with controls">
        <Opener name={names.panel} variant="panel">
          <p className="shrink-0 p-md pr-2xl">Header</p>
          <div className="min-h-0 overflow-auto px-md pb-md">
            <button type="button">First</button>
            {Array.from({ length: 60 }, (_, i) => (
              <p key={i}>Line {i + 1}</p>
            ))}
            <button type="button">Second</button>
            <button type="button" hidden>
              Not shown
            </button>
          </div>
        </Opener>
      </Fixture>
      <Fixture id={ids.shortPanel} label="Panel as tall as its text">
        <Opener name={names["short-panel"]} variant="panel">
          <p className="p-md pr-2xl">Nothing here but text.</p>
        </Opener>
      </Fixture>
      {/* As used by Lightbox, whose own spec covers it with an image. */}
      <Fixture id={ids.media} label="Media">
        <Opener name={names.media} variant="media">
          <div className="size-40 rounded-media bg-surface-raised" />
        </Opener>
      </Fixture>
    </>
  );
}
