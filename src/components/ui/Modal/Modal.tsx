"use client";

import { useEffect, useRef, type MouseEvent, type ReactNode, type RefObject } from "react";
import { faCircleXmark } from "@fortawesome/free-solid-svg-icons";
import IconButton from "@/components/ui/IconButton";
import { FOCUSABLE } from "@/utils/useScrollRegion";

/**
 * A modal dialog over the Scrim, with a Close button (DESIGN.md "Modal"). Keep
 * it rendered and toggle `open`: closing it, rather than unmounting it, is what
 * hands the focus back to the opener.
 * - `variant="panel"`: a Surface Overlay panel, for text. At most 928px wide and
 *   90% of the screen tall, and the screen minus 16px on each side below `sm`.
 *   Its children are a flex column: a header that stays, over a `modal`
 *   Scroll Shadow. Keep the header clear of Close, 24px from the corner.
 * - `variant="media"`: no panel of its own, and the size of its content, up to
 *   90% of the screen each way. For the Lightbox.
 */
export interface ModalProps {
  variant: "panel" | "media";
  open: boolean;
  /** Called once it has closed, by Escape, a scrim click or the Close button. Set `open` to false. */
  onClose: () => void;
  /** The control that opens it, which gets the focus back once it has closed. */
  openerRef: RefObject<HTMLElement | null>;
  /** The dialog's accessible name. */
  label: string;
  /** Mounted only while it is open. */
  children: ReactNode;
}

// The display utility is behind `open:`, or it would show the dialog while it is closed.
const DIALOGS = {
  panel: "size-full max-h-none max-w-none bg-transparent p-sm text-ink open:flex",
  media: "m-auto max-w-lightbox-width max-h-lightbox-height overflow-visible bg-transparent",
} as const;

const Modal = ({ variant, open, onClose, openerRef, label, children }: ModalProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  /** Whether the last mouse press, and then its release, landed on the scrim. */
  const scrimClick = useRef(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!open || !dialog) return;
    // The browser gives the focus back to the element that has it now. That isn't
    // always the opener: Safari doesn't focus a button on click.
    openerRef.current?.focus({ preventScroll: true });
    dialog.showModal();
    closeRef.current?.focus();
    // A modal dialog makes the page behind it inert, but Tab can still leave for
    // the browser's own controls, so every Tab goes to the dialog's next stop
    // instead. Listens on the document because a click on the content takes the
    // focus, and with it the key presses, out of the dialog.
    const trapTab = (e: KeyboardEvent) => {
      // The browser closes the dialog before React hears of it and cleans this up.
      if (e.key !== "Tab" || !dialog.open) return;
      e.preventDefault();
      const stops = Array.from(dialog.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (stop) => stop.getClientRects().length > 0,
      );
      // -1 when the focus is on none of them: Tab then goes to the first stop,
      // and Shift+Tab to the last.
      const current = stops.findIndex((stop) => stop === document.activeElement);
      const next = e.shiftKey
        ? (current > 0 ? current : stops.length) - 1
        : (current + 1) % stops.length;
      stops[next]?.focus();
    };
    document.addEventListener("keydown", trapTab);
    return () => {
      document.removeEventListener("keydown", trapTab);
      dialog.close();
    };
  }, [open, openerRef]);

  // Every way out closes the dialog itself, which then reports it to `onClose`.
  const close = () => dialogRef.current?.close();

  // The content covers the dialog's box, or all of it but the margin around a
  // panel, so the mouse is on the dialog itself only when it is on the scrim.
  const isOnScrim = (e: MouseEvent) => e.target === e.currentTarget;

  const closeButton = (
    <IconButton ref={closeRef} icon={faCircleXmark} label="Close" onClick={close} />
  );

  return (
    <dialog
      ref={dialogRef}
      aria-label={label}
      onClose={(e) => {
        // The event comes late: by then the dialog may be open again, as when
        // StrictMode runs the effect twice.
        if (!e.currentTarget.open) onClose();
      }}
      // A drag between the scrim and the content also clicks the dialog, the
      // closest ancestor of both, so look at where it started and ended.
      onMouseDown={(e) => {
        scrimClick.current = isOnScrim(e);
      }}
      onMouseUp={(e) => {
        scrimClick.current = scrimClick.current && isOnScrim(e);
      }}
      onClick={() => {
        if (scrimClick.current) close();
      }}
      className={`backdrop:bg-scrim ${DIALOGS[variant]}`}
    >
      {open &&
        (variant === "panel" ? (
          <div className="relative m-auto flex max-h-full w-full max-w-modal flex-col overflow-hidden rounded-tile bg-surface-overlay font-medium sm:max-h-lightbox-height">
            {children}
            <div className="absolute top-md right-md">{closeButton}</div>
          </div>
        ) : (
          <>
            {children}
            <div className="absolute top-xs right-xs">{closeButton}</div>
          </>
        ))}
    </dialog>
  );
};

export default Modal;
