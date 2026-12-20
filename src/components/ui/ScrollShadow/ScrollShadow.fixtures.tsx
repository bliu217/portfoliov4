import { Fixture } from "@/fixtures/Fixture";
import BentoBox from "@/components/ui/BentoBox";
import ScrollShadow from "./ScrollShadow";

/** Fixture ids, shared with ScrollShadow.spec.ts. */
export const ids = {
  overflowing: "overflowing",
  fits: "fits",
  shortFades: "short-fades",
  textOnly: "text-only",
  modal: "modal",
  modalFits: "modal-fits",
} as const;

/**
 * Each tile holds a focusable control, as most real columns do (Entry
 * Cards, links, carousel buttons), so keyboard users can scroll the region by
 * tabbing into it. In the text-only fixture the region is the stop instead.
 */
function Tiles({ count }: { count: number }) {
  return Array.from({ length: count }, (_, i) => (
    <BentoBox key={i} title={`Tile ${i + 1}`}>
      <button type="button" className="self-start">
        Action {i + 1}
      </button>
    </BentoBox>
  ));
}

/** Text under a header, in a box at most 320px tall, as in a Modal. */
function Sheet({ name, paragraphs }: { name: string; paragraphs: number }) {
  return (
    <div className="flex max-h-80 flex-col rounded-tile overflow-hidden bg-surface-overlay">
      <p className="p-md">{name}</p>
      <ScrollShadow variant="modal" label={name}>
        <div className="flex flex-col gap-sm px-md pb-md">
          {Array.from({ length: paragraphs }, (_, i) => (
            <p key={i}>Paragraph {i + 1}: what the team needed, what I tried, and what we shipped.</p>
          ))}
        </div>
      </ScrollShadow>
    </div>
  );
}

export default function ScrollShadowFixtures() {
  return (
    <>
      {/* As used by the layout columns: a fixed-height stack of tiles. */}
      <Fixture id={ids.overflowing} label="Overflowing content">
        <div className="h-80">
          <ScrollShadow label="Tiles" scrollClassName="flex flex-col gap-md scrollbar-hide">
            <Tiles count={6} />
          </ScrollShadow>
        </div>
      </Fixture>
      <Fixture id={ids.fits} label="Content that fits">
        <div className="h-80">
          <ScrollShadow label="Tiles" scrollClassName="flex flex-col gap-md scrollbar-hide">
            <Tiles count={1} />
          </ScrollShadow>
        </div>
      </Fixture>
      <Fixture id={ids.shortFades} label="Short fades">
        <div className="h-80">
          <ScrollShadow
            label="Tiles"
            scrollClassName="flex flex-col gap-md scrollbar-hide"
            fadeSize="sm"
          >
            <Tiles count={6} />
          </ScrollShadow>
        </div>
      </Fixture>
      {/* Nothing in here takes the focus, so the region itself does. */}
      <Fixture id={ids.textOnly} label="Overflowing text, nothing focusable">
        <div className="h-80">
          <ScrollShadow label="Notes" scrollClassName="flex flex-col gap-md scrollbar-hide">
            {Array.from({ length: 6 }, (_, i) => (
              <BentoBox key={i} variant="label" title={`Note ${i + 1}`} />
            ))}
          </ScrollShadow>
        </div>
      </Fixture>
      {/* Takes no height: on mobile the background photo is sized to the page, so a
          longer page would move it behind the fixtures above. */}
      <div className="-mt-md h-0">
        <div className="flex flex-col gap-md py-md">
          {/* As used by Entry Details. */}
          <Fixture id={ids.modal} label="Overflowing modal">
            <Sheet name="Long story" paragraphs={16} />
          </Fixture>
          <Fixture id={ids.modalFits} label="Modal that fits">
            <Sheet name="Short story" paragraphs={1} />
          </Fixture>
        </div>
      </div>
    </>
  );
}
