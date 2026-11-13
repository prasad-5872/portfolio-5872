"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { ProjectScreenshot } from "@/content/projects/food-delivery-management-system";
import { X, ChevronLeft, ChevronRight, Image as ImageIcon } from "lucide-react";

interface LightboxProps {
  screenshot: ProjectScreenshot;
  hasRealImage: boolean;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  currentIndex: number;
  totalCount: number;
}

export function Lightbox({
  screenshot,
  hasRealImage,
  onClose,
  onPrev,
  onNext,
  currentIndex,
  totalCount,
}: LightboxProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowLeft") {
        onPrev();
      } else if (e.key === "ArrowRight") {
        onNext();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose, onPrev, onNext]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Preview: ${screenshot.title}`}
      className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex flex-col justify-between p-4 sm:p-6 animate-fadeIn"
      onClick={onClose}
    >
      {/* Top Header Bar */}
      <div
        className="flex items-center justify-between text-white z-10"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="space-y-0.5">
          <span className="font-mono text-xs text-white/60">
            Screenshot {currentIndex + 1} of {totalCount}
          </span>
          <h4 className="font-display font-semibold text-base sm:text-lg">
            {screenshot.title}
          </h4>
        </div>

        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close image preview"
          className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Main Image Stage */}
      <div
        className="relative flex-1 flex items-center justify-center my-4 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Navigation Buttons */}
        <button
          type="button"
          onClick={onPrev}
          aria-label="Previous screenshot"
          className="absolute left-2 sm:left-4 z-10 w-11 h-11 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center border border-white/20 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        <div className="max-w-5xl max-h-[70vh] w-full h-full flex items-center justify-center px-4">
          {hasRealImage ? (
            <div className="relative w-full h-full max-h-[70vh]">
              <Image
                src={`/projects/fdms/${screenshot.filename}`}
                alt={screenshot.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 1200px"
                className="object-contain rounded-lg shadow-2xl"
              />
            </div>
          ) : (
            <div className="w-full max-w-2xl h-80 rounded-2xl border-2 border-dashed border-white/20 bg-white/5 flex flex-col items-center justify-center p-8 text-center space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center text-accent">
                <ImageIcon className="w-8 h-8" />
              </div>
              <div className="space-y-1">
                <p className="font-display font-bold text-lg text-white">
                  {screenshot.title}
                </p>
                <p className="font-mono text-xs text-white/60">
                  Target asset: /projects/fdms/{screenshot.filename}
                </p>
              </div>
              <p className="text-xs text-white/70 max-w-md">
                Placeholder frame ready. Place screenshot image in <code className="text-accent">public/projects/fdms/{screenshot.filename}</code> to display automatically.
              </p>
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={onNext}
          aria-label="Next screenshot"
          className="absolute right-2 sm:right-4 z-10 w-11 h-11 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center border border-white/20 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>

      {/* Caption Footer */}
      <div
        className="max-w-3xl mx-auto text-center text-white/80 text-xs sm:text-sm bg-black/60 px-6 py-3 rounded-xl border border-white/10"
        onClick={(e) => e.stopPropagation()}
      >
        <p>{screenshot.caption}</p>
      </div>
    </div>
  );
}
