"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { siteConfig } from "@/content/site";
import { Button } from "@/ui/Button";
import { Reveal } from "@/ui/Reveal";
import { Github, Linkedin, Mail, ArrowDown, Download, Terminal, Sparkles, MapPin, CheckCircle } from "lucide-react";

export function Hero() {
  const [terminalIndex, setTerminalIndex] = useState(0);

  const skillsList = [
    { lang: "C", domain: "Procedural Logic & Systems" },
    { lang: "Java", domain: "Object-Oriented Development" },
    { lang: "Python", domain: "Scripting & Data Analytics" },
    { lang: "DSA", domain: "Algorithms & Problem Solving" },
    { lang: "Spring Boot", domain: "Backend Architecture" },
    { lang: "MySQL", domain: "Relational Database Storage" },
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setTerminalIndex((prev) => (prev + 1) % skillsList.length);
    }, 2500);
    return () => clearInterval(timer);
  }, [skillsList.length]);

  const resumeHref = siteConfig.resume.url
    ? siteConfig.resume.url
    : `mailto:${siteConfig.email}?subject=Resume%20Request%20-%20K.%20Penchala%20Prasad`;

  const resumeLabel = siteConfig.resume.url ? "Download Resume (PDF)" : "Resume on Request";

  return (
    <section className="relative pt-24 pb-16 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28 overflow-hidden">
      {/* Background Subtle Technical Grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03] dark:opacity-[0.07]"
        style={{
          backgroundImage: `radial-gradient(currentColor 1px, transparent 1px)`,
          backgroundSize: "24px 24px",
        }}
        aria-hidden="true"
      />

      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Main Content Column */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8">
            <Reveal delay={0.05}>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent-subtle border border-accent/20 text-accent text-xs font-mono font-medium">
                <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                <span>{siteConfig.subtitle}</span>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <h1 className="font-display font-extrabold tracking-tight text-3xl sm:text-5xl md:text-6xl text-text-primary leading-[1.12]">
                <span className="block text-text-muted text-lg sm:text-xl md:text-2xl font-mono font-normal uppercase tracking-wider mb-2">
                  {siteConfig.name}
                </span>
                {siteConfig.headline}
              </h1>
            </Reveal>

            <Reveal delay={0.15}>
              <p className="text-base sm:text-lg md:text-xl text-text-secondary leading-relaxed max-w-2xl font-normal">
                {siteConfig.supportingLine}
              </p>
            </Reveal>

            {/* Call to Actions & Social Links */}
            <Reveal delay={0.2}>
              <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-2">
                <Button
                  href="#projects"
                  size="lg"
                  icon={<ArrowDown className="w-4 h-4" />}
                  iconPosition="right"
                >
                  Explore My Work
                </Button>

                <Button
                  href={resumeHref}
                  variant="secondary"
                  size="lg"
                  download={siteConfig.resume.filename || "K_Penchala_Prasad_Resume.pdf"}
                  icon={<Download className="w-4 h-4 text-accent" />}
                >
                  {resumeLabel}
                </Button>

                {/* Social Icon Cluster */}
                <div className="flex items-center gap-2 sm:ml-2">
                  <a
                    href={siteConfig.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub profile"
                    className="w-11 h-11 rounded-xl flex items-center justify-center text-text-secondary hover:text-text-primary hover:bg-bg-subtle border border-border-subtle transition-all hover:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                  <a
                    href={siteConfig.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn profile"
                    className="w-11 h-11 rounded-xl flex items-center justify-center text-text-secondary hover:text-text-primary hover:bg-bg-subtle border border-border-subtle transition-all hover:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <Linkedin className="w-5 h-5" />
                  </a>
                  <a
                    href={siteConfig.links.email}
                    aria-label="Send Email"
                    className="w-11 h-11 rounded-xl flex items-center justify-center text-text-secondary hover:text-text-primary hover:bg-bg-subtle border border-border-subtle transition-all hover:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <Mail className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </Reveal>

            {/* University Tag */}
            <Reveal delay={0.25}>
              <div className="pt-2 flex items-center gap-2 font-mono text-xs text-text-muted">
                <span>Institution:</span>
                <span className="text-text-secondary font-medium">
                  {siteConfig.university}
                </span>
              </div>
            </Reveal>
          </div>

          {/* Right Column: Professional Portrait & Live Terminal Badge */}
          <div className="lg:col-span-5 space-y-4">
            <Reveal delay={0.2} yOffset={25}>
              <div className="relative group">
                {/* Outer Ambient Glow Effect */}
                <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-accent/30 via-accent/10 to-transparent blur-xl opacity-70 group-hover:opacity-100 transition-opacity" />

                {/* Professional Photo Card */}
                <div className="relative rounded-3xl bg-bg-surface border-2 border-border-strong overflow-hidden shadow-2xl p-3 sm:p-4">
                  <div className="relative aspect-[4/4.5] w-full rounded-2xl overflow-hidden bg-bg-elevated">
                    <Image
                      src="/prasad-profile.jpg"
                      alt="K. Penchala Prasad - Computer Science Engineering Student"
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 480px"
                      className="object-cover object-top hover:scale-[1.02] transition-transform duration-500"
                    />

                    {/* Gradient Overlay for Sleek Editorial Feel */}
                    <div className="absolute inset-0 bg-gradient-to-t from-bg-canvas/90 via-transparent to-transparent opacity-60" />

                    {/* Floating Status Pill */}
                    <div className="absolute bottom-3 left-3 right-3 p-3 rounded-xl bg-bg-surface/90 backdrop-blur-md border border-border-subtle flex items-center justify-between text-xs font-mono shadow-lg">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                        <span className="text-text-primary font-semibold">Available for Internships</span>
                      </div>
                      <span className="text-accent text-[11px] font-medium">B.Tech CSE</span>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Compact Real-Time Interactive Skills Ticker */}
            <Reveal delay={0.25}>
              <div className="p-3.5 rounded-2xl bg-bg-surface/80 backdrop-blur-sm border border-border-subtle shadow-sm flex items-center justify-between font-mono text-xs">
                <div className="flex items-center gap-2 text-text-muted">
                  <Terminal className="w-4 h-4 text-accent" />
                  <span className="text-accent font-semibold">$ stack:</span>
                </div>
                <div className="flex items-center gap-2 font-semibold text-text-primary">
                  <span className="px-2 py-0.5 rounded bg-accent-subtle text-accent border border-accent/20">
                    {skillsList[terminalIndex].lang}
                  </span>
                  <span className="text-[11px] text-text-muted font-normal hidden sm:inline">
                    {skillsList[terminalIndex].domain}
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
