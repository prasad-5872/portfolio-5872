"use client";

import React, { useState } from "react";
import Image from "next/image";
import { achievementsData, AchievementItem } from "@/content/achievements";
import { siteConfig } from "@/content/site";
import { Section } from "@/ui/Section";
import { Reveal } from "@/ui/Reveal";
import { Card } from "@/ui/Card";
import { Tag } from "@/ui/Tag";
import { Button } from "@/ui/Button";
import {
  Award,
  ArrowUpRight,
  Linkedin,
  Calendar,
  Building,
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  Filter,
  CheckCircle2,
} from "lucide-react";

const CATEGORIES = [
  "All",
  "Technical Certification",
  "Academic Course (NPTEL)",
  "Internship & Industry",
  "Symposium & Hackathon",
] as const;

export function Achievements() {
  const [activeFilter, setActiveFilter] = useState<string>("All");
  const [selectedCert, setSelectedCert] = useState<AchievementItem | null>(null);

  const filteredItems =
    activeFilter === "All"
      ? achievementsData
      : achievementsData.filter((item) => item.category === activeFilter);

  const selectedIndex = selectedCert
    ? filteredItems.findIndex((item) => item.id === selectedCert.id)
    : -1;

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedIndex > 0) {
      setSelectedCert(filteredItems[selectedIndex - 1]);
    } else {
      setSelectedCert(filteredItems[filteredItems.length - 1]);
    }
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedIndex < filteredItems.length - 1) {
      setSelectedCert(filteredItems[selectedIndex + 1]);
    } else {
      setSelectedCert(filteredItems[0]);
    }
  };

  return (
    <Section
      id="achievements"
      eyebrow="07 · Credentials & Verified Certifications"
      title="Certifications & Achievements"
      description="12 verified industry and academic credentials across software engineering, computer science fundamentals, NPTEL IIT courses, and data competencies."
    >
      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center gap-2 mb-8 pb-2 border-b border-border-subtle">
        <div className="flex items-center gap-1.5 font-mono text-xs text-text-muted mr-2">
          <Filter className="w-3.5 h-3.5 text-accent" />
          <span>Filter:</span>
        </div>
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setActiveFilter(cat)}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
              activeFilter === cat
                ? "bg-accent text-white font-medium shadow-sm"
                : "bg-bg-elevated text-text-secondary hover:text-text-primary hover:bg-bg-subtle border border-border-subtle"
            }`}
          >
            {cat} {cat === "All" ? `(${achievementsData.length})` : ""}
          </button>
        ))}
      </div>

      {/* Grid of Verified Certificate Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredItems.map((item, idx) => (
          <Reveal key={item.id} delay={0.04 * (idx + 1)}>
            <Card
              hoverEffect
              className="h-full flex flex-col justify-between p-5 group cursor-pointer border-border-subtle hover:border-accent transition-all relative overflow-hidden"
            >
              <div
                onClick={() => item.image && setSelectedCert(item)}
                className="space-y-3.5"
              >
                {/* Certificate Preview Image (Thumbnail) */}
                {item.image && (
                  <div className="relative aspect-[16/11] rounded-lg bg-bg-elevated overflow-hidden border border-border-subtle group-hover:border-accent/40 transition-colors">
                    <Image
                      src={item.image}
                      alt={`Certificate for ${item.title}`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                      <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/70 backdrop-blur-sm text-xs font-mono font-medium">
                        <Maximize2 className="w-3.5 h-3.5 text-accent" />
                        <span>Inspect Certificate</span>
                      </span>
                    </div>

                    {/* Grade or Score Badge */}
                    {(item.grade || item.score) && (
                      <div className="absolute top-2 right-2">
                        <span className="font-mono text-[10px] font-bold px-2 py-0.5 rounded-md bg-accent text-white shadow-sm">
                          {item.grade ? item.grade : `Score: ${item.score}`}
                        </span>
                      </div>
                    )}
                  </div>
                )}

                {/* Meta details */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-mono text-text-muted">
                    <span className="text-accent text-[11px] font-medium truncate max-w-[70%]">
                      {item.category}
                    </span>
                    {item.date && (
                      <span className="flex items-center gap-1 text-[11px]">
                        <Calendar className="w-3 h-3" />
                        {item.date}
                      </span>
                    )}
                  </div>

                  <h3 className="font-display font-bold text-base text-text-primary group-hover:text-accent transition-colors leading-snug line-clamp-2">
                    {item.title}
                  </h3>

                  <div className="flex items-center gap-1.5 text-xs text-text-secondary font-medium">
                    <Building className="w-3.5 h-3.5 text-accent shrink-0" />
                    <span className="line-clamp-1">{item.issuer}</span>
                  </div>

                  <p className="text-xs text-text-muted leading-relaxed line-clamp-3 pt-1">
                    {item.description}
                  </p>
                </div>
              </div>

              {/* Bottom Card Footer */}
              <div className="mt-4 pt-3 border-t border-border-subtle flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => item.image && setSelectedCert(item)}
                  className="inline-flex items-center gap-1 text-xs font-mono text-accent hover:underline cursor-pointer"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Verified Credential</span>
                </button>

                {item.image && (
                  <button
                    type="button"
                    onClick={() => setSelectedCert(item)}
                    aria-label={`View full certificate for ${item.title}`}
                    className="p-1 rounded text-text-muted hover:text-accent transition-colors cursor-pointer"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </Card>
          </Reveal>
        ))}
      </div>

      {/* LinkedIn Verification Callout Banner */}
      <Reveal delay={0.2}>
        <div className="mt-12 p-6 rounded-2xl bg-bg-surface border border-border-strong flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="space-y-1 text-center sm:text-left">
            <h4 className="font-display font-bold text-base text-text-primary flex items-center justify-center sm:justify-start gap-2">
              <Linkedin className="w-4 h-4 text-accent" />
              <span>Full Credential Network on LinkedIn</span>
            </h4>
            <p className="text-xs text-text-secondary max-w-xl">
              All certificates and licenses are also published and verifiable with issuing organizations on K. Penchala Prasad&apos;s verified LinkedIn profile.
            </p>
          </div>
          <Button
            href={siteConfig.links.linkedin}
            external
            variant="secondary"
            size="md"
            icon={<ArrowUpRight className="w-4 h-4" />}
            iconPosition="right"
            className="shrink-0"
          >
            Open LinkedIn Certifications
          </Button>
        </div>
      </Reveal>

      {/* Accessible Full-Screen Modal Lightbox for Certificates */}
      {selectedCert && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Certificate: ${selectedCert.title}`}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex flex-col justify-between p-4 sm:p-6 animate-fadeIn"
          onClick={() => setSelectedCert(null)}
        >
          {/* Top Modal Bar */}
          <div
            className="flex items-center justify-between text-white z-10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="space-y-0.5 max-w-xl">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs text-accent bg-accent/20 px-2 py-0.5 rounded">
                  {selectedCert.category}
                </span>
                {selectedCert.grade && (
                  <span className="font-mono text-xs text-white/80 bg-white/10 px-2 py-0.5 rounded">
                    {selectedCert.grade}
                  </span>
                )}
              </div>
              <h4 className="font-display font-semibold text-base sm:text-lg text-white">
                {selectedCert.title}
              </h4>
              <p className="font-mono text-xs text-white/70">
                Issued by: {selectedCert.issuer} {selectedCert.date ? `· ${selectedCert.date}` : ""}
              </p>
            </div>

            <button
              type="button"
              onClick={() => setSelectedCert(null)}
              aria-label="Close certificate preview"
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Certificate Image Viewport */}
          <div
            className="relative flex-1 flex items-center justify-center my-4 overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous certificate"
              className="absolute left-2 sm:left-4 z-10 w-11 h-11 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center border border-white/20 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <div className="relative max-w-4xl max-h-[72vh] w-full h-full flex items-center justify-center px-4">
              {selectedCert.image && (
                <div className="relative w-full h-full max-h-[72vh] rounded-xl overflow-hidden shadow-2xl border border-white/20">
                  <Image
                    src={selectedCert.image}
                    alt={selectedCert.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 1200px"
                    className="object-contain"
                  />
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next certificate"
              className="absolute right-2 sm:right-4 z-10 w-11 h-11 rounded-full bg-black/60 hover:bg-black/80 text-white flex items-center justify-center border border-white/20 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* Modal Footer Description */}
          <div
            className="max-w-3xl mx-auto text-center text-white/90 text-xs sm:text-sm bg-black/70 px-6 py-3 rounded-xl border border-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            <p>{selectedCert.description}</p>
          </div>
        </div>
      )}
    </Section>
  );
}
