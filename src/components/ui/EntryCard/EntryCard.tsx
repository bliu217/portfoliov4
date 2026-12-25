"use client";

import { useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUpRightAndDownLeftFromCenter } from "@fortawesome/free-solid-svg-icons";
import BentoBox from "@/components/ui/BentoBox";
import EntryDetails from "@/components/ui/EntryDetails";
import EntryHeader from "@/components/ui/EntryHeader";
import Modal from "@/components/ui/Modal";
import { hackathonPrefix, type Entry } from "@/utils/entry";

/**
 * One Entry's logo, title and subtitle in a tile that opens the rest of it in a
 * Modal (DESIGN.md "Entry Card"). One look, no variants.
 */
export interface EntryCardProps {
  entry: Entry;
}

const EntryCard = ({ entry }: EntryCardProps) => {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const { title, subtitle, hackathon, imageUrl } = entry;
  const name = subtitle ? `${title}, ${hackathonPrefix(entry)}${subtitle}` : title;

  return (
    <BentoBox padding="compact">
      <div className="group flex items-center justify-between gap-2xs lg:gap-xs">
        <EntryHeader title={title} subtitle={subtitle} hackathon={hackathon} imageUrl={imageUrl} />
        <FontAwesomeIcon
          icon={faUpRightAndDownLeftFromCenter}
          widthAuto
          className="shrink-0 text-body text-ink-muted transition-colors group-hover:text-ink"
        />
        {/* Covers the tile. Beside the text rather than around it, because a
            button can't hold a heading. The ring is inside: scroll columns clip. */}
        <button
          ref={buttonRef}
          type="button"
          aria-label={name}
          aria-haspopup="dialog"
          className="absolute inset-0 cursor-pointer rounded-tile focus-ring-inset"
          onClick={() => setOpen(true)}
        />
      </div>
      <Modal
        variant="panel"
        open={open}
        onClose={() => setOpen(false)}
        openerRef={buttonRef}
        label={name}
      >
        <EntryDetails entry={entry} />
      </Modal>
    </BentoBox>
  );
};

export default EntryCard;
