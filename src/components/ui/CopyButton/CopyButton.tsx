"use client";
import { useRef, useState } from "react";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import IconButton from "@/components/ui/IconButton";
import Tooltip from "@/components/ui/Tooltip";

const COPIED = "Copied to clipboard!";
const COPIED_MS = 2000;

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
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  const copy = async () => {
    // Throws if the browser refuses, before claiming anything was copied.
    await navigator.clipboard.writeText(value);
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), COPIED_MS);
  };

  return (
    <>
      <Tooltip text={copied ? COPIED : label} purpose="description" open={copied}>
        {(trigger) => (
          <IconButton
            icon={icon}
            label={label}
            size="lg"
            onClick={copy}
            // At rest the tooltip only repeats the label, so don't read it twice.
            {...(copied ? trigger : {})}
          />
        )}
      </Tooltip>
      {/* Always rendered: a live region added with its text may not be read out. */}
      <span role="status" className="sr-only">
        {copied ? COPIED : ""}
      </span>
    </>
  );
};

export default CopyButton;
