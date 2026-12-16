"use client";

import React, { useState, useCallback, useEffect, useRef } from "react";
import BentoBox from "@/components/ui/BentoBox";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCircleChevronLeft,
  faCircleChevronRight,
  faCircleXmark,
} from "@fortawesome/free-solid-svg-icons";

const SWIPE_THRESHOLD_PX = 50;

const ArtCarousel = () => {
  const [images, setImages] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [index, setIndex] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const swipeStart = useRef<{ x: number; y: number } | null>(null);
  const didSwipe = useRef(false);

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
    setImageLoaded(false);
    setIndex((i) => (i + 1) % Math.max(1, images.length));
  }, [images.length]);

  const goPrev = useCallback(() => {
    setImageLoaded(false);
    setIndex((i) => (i - 1 + images.length) % Math.max(1, images.length));
  }, [images.length]);

  const onTouchStart = (e: React.TouchEvent) => {
    const touch = e.touches[0];
    swipeStart.current = { x: touch.clientX, y: touch.clientY };
    didSwipe.current = false;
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

    didSwipe.current = true;
    if (dx < 0) {
      goNext();
    } else {
      goPrev();
    }
  };

  const openModal = () => {
    if (didSwipe.current) {
      didSwipe.current = false;
      return;
    }
    setModalOpen(true);
    setImageLoaded(false);
  };

  useEffect(() => {
    if (!modalOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setModalOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [modalOpen]);

  if (loading) {
    return (
      <BentoBox
        title="Art"
        className="min-h-[200px] items-center justify-center"
      >
        <p className="text-label text-ink-subtle">Loading...</p>
      </BentoBox>
    );
  }

  if (images.length === 0) {
    return (
      <BentoBox
        title="Art"
        className="min-h-[200px] items-center justify-center"
      >
        <p className="text-label text-ink-subtle">No images in /images/art</p>
      </BentoBox>
    );
  }

  const currentSrc = images[index];

  return (
    <>
      <BentoBox
        title="Art"
        className="flex-col gap-md h-full lg:[&>div:last-child]:flex lg:[&>div:last-child]:flex-1 lg:[&>div:last-child]:min-h-0 lg:[&>div:last-child]:flex-col"
      >
        <div className="relative w-full lg:flex-1 lg:min-h-0 flex flex-col">
          <div
            className="relative rounded-[10px] w-full overflow-hidden cursor-pointer touch-pan-y lg:flex-1 lg:min-h-0"
            onClick={openModal}
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            <Image
              src={currentSrc}
              alt={`Art ${index + 1}`}
              width={1200}
              height={1200}
              className="w-full h-auto max-h-[45vh] lg:w-full lg:h-full lg:max-h-none object-contain"
              sizes="(max-width: 430px) 100vw, 430px"
            />
          </div>
          {images.length > 1 && (
            <>
              <button
                type="button"
                onClick={goPrev}
                className="hidden lg:flex cursor-pointer absolute left-xs top-1/2 -translate-y-1/2 z-10 items-center justify-center text-ink-muted hover:text-ink transition-colors"
                aria-label="Previous"
              >
                <FontAwesomeIcon icon={faCircleChevronLeft} className="text-icon-sm" />
              </button>
              <button
                type="button"
                onClick={goNext}
                className="hidden lg:flex cursor-pointer absolute right-xs top-1/2 -translate-y-1/2 z-10 items-center justify-center text-ink-muted hover:text-ink transition-colors"
                aria-label="Next"
              >
                <FontAwesomeIcon icon={faCircleChevronRight} className="text-icon-sm" />
              </button>
              <div className="absolute bottom-xs left-1/2 -translate-x-1/2 z-10 flex gap-1.5">
                {images.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setIndex(i)}
                    className={`w-2 h-2 rounded-full transition-colors cursor-pointer ${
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

      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-scrim"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="relative max-w-[90vw] max-h-[90vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {!imageLoaded && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={currentSrc}
                alt=""
                aria-hidden
                className="absolute inset-0 w-full h-full object-contain blur-sm scale-110"
              />
            )}
            <Image
              src={currentSrc}
              alt={`Art ${index + 1}`}
              width={1200}
              height={1200}
              className={`object-contain max-h-[90vh] w-auto transition-opacity duration-300 ${imageLoaded ? "opacity-100" : "opacity-0"}`}
              onLoad={() => setImageLoaded(true)}
            />
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="hover:cursor-pointer absolute top-xs right-xs flex items-center justify-center text-ink-muted hover:text-ink transition-colors"
              aria-label="Close"
            >
              <FontAwesomeIcon icon={faCircleXmark} className="text-icon-sm" />
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default ArtCarousel;
