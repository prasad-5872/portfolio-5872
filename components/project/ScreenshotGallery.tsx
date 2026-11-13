"use client";

import React, { useState } from "react";
import Image from "next/image";
import { ProjectScreenshot } from "@/content/projects/food-delivery-management-system";
import { Lightbox } from "./Lightbox";
import { Maximize2, Image as ImageIcon } from "lucide-react";

interface ScreenshotGalleryProps {
  screenshots: ProjectScreenshot[];
}

export function ScreenshotGallery({ screenshots }: ScreenshotGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [imageErrors, setImageErrors] = useState<Record<string, boolean>>({});

  const handleImageError = (id: string) => {
    setImageErrors((prev) => ({ ...prev, [id]: true }));
  };

  const handlePrev = () => {
    if (selectedIndex !== null) {
      setSelectedIndex((selectedIndex - 1 + screenshots.length) % screenshots.length);
    }
  };

  const handleNext = () => {
    if (selectedIndex !== null) {
      setSelectedIndex((selectedIndex + 1) % screenshots.length);
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {screenshots.map((s, idx) => {
          const isMissing = imageErrors[s.id];

          return (
            <div
              key={s.id}
              role="button"
              tabIndex={0}
              onClick={() => setSelectedIndex(idx)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedIndex(idx);
                }
              }}
              aria-label={`View ${s.title}`}
              className="group rounded-xl bg-bg-surface border border-border-subtle hover:border-accent overflow-hidden transition-all cursor-pointer flex flex-col justify-between focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              {/* Media Container */}
              <div className="relative aspect-[16/10] bg-bg-elevated overflow-hidden flex items-center justify-center">
                {!isMissing ? (
                  <>
                    <Image
                      src={`/projects/fdms/${s.filename}`}
                      alt={s.alt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 300px"
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                      onError={() => handleImageError(s.id)}
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                      <Maximize2 className="w-5 h-5" />
                    </div>
                  </>
                ) : (
                  /* Clean Labeled Placeholder Frame */
                  <div className="w-full h-full p-4 flex flex-col items-center justify-center text-center space-y-2 border-dashed border border-border-strong/70 bg-bg-elevated/80 group-hover:bg-bg-subtle transition-colors">
                    <ImageIcon className="w-6 h-6 text-accent/70 group-hover:text-accent transition-colors" />
                    <div>
                      <p className="font-display font-semibold text-xs text-text-primary">
                        {s.title}
                      </p>
                      <p className="font-mono text-[10px] text-text-muted mt-0.5 truncate max-w-[200px]">
                        fdms/{s.filename}
                      </p>
                    </div>
                    <span className="font-mono text-[9px] text-accent/80 uppercase tracking-wider px-2 py-0.5 rounded bg-accent-subtle">
                      Placeholder Frame
                    </span>
                  </div>
                )}
              </div>

              {/* Caption Block */}
              <div className="p-3.5 space-y-1 bg-bg-surface border-t border-border-subtle">
                <h5 className="font-display font-semibold text-xs sm:text-sm text-text-primary group-hover:text-accent transition-colors line-clamp-1">
                  {s.title}
                </h5>
                <p className="text-[11px] text-text-muted line-clamp-2 leading-relaxed">
                  {s.caption}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* Lightbox Modal */}
      {selectedIndex !== null && (
        <Lightbox
          screenshot={screenshots[selectedIndex]}
          hasRealImage={!imageErrors[screenshots[selectedIndex].id]}
          onClose={() => setSelectedIndex(null)}
          onPrev={handlePrev}
          onNext={handleNext}
          currentIndex={selectedIndex}
          totalCount={screenshots.length}
        />
      )}
    </div>
  );
}
