"use client";

import React, { useState, useCallback, useEffect, useRef } from "react";
import BentoBox from "@/components/ui/BentoBox";
import IconButton from "@/components/ui/IconButton";
import Lightbox from "@/components/ui/Lightbox";
import Image from "next/image";
import {
  faCircleChevronLeft,
  faCircleChevronRight,
} from "@fortawesome/free-solid-svg-icons";

const SWIPE_THRESHOLD_PX = 50;

/** What each file in /images/art shows. Add a line here with every new artwork. */
const ART_ALT: Record<string, string> = {
  "balance.webp": "Poster reading “balance” over blocks of glowing blue on black",
  "escapeghost.webp": "Poster reading “escape” under a black and white drawing of an open laptop",
  "eternal.webp":
    "Poster reading “this night is eternal” between two mirrored city skylines at night",
  "restart.webp": "Mirrored silver chrome shape, like a pair of wings, on black",
};

const ArtCarousel = () => {
  const [images, setImages] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [index, setIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const artworkRef = useRef<HTMLButtonElement>(null);
  const swipeStart = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    fetch("/api/art")
      .then((res) => res.json())
      .then((data) => {
        setImages(data.images ?? []);
        setLoading(false);
      })
      .catch(() => {
        setImages([]);
        setLoading(false);
      });
  }, []);

  const goNext = useCallback(() => {
    setIndex((i) => (i + 1) % Math.max(1, images.length));
  }, [images.length]);

  const goPrev = useCallback(() => {
    setIndex((i) => (i - 1 + images.length) % Math.max(1, images.length));
  }, [images.length]);

  const onTouchStart = (e: React.TouchEvent) => {
    const touch = e.touches[0];
    swipeStart.current = { x: touch.clientX, y: touch.clientY };
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    if (!swipeStart.current || images.length < 2) {
      swipeStart.current = null;
      return;
    }

    const touch = e.changedTouches[0];
    const dx = touch.clientX - swipeStart.current.x;
    const dy = touch.clientY - swipeStart.current.y;
    swipeStart.current = null;

    if (Math.abs(dx) < SWIPE_THRESHOLD_PX || Math.abs(dx) <= Math.abs(dy)) {
      return;
    }

    // Keeps the swipe from also clicking the artwork, which would open it.
    if (e.cancelable) e.preventDefault();
    if (dx < 0) {
      goNext();
    } else {
      goPrev();
    }
  };

  if (loading) {
    return (
      <BentoBox
        title="Art"
        className="min-h-50 items-center justify-center"
      >
        <p className="text-label text-ink-subtle">Loading...</p>
      </BentoBox>
    );
  }

  if (images.length === 0) {
    return (
      <BentoBox
        title="Art"
        className="min-h-50 items-center justify-center"
      >
        <p className="text-label text-ink-subtle">No images in /images/art</p>
      </BentoBox>
    );
  }

  const currentSrc = images[index];
  const currentAlt = ART_ALT[currentSrc.split("/").pop() ?? ""] ?? `Artwork ${index + 1}`;

  return (
    <>
      <BentoBox title="Art" fill className="gap-md h-full">
        <div className="relative w-full lg:flex-1 lg:min-h-0 flex flex-col">
          <button
            ref={artworkRef}
            type="button"
            aria-label={`Enlarge ${currentAlt}`}
            aria-haspopup="dialog"
            className="relative rounded-media w-full overflow-hidden cursor-pointer touch-pan-y lg:flex-1 lg:min-h-0 focus-ring"
            onClick={() => setLightboxOpen(true)}
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            <Image
              src={currentSrc}
              alt={currentAlt}
              width={1200}
              height={1200}
              className="w-full h-auto max-h-artwork-height lg:w-full lg:h-full lg:max-h-none object-contain"
              sizes="(max-width: 430px) 100vw, 430px"
            />
          </button>
          {images.length > 1 && (
            <>
              <div className="hidden lg:block absolute left-xs top-1/2 -translate-y-1/2 z-10">
                <IconButton icon={faCircleChevronLeft} label="Previous" onClick={goPrev} />
              </div>
              <div className="hidden lg:block absolute right-xs top-1/2 -translate-y-1/2 z-10">
                <IconButton icon={faCircleChevronRight} label="Next" onClick={goNext} />
              </div>
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 z-10 flex gap-xs">
                {images.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setIndex(i)}
                    // A 24px target around an 8px dot: the fill stops at the padding.
                    className={`size-md p-xs bg-clip-content rounded-full transition-colors cursor-pointer focus-ring ${
                      i === index ? "bg-ink" : "bg-ink-subtle hover:bg-ink-muted"
                    }`}
                    aria-label={`Go to image ${i + 1}`}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </BentoBox>

      <Lightbox
        open={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        openerRef={artworkRef}
        src={currentSrc}
        alt={currentAlt}
      />
    </>
  );
};

export default ArtCarousel;
