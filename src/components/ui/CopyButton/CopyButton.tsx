"use client";
import { useRef, useState } from "react";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import IconButton from "@/components/ui/IconButton";
import Tooltip from "@/components/ui/Tooltip";

const COPIED = "Copied to clipboard!";
const COPIED_MS = 2000;
/** The Tooltip's fade-out: the base transition (DESIGN.md "Motion"). */
const FADE_MS = 300;

/**
 * An icon button that copies `value` to the clipboard (DESIGN.md "Copy Button").
 * One look, no variants: a `lg` IconButton with a Tooltip, to sit in a row of
 * `lg` IconLinks. For 2s after a copy the tooltip says so, and so does a polite
 * announcement.
 */
export interface CopyButtonProps {
  /** The text to copy. */
  value: string;
  icon: IconDefinition;
  /** What `value` is, like "Email": the accessible name and the tooltip. */
  label: string;
}

const CopyButton = ({ value, icon, label }: CopyButtonProps) => {
  // "fading" keeps the tooltip's text while it fades out, so the label doesn't flash.
  const [state, setState] = useState<"idle" | "copied" | "fading">("idle");
  const [copies, setCopies] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      // The browser refused, or has no clipboard to offer (a page not served
      // over HTTPS). Nothing was copied, so say nothing.
      return;
    }
    setState("copied");
    setCopies((count) => count + 1);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      setState("fading");
      timer.current = setTimeout(() => setState("idle"), FADE_MS);
    }, COPIED_MS);
  };

  return (
    <>
      <Tooltip text={state === "idle" ? label : COPIED} open={state === "copied"}>
        {/* Not given the tooltip's ARIA props: its text is either the label again or
            what the region below announces, and would be read out twice. */}
        {() => <IconButton icon={icon} label={label} size="lg" onClick={copy} />}
      </Tooltip>
      {/* Always rendered: a live region added with its text may not be read out. */}
      <span role="status" className="sr-only">
        {/* A new element per copy: a region whose content stays put isn't read again. */}
        {state === "copied" && <span key={copies}>{COPIED}</span>}
      </span>
    </>
  );
};

export default CopyButton;
