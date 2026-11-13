import React from "react";
import type { Metadata } from "next";
import { foodDeliveryProjectData } from "@/content/projects/food-delivery-management-system";
import { CaseStudyHero } from "@/components/project/CaseStudyHero";
import { TableOfContents } from "@/components/project/TableOfContents";
import { SystemAtAGlance } from "@/components/project/SystemAtAGlance";
import { ScreenshotGallery } from "@/components/project/ScreenshotGallery";
import { Card } from "@/ui/Card";
import { Tag } from "@/ui/Tag";
import { Button } from "@/ui/Button";
import {
  CheckCircle2,
  AlertCircle,
  GitBranch,
  ShieldCheck,
  Users,
  ClipboardList,
  Navigation,
  Store,
  Bike,
  UtensilsCrossed,
  Activity,
  LayoutDashboard,
  Smartphone,
  ShieldAlert,
  ArrowRight,
  Code2,
  Database,
  Cpu,
  Layers,
  Sparkles,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Food Delivery Management System Case Study | K. Penchala Prasad",
  description:
    "Detailed architectural case study of the multi-role Food Delivery Management System built with Spring Boot, MySQL, and responsive web technologies by K. Penchala Prasad.",
};

const FEATURE_ICONS: Record<string, React.ReactNode> = {
  ShieldCheck: <ShieldCheck className="w-4 h-4 text-accent" />,
  Users: <Users className="w-4 h-4 text-accent" />,
  ClipboardList: <ClipboardList className="w-4 h-4 text-accent" />,
  Navigation: <Navigation className="w-4 h-4 text-accent" />,
  Store: <Store className="w-4 h-4 text-accent" />,
  Bike: <Bike className="w-4 h-4 text-accent" />,
  UtensilsCrossed: <UtensilsCrossed className="w-4 h-4 text-accent" />,
  Activity: <Activity className="w-4 h-4 text-accent" />,
  LayoutDashboard: <LayoutDashboard className="w-4 h-4 text-accent" />,
  Smartphone: <Smartphone className="w-4 h-4 text-accent" />,
  ShieldAlert: <ShieldAlert className="w-4 h-4 text-accent" />,
};

export default function CaseStudyPage() {
  const p = foodDeliveryProjectData;
  const cs = p.caseStudy;

  return (
    <div className="min-h-screen bg-bg-canvas text-text-primary">
      {/* Top Hero Banner */}
      <CaseStudyHero />

      {/* Main Two-Column Layout (Sticky TOC + Numbered Sections) */}
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Sticky Table of Contents */}
          <aside className="lg:col-span-3">
            <TableOfContents />
          </aside>

          {/* Right Column: Case Study Editorial Sections */}
          <main className="lg:col-span-9 space-y-16 sm:space-y-20 min-w-0">
            {/* 01 Overview */}
            <section id="overview" className="scroll-mt-24 space-y-4">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent font-semibold">
                <span>01</span>
                <span>·</span>
                <span>Project Overview</span>
              </div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-text-primary">
                Executive Overview
              </h2>
              <p className="text-base sm:text-lg text-text-secondary leading-relaxed">
                {cs.overview}
              </p>
              <div className="p-4 rounded-xl bg-bg-surface border border-border-subtle flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs font-mono">
                <span className="text-text-muted">Repository Reference:</span>
                <a
                  href={p.repositoryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent hover:underline truncate max-w-md"
                >
                  {p.repositoryUrl}
                </a>
              </div>
            </section>

            {/* 02 The Problem */}
            <section id="the-problem" className="scroll-mt-24 space-y-4">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent font-semibold">
                <span>02</span>
                <span>·</span>
                <span>Problem Statement</span>
              </div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-text-primary">
                The Operational Problem
              </h2>
              <p className="text-base text-text-secondary leading-relaxed">
                {cs.theProblem.summary}
              </p>
              <div className="space-y-2.5 pt-2">
                {cs.theProblem.points.map((point, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-lg bg-bg-surface border border-border-subtle flex items-start gap-3"
                  >
                    <span className="font-mono text-xs font-bold text-accent px-1.5 py-0.5 rounded bg-accent-subtle mt-0.5">
                      P{idx + 1}
                    </span>
                    <p className="text-sm text-text-secondary leading-relaxed">
                      {point}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* 03 The Solution */}
            <section id="the-solution" className="scroll-mt-24 space-y-4">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent font-semibold">
                <span>03</span>
                <span>·</span>
                <span>Architected Solution</span>
              </div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-text-primary">
                Unified Multi-Role Platform Solution
              </h2>
              <p className="text-base text-text-secondary leading-relaxed">
                {cs.theSolution.summary}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                {cs.theSolution.points.map((sol, idx) => (
                  <Card key={idx} className="p-4 space-y-2">
                    <span className="font-mono text-xs text-accent font-semibold">
                      Solution {idx + 1}
                    </span>
                    <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                      {sol}
                    </p>
                  </Card>
                ))}
              </div>
            </section>

            {/* 04 My Role */}
            <section id="my-role" className="scroll-mt-24 space-y-4">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent font-semibold">
                <span>04</span>
                <span>·</span>
                <span>Individual Contribution</span>
              </div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-text-primary">
                My Role & Direct Responsibilities
              </h2>

              <div className="rounded-2xl border-2 border-accent/40 bg-accent-subtle/30 p-6 sm:p-8 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-border-subtle">
                  <div>
                    <span className="font-mono text-xs text-text-muted uppercase">
                      Designated Role
                    </span>
                    <h3 className="font-display font-bold text-xl sm:text-2xl text-text-primary">
                      {p.myContribution.role}
                    </h3>
                  </div>
                  <Tag variant="accent" size="md">
                    Academic Collaboration
                  </Tag>
                </div>

                <div className="space-y-3">
                  {p.myContribution.points.map((pt, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                      <p className="text-sm sm:text-base text-text-primary leading-relaxed">
                        {pt}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="p-3.5 rounded-lg bg-bg-surface border border-border-strong text-xs font-mono text-text-muted flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 text-accent shrink-0" />
                  <span>{p.myContribution.disclaimer}</span>
                </div>
              </div>
            </section>

            {/* 05 Architecture */}
            <section id="architecture" className="scroll-mt-24 space-y-6">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent font-semibold">
                <span>05</span>
                <span>·</span>
                <span>Technical Architecture</span>
              </div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-text-primary">
                Multi-Tier Architecture & System Flow
              </h2>
              <p className="text-base text-text-secondary leading-relaxed">
                {cs.architecture.summary}
              </p>

              {/* Responsive System at a Glance Diagram */}
              <SystemAtAGlance />

              {/* Layer Breakdown */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                {cs.architecture.layers.map((layer, idx) => (
                  <Card key={layer.layer} className="space-y-2">
                    <span className="font-mono text-xs text-accent font-semibold">
                      Layer 0{idx + 1}
                    </span>
                    <h4 className="font-display font-bold text-base text-text-primary">
                      {layer.layer}
                    </h4>
                    <p className="text-xs text-text-secondary leading-relaxed">
                      {layer.description}
                    </p>
                  </Card>
                ))}
              </div>
            </section>

            {/* 06 Features */}
            <section id="features" className="scroll-mt-24 space-y-4">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent font-semibold">
                <span>06</span>
                <span>·</span>
                <span>Functional Features</span>
              </div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-text-primary">
                Platform Capabilities
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 pt-2">
                {p.features.map((feature) => (
                  <div
                    key={feature.id}
                    className="p-4 rounded-xl bg-bg-surface border border-border-subtle flex flex-col justify-between"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded bg-accent-subtle flex items-center justify-center">
                          {FEATURE_ICONS[feature.iconName] || (
                            <ClipboardList className="w-3.5 h-3.5 text-accent" />
                          )}
                        </div>
                        <h4 className="font-display font-semibold text-sm text-text-primary">
                          {feature.name}
                        </h4>
                      </div>
                      <p className="text-xs text-text-secondary leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 07 Development */}
            <section id="development" className="scroll-mt-24 space-y-4">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent font-semibold">
                <span>07</span>
                <span>·</span>
                <span>Engineering Process</span>
              </div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-text-primary">
                Collaborative Development & Version Control
              </h2>
              <p className="text-base text-text-secondary leading-relaxed">
                {cs.development.summary}
              </p>
              <div className="space-y-3 pt-2">
                {cs.development.points.map((pt, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl bg-bg-surface border border-border-subtle flex items-start gap-3"
                  >
                    <span className="w-5 h-5 rounded-full bg-accent-subtle text-accent font-mono text-xs flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <p className="text-sm text-text-secondary leading-relaxed">
                      {pt}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* 08 Technical Challenges */}
            <section id="technical-challenges" className="scroll-mt-24 space-y-4">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent font-semibold">
                <span>08</span>
                <span>·</span>
                <span>Technical Challenges</span>
              </div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-text-primary">
                Technical Challenges & Bottlenecks
              </h2>
              {cs.technicalChallenges.length > 0 ? (
                <div className="space-y-3">
                  {cs.technicalChallenges.map((ch, idx) => (
                    <Card key={idx} className="p-4">
                      <p className="text-sm text-text-secondary">{ch}</p>
                    </Card>
                  ))}
                </div>
              ) : (
                /* Tasteful To Be Added State (Accurate per specification) */
                <Card className="p-6 border-dashed border-2 border-border-strong text-center space-y-2">
                  <p className="font-display font-medium text-sm text-text-primary">
                    Technical Challenges Documentation
                  </p>
                  <p className="text-xs text-text-muted max-w-md mx-auto">
                    Specific debugging retrospectives and query optimization notes will be documented here upon upcoming prototype evaluation milestones.
                  </p>
                  <span className="inline-block font-mono text-[11px] text-accent px-2.5 py-0.5 rounded bg-accent-subtle">
                    Editable in content/projects/food-delivery-management-system.ts
                  </span>
                </Card>
              )}
            </section>

            {/* 09 Screenshots */}
            <section id="screenshots" className="scroll-mt-24 space-y-4">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent font-semibold">
                <span>09</span>
                <span>·</span>
                <span>Interface Walkthrough</span>
              </div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-text-primary">
                Prototype Interface Gallery
              </h2>
              <p className="text-sm text-text-secondary">
                Select any interface view to open the accessible full-screen preview lightbox with navigation controls:
              </p>
              <ScreenshotGallery screenshots={cs.screenshots} />
            </section>

            {/* 10 Results */}
            <section id="results" className="scroll-mt-24 space-y-4">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent font-semibold">
                <span>10</span>
                <span>·</span>
                <span>Qualitative Outcomes</span>
              </div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-text-primary">
                Project Outcomes & Verification
              </h2>
              <div className="p-6 rounded-2xl bg-bg-surface border border-accent/30 space-y-4">
                <p className="text-base sm:text-lg text-text-primary font-medium leading-relaxed">
                  &ldquo;{cs.results.qualitative}&rdquo;
                </p>
                <div className="space-y-2 pt-2 border-t border-border-subtle">
                  {cs.results.notes.map((note, idx) => (
                    <div key={idx} className="flex items-center gap-2.5 text-xs sm:text-sm text-text-secondary">
                      <CheckCircle2 className="w-4 h-4 text-accent shrink-0" />
                      <span>{note}</span>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* 11 What I Learned */}
            <section id="what-i-learned" className="scroll-mt-24 space-y-4">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent font-semibold">
                <span>11</span>
                <span>·</span>
                <span>Engineering Takeaways</span>
              </div>
              <h2 className="font-display font-bold text-2xl sm:text-3xl text-text-primary">
                What I Learned
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                {cs.whatILearned.map((item, idx) => (
                  <Card key={idx} className="p-4 space-y-2">
                    <span className="font-mono text-xs text-accent font-semibold">
                      Takeaway 0{idx + 1}
                    </span>
                    <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                      {item}
                    </p>
                  </Card>
                ))}
              </div>
            </section>

            {/* 12 Future Improvements */}
            <section id="future-improvements" className="scroll-mt-24 space-y-4">
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent font-semibold">
                <span>12</span>
                <span>·</span>
                <span>Roadmap</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <h2 className="font-display font-bold text-2xl sm:text-3xl text-text-primary">
                  Proposed Future Enhancements
                </h2>
                {/* Mandatory explicit label */}
                <span className="font-mono text-xs font-semibold px-2.5 py-1 rounded bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-500/30">
                  {cs.futureImprovements.label}
                </span>
              </div>
              <div className="space-y-2.5 pt-2">
                {cs.futureImprovements.items.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-3.5 rounded-lg bg-bg-surface border border-border-subtle flex items-start gap-3"
                  >
                    <span className="font-mono text-xs font-bold text-text-muted mt-0.5">
                      0{idx + 1}
                    </span>
                    <p className="text-xs sm:text-sm text-text-secondary leading-relaxed">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Bottom Navigation Back to Portfolio */}
            <div className="pt-8 border-t border-border-subtle flex flex-col sm:flex-row items-center justify-between gap-4">
              <Button href="/#projects" variant="secondary" icon={<ArrowRight className="w-4 h-4 rotate-180" />}>
                Back to All Projects
              </Button>
              <Button href={p.repositoryUrl} external icon={<GitBranch className="w-4 h-4" />}>
                Inspect FDMS Repository
              </Button>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
