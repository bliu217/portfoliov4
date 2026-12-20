"use client";

import { useEffect, useRef, useState, type MouseEvent, type RefObject } from "react";
import Image from "next/image";
import { faCircleXmark } from "@fortawesome/free-solid-svg-icons";
import IconButton from "@/components/ui/IconButton";

/**
 * One image, enlarged over the Scrim in a modal dialog (DESIGN.md "Lightbox").
 * No variants. Keep it rendered and toggle `open`: closing it, rather than
 * unmounting it, is what hands the focus back to the opener.
 */
export interface LightboxProps {
  open: boolean;
  /** Called once it has closed, by Escape, a scrim click or the Close button. Set `open` to false. */
  onClose: () => void;
  /** The control that opens it, which gets the focus back once it has closed. */
  openerRef: RefObject<HTMLElement | null>;
  src: string;
  /** The image's alt text, and the dialog's accessible name. */
  alt: string;
}

const Lightbox = ({ open, onClose, openerRef, src, alt }: LightboxProps) => {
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
    // A modal dialog makes the page behind it inert, but Tab can still leave for
    // the browser's own controls. Close is the only control to stop at, so every
    // Tab goes there. Listens on the document because a click on the image takes
    // the focus, and with it the key presses, out of the dialog.
    const trapTab = (e: KeyboardEvent) => {
      // The browser closes the dialog before React hears of it and cleans this up.
      if (e.key !== "Tab" || !dialog.open) return;
      e.preventDefault();
      closeRef.current?.focus();
    };
    document.addEventListener("keydown", trapTab);
    return () => {
      document.removeEventListener("keydown", trapTab);
      dialog.close();
    };
  }, [open, openerRef]);

  // Every way out closes the dialog itself, which then reports it to `onClose`.
  const close = () => dialogRef.current?.close();

  // The content covers the dialog's box, so the mouse is on the dialog itself
  // only when it is on its backdrop.
  const isOnScrim = (e: MouseEvent) => e.target === e.currentTarget;

  return (
    <dialog
      ref={dialogRef}
      aria-label={alt}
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
      // No display utility here: it would show the dialog while it is closed.
      className="m-auto max-w-lightbox-width max-h-lightbox-height overflow-visible bg-transparent backdrop:bg-scrim"
    >
      {open && (
        <>
          <FadeInImage src={src} alt={alt} />
          <div className="absolute top-xs right-xs">
            <IconButton ref={closeRef} icon={faCircleXmark} label="Close" onClick={close} />
          </div>
        </>
      )}
    </dialog>
  );
};

/** The image, faded in over a blurred copy of itself once it has loaded. */
const FadeInImage = ({ src, alt }: { src: string; alt: string }) => {
  const [loaded, setLoaded] = useState(false);
  return (
    <>
      {!loaded && (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt=""
          aria-hidden
          className="max-h-lightbox-height w-auto object-contain blur-sm scale-110"
        />
      )}
      {/* The size to request. Once loaded, the image's own shape wins. Until then
          it has none, so it lies over the blurred copy, which sizes the dialog. */}
      <Image
        src={src}
        alt={alt}
        width={1200}
        height={1200}
        className={`object-contain max-h-lightbox-height transition-opacity duration-base ${loaded ? "w-auto opacity-100" : "absolute inset-0 size-full opacity-0"}`}
        onLoad={() => setLoaded(true)}
      />
    </>
  );
};

export default Lightbox;
