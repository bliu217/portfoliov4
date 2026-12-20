"use client";

import { useState, type RefObject } from "react";
import Image from "next/image";
import Modal from "@/components/ui/Modal";

/**
 * One image, enlarged over the Scrim in a `media` Modal (DESIGN.md "Lightbox").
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

const Lightbox = ({ open, onClose, openerRef, src, alt }: LightboxProps) => (
  <Modal variant="media" open={open} onClose={onClose} openerRef={openerRef} label={alt}>
    <FadeInImage src={src} alt={alt} />
  </Modal>
);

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
