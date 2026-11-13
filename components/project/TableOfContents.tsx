"use client";

import React, { useState, useEffect } from "react";
import { ListFilter, ChevronDown } from "lucide-react";

export interface TOCItem {
  id: string;
  number: string;
  label: string;
}

export const CASE_STUDY_SECTIONS: TOCItem[] = [
  { id: "overview", number: "01", label: "Overview" },
  { id: "the-problem", number: "02", label: "The Problem" },
  { id: "the-solution", number: "03", label: "The Solution" },
  { id: "my-role", number: "04", label: "My Role" },
  { id: "architecture", number: "05", label: "Architecture" },
  { id: "features", number: "06", label: "Features" },
  { id: "development", number: "07", label: "Development" },
  { id: "technical-challenges", number: "08", label: "Technical Challenges" },
  { id: "screenshots", number: "09", label: "Screenshots" },
  { id: "results", number: "10", label: "Results" },
  { id: "what-i-learned", number: "11", label: "What I Learned" },
  { id: "future-improvements", number: "12", label: "Future Improvements" },
];

export function TableOfContents() {
  const [activeId, setActiveId] = useState<string>("overview");
  const [isOpenMobile, setIsOpenMobile] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;

      for (let i = CASE_STUDY_SECTIONS.length - 1; i >= 0; i--) {
        const item = CASE_STUDY_SECTIONS[i];
        const el = document.getElementById(item.id);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveId(item.id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Mobile Collapsible TOC */}
      <div className="lg:hidden sticky top-16 sm:top-20 z-30 mb-8 bg-bg-canvas/95 backdrop-blur-md border border-border-strong rounded-xl p-3 shadow-sm">
        <button
          type="button"
          onClick={() => setIsOpenMobile(!isOpenMobile)}
          aria-expanded={isOpenMobile}
          className="w-full flex items-center justify-between font-mono text-xs text-text-primary px-1 py-1"
        >
          <div className="flex items-center gap-2 font-medium">
            <ListFilter className="w-4 h-4 text-accent" />
            <span>Table of Contents</span>
          </div>
          <ChevronDown
            className={`w-4 h-4 text-text-muted transition-transform duration-200 ${
              isOpenMobile ? "rotate-180" : ""
            }`}
          />
        </button>

        {isOpenMobile && (
          <nav className="mt-3 pt-3 border-t border-border-subtle max-h-60 overflow-y-auto space-y-1">
            {CASE_STUDY_SECTIONS.map((sec) => (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                onClick={() => setIsOpenMobile(false)}
                className={`flex items-center gap-2.5 px-2.5 py-1.5 text-xs font-mono rounded transition-colors ${
                  activeId === sec.id
                    ? "bg-accent-subtle text-accent font-semibold"
                    : "text-text-secondary hover:text-text-primary hover:bg-bg-subtle"
                }`}
              >
                <span className="opacity-60">{sec.number}</span>
                <span>{sec.label}</span>
              </a>
            ))}
          </nav>
        )}
      </div>

      {/* Desktop Sticky Sidebar TOC */}
      <nav
        aria-label="Case study section table of contents"
        className="hidden lg:block sticky top-28 space-y-1 p-4 rounded-2xl bg-bg-surface border border-border-subtle"
      >
        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-text-muted pb-3 mb-2 border-b border-border-subtle font-semibold">
          <ListFilter className="w-3.5 h-3.5 text-accent" />
          <span>Case Study Sections</span>
        </div>

        <ul className="space-y-1">
          {CASE_STUDY_SECTIONS.map((sec) => {
            const isActive = activeId === sec.id;
            return (
              <li key={sec.id}>
                <a
                  href={`#${sec.id}`}
                  className={`flex items-center gap-2.5 px-3 py-1.5 text-xs font-mono rounded-lg transition-all ${
                    isActive
                      ? "bg-accent-subtle text-accent font-semibold border-l-2 border-accent"
                      : "text-text-secondary hover:text-text-primary hover:bg-bg-subtle"
                  }`}
                >
                  <span className="text-[11px] opacity-60 shrink-0">
                    {sec.number}
                  </span>
                  <span className="truncate">{sec.label}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
