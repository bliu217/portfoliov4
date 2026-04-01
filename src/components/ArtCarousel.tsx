"use client";

import React, { useState, useCallback, useEffect } from "react";
import BentoBox from "./BentoBox";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCircleChevronLeft,
  faCircleChevronRight,
  faCircleXmark,
} from "@fortawesome/free-solid-svg-icons";

const ArtCarousel = () => {
  const [images, setImages] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [index, setIndex] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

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
        <p className="text-sm opacity-50">Loading...</p>
      </BentoBox>
    );
  }

  if (images.length === 0) {
    return (
      <BentoBox
        title="Art"
        className="min-h-[200px] items-center justify-center"
      >
        <p className="text-sm opacity-50">No images in /images/art</p>
      </BentoBox>
    );
  }

  const currentSrc = images[index];

  return (
    <>
      <BentoBox
        title="Art"
        className="flex-col gap-6 h-full lg:[&>div:last-child]:flex lg:[&>div:last-child]:flex-1 lg:[&>div:last-child]:min-h-0 lg:[&>div:last-child]:flex-col"
      >
        <div className="relative w-full lg:flex-1 lg:min-h-0 flex flex-col">
          <div
            className="relative rounded-[10px] w-full overflow-hidden cursor-pointer lg:flex-1 lg:min-h-0"
            onClick={() => {
              setModalOpen(true);
              setImageLoaded(false);
            }}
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
                className="cursor-pointer absolute left-2 top-1/2 -translate-y-1/2 z-10 flex items-center justify-center text-white/70 hover:text-white transition-colors"
                aria-label="Previous"
              >
                <FontAwesomeIcon icon={faCircleChevronLeft} size="lg" />
              </button>
              <button
                type="button"
                onClick={goNext}
                className="cursor-pointer absolute right-2 top-1/2 -translate-y-1/2 z-10 flex items-center justify-center text-white/70 hover:text-white transition-colors"
                aria-label="Next"
              >
                <FontAwesomeIcon icon={faCircleChevronRight} size="lg" />
              </button>
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 z-10 flex gap-1.5">
                {images.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setIndex(i)}
                    className={`w-2 h-2 rounded-full transition-colors cursor-pointer ${
                      i === index ? "bg-white" : "bg-white/40 hover:bg-white/60"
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80"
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
              className="hover:cursor-pointer absolute top-2 right-2 flex items-center justify-center text-white/70 hover:text-white transition-colors"
              aria-label="Close"
            >
              <FontAwesomeIcon icon={faCircleXmark} size="lg" />
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default ArtCarousel;
