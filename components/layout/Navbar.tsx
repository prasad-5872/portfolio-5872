"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/content/site";
import { useTheme } from "./ThemeProvider";
import { Menu, X, Sun, Moon, Download, ArrowUpRight } from "lucide-react";

const NAV_LINKS = [
  { name: "About", href: "/#about" },
  { name: "How I Build", href: "/#how-i-build" },
  { name: "Skills", href: "/#skills" },
  { name: "Projects", href: "/#projects" },
  { name: "Experience", href: "/#experience" },
  { name: "Certifications", href: "/#achievements" },
  { name: "Education", href: "/#education" },
  { name: "Contact", href: "/#contact" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
        toggleBtnRef.current?.focus();
      }
    };

    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const resumeHref = siteConfig.resume.url
    ? siteConfig.resume.url
    : `mailto:${siteConfig.email}?subject=Resume%20Request%20-%20K.%20Penchala%20Prasad`;

  const resumeLabel = siteConfig.resume.url ? "Resume (PDF)" : "Resume on Request";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-200 ${
        scrolled
          ? "bg-bg-canvas/90 backdrop-blur-md border-b border-border-subtle shadow-sm"
          : "bg-bg-canvas/60 backdrop-blur-sm border-b border-transparent"
      }`}
    >
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo with Professional Avatar */}
          <Link
            href="/"
            className="flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded-md p-1"
            aria-label="K. Penchala Prasad - Home"
          >
            <div className="relative w-9 h-9 rounded-full overflow-hidden border-2 border-accent/60 group-hover:border-accent transition-colors shadow-sm">
              <Image
                src="/prasad-profile.jpg"
                alt="K. Penchala Prasad avatar"
                fill
                sizes="36px"
                className="object-cover"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-semibold text-sm sm:text-base text-text-primary tracking-tight group-hover:text-accent transition-colors">
                K. Penchala Prasad
              </span>
              <span className="font-mono text-[10px] text-text-muted hidden sm:inline-block">
                CS Student · MITS
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            className="hidden lg:flex items-center gap-1 xl:gap-2"
            aria-label="Primary navigation"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="px-3 py-1.5 text-xs xl:text-sm font-medium text-text-secondary hover:text-text-primary hover:bg-bg-subtle rounded-md transition-colors"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Right Action Cluster */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Theme Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
              className="w-10 h-10 rounded-xl flex items-center justify-center text-text-secondary hover:text-text-primary hover:bg-bg-subtle border border-border-subtle transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer"
            >
              {theme === "dark" ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-slate-700" />
              )}
            </button>

            {/* Resume Download Button */}
            <a
              href={resumeHref}
              download={siteConfig.resume.filename || "K_Penchala_Prasad_Resume.pdf"}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 text-xs font-mono font-medium rounded-xl bg-accent text-white hover:bg-accent-hover transition-all min-h-[40px] shadow-sm shadow-accent/20 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{resumeLabel}</span>
            </a>

            {/* Mobile Hamburger Button */}
            <button
              ref={toggleBtnRef}
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
              aria-label={isOpen ? "Close main menu" : "Open main menu"}
              className="lg:hidden w-11 h-11 rounded-xl flex items-center justify-center text-text-primary hover:bg-bg-subtle border border-border-subtle transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent cursor-pointer"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isOpen && (
        <div
          id="mobile-menu"
          ref={menuRef}
          role="dialog"
          aria-modal="true"
          aria-label="Navigation Menu"
          className="lg:hidden fixed inset-x-0 top-16 sm:top-20 bottom-0 bg-bg-canvas/98 backdrop-blur-xl border-b border-border-subtle p-6 flex flex-col justify-between overflow-y-auto animate-fadeIn z-50"
        >
          <nav className="flex flex-col gap-2 pt-2" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="px-4 py-3 text-base font-medium text-text-primary hover:bg-bg-subtle rounded-xl transition-colors border-b border-border-subtle/40 flex items-center justify-between"
              >
                <span>{link.name}</span>
                <span className="font-mono text-xs text-text-muted">→</span>
              </Link>
            ))}
          </nav>

          <div className="pt-6 border-t border-border-subtle flex flex-col gap-3">
            <a
              href={resumeHref}
              onClick={() => setIsOpen(false)}
              download={siteConfig.resume.filename || "K_Penchala_Prasad_Resume.pdf"}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-accent text-white text-sm font-medium hover:bg-accent-hover transition-colors shadow-md shadow-accent/20"
            >
              <Download className="w-4 h-4" />
              <span>{resumeLabel}</span>
            </a>

            <div className="flex items-center justify-between pt-2 px-1 text-xs text-text-muted font-mono">
              <span>MITS · B.Tech CSE</span>
              <span>Available for Opportunities</span>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
