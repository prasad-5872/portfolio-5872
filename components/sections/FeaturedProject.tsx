import React from "react";
import Link from "next/link";
import { foodDeliveryProjectData } from "@/content/projects/food-delivery-management-system";
import { Section } from "@/ui/Section";
import { Button } from "@/ui/Button";
import { Tag } from "@/ui/Tag";
import { Reveal } from "@/ui/Reveal";
import { Card } from "@/ui/Card";
import {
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
  Github,
  CheckCircle2,
  AlertCircle,
  GitBranch,
} from "lucide-react";

const ICON_MAP: Record<string, React.ReactNode> = {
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

export function FeaturedProject() {
  const p = foodDeliveryProjectData;

  return (
    <Section
      id="projects"
      eyebrow="04 · Featured Work"
      title={p.title}
      description={p.designIntent}
    >
      <div className="space-y-12 sm:space-y-16">
        {/* Project Header Banner & Stack Meta */}
        <Reveal delay={0.1}>
          <div className="p-6 sm:p-8 rounded-2xl bg-bg-surface border border-border-strong relative overflow-hidden">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
              <div className="space-y-3 max-w-2xl">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-semibold px-2.5 py-1 rounded bg-accent-subtle text-accent border border-accent/20">
                    {p.type}
                  </span>
                  <span className="font-mono text-xs text-text-muted">
                    Academic Collaboration
                  </span>
                </div>
                <h3 className="font-display font-bold text-2xl sm:text-3xl text-text-primary tracking-tight">
                  Multi-Role Food Delivery Management System
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  Engineered to unite four distinct stakeholder workflows within an integrated architecture, structured around Spring Boot backend logic and MySQL database persistence.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <Button
                  href="/projects/food-delivery-management-system"
                  icon={<ArrowRight className="w-4 h-4" />}
                  iconPosition="right"
                >
                  Read Case Study
                </Button>
                <Button
                  href={p.repositoryUrl}
                  external
                  variant="secondary"
                  icon={<Github className="w-4 h-4" />}
                >
                  View Repository
                </Button>
              </div>
            </div>

            {/* Verified Tech Stack Chips */}
            <div className="mt-8 pt-6 border-t border-border-subtle grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <span className="block font-mono text-[11px] uppercase tracking-wider text-text-muted mb-2 font-semibold">
                  Frontend
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {p.stack.frontend.map((t) => (
                    <Tag key={t} size="sm" variant="default">
                      {t}
                    </Tag>
                  ))}
                </div>
              </div>
              <div>
                <span className="block font-mono text-[11px] uppercase tracking-wider text-text-muted mb-2 font-semibold">
                  Backend
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {p.stack.backend.map((t) => (
                    <Tag key={t} size="sm" variant="accent">
                      {t}
                    </Tag>
                  ))}
                </div>
              </div>
              <div>
                <span className="block font-mono text-[11px] uppercase tracking-wider text-text-muted mb-2 font-semibold">
                  Database
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {p.stack.database.map((t) => (
                    <Tag key={t} size="sm" variant="default">
                      {t}
                    </Tag>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        {/* My Contribution Block (Prominent, Truthful, Unmissable) */}
        <Reveal delay={0.15}>
          <div className="rounded-2xl border-2 border-accent/40 bg-accent-subtle/30 p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-border-subtle/80">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-accent uppercase tracking-wider">
                  <GitBranch className="w-4 h-4" />
                  <span>My Individual Contribution</span>
                </div>
                <h4 className="font-display font-bold text-xl sm:text-2xl text-text-primary">
                  Role: {p.myContribution.role}
                </h4>
              </div>

              {/* Explicit Mandatory Team Disclaimer Badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-bg-surface border border-border-strong text-xs font-mono text-text-secondary">
                <AlertCircle className="w-4 h-4 text-accent shrink-0" />
                <span>Team project. Contribution details specified.</span>
              </div>
            </div>

            <div className="mt-6 space-y-3.5">
              {p.myContribution.points.map((point, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                  <p className="text-sm sm:text-base text-text-primary leading-relaxed font-normal">
                    {point}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-border-subtle/60 text-xs font-mono text-text-muted">
              Note: This project was built collaboratively by an academic engineering team. The points above document individual responsibilities and technical components delivered by K. Penchala Prasad.
            </div>
          </div>
        </Reveal>

        {/* Role Workflows Visual (4 Columns on Desktop, Stacked on Mobile) */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h4 className="font-display font-bold text-xl text-text-primary">
                Multi-Stakeholder Role Architecture
              </h4>
              <p className="text-sm text-text-secondary mt-1">
                Sequential workflow pathways engineered across the 4 core platform roles:
              </p>
            </div>
            <span className="font-mono text-xs text-text-muted hidden sm:inline-block">
              4 Roles · Unified Platform
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {p.roles.map((r, idx) => (
              <Reveal key={r.role} delay={0.06 * (idx + 1)}>
                <Card className="h-full flex flex-col justify-between border-t-2 border-t-accent">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="font-display font-bold text-base text-text-primary">
                        {r.role}
                      </span>
                      <span className="font-mono text-[10px] uppercase px-2 py-0.5 rounded bg-bg-elevated border border-border-subtle text-text-muted font-medium">
                        {r.badge}
                      </span>
                    </div>

                    <div className="space-y-2">
                      {r.steps.map((step, sIdx) => (
                        <div
                          key={step}
                          className="flex items-center gap-2 p-2 rounded bg-bg-elevated/70 border border-border-subtle text-xs font-mono text-text-primary"
                        >
                          <span className="w-4 h-4 rounded-full bg-accent/15 text-accent flex items-center justify-center text-[10px] font-bold">
                            {sIdx + 1}
                          </span>
                          <span>{step}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-border-subtle text-[11px] font-mono text-text-muted flex items-center justify-between">
                    <span>Workflow</span>
                    <span>Role 0{idx + 1}</span>
                  </div>
                </Card>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Feature Cards Grid (11 Features, Icon + 1 Line Each, No Overclaims) */}
        <div className="space-y-6">
          <div>
            <h4 className="font-display font-bold text-xl text-text-primary">
              Core Platform Capabilities
            </h4>
            <p className="text-sm text-text-secondary mt-1">
              Functionalities implemented within the team prototype:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {p.features.map((feature, idx) => (
              <Reveal key={feature.id} delay={0.04 * (idx + 1)}>
                <div className="h-full p-4 rounded-xl bg-bg-surface border border-border-subtle hover:border-border-strong hover:bg-bg-elevated/30 transition-all flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2.5 mb-2">
                      <div className="w-8 h-8 rounded-lg bg-accent-subtle flex items-center justify-center shrink-0">
                        {ICON_MAP[feature.iconName] || <ClipboardList className="w-4 h-4 text-accent" />}
                      </div>
                      <h5 className="font-display font-semibold text-sm text-text-primary">
                        {feature.name}
                      </h5>
                    </div>
                    <p className="text-xs text-text-secondary leading-relaxed pl-1">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>

        {/* Bottom Case Study Teaser CTA */}
        <Reveal delay={0.2}>
          <div className="p-6 rounded-xl bg-bg-elevated border border-border-subtle flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="space-y-1 text-center sm:text-left">
              <h5 className="font-display font-bold text-base text-text-primary">
                Deep Dive: Full FDMS Case Study
              </h5>
              <p className="text-xs text-text-secondary">
                Explore the complete system architecture, data-flow diagram, interface screenshots, and future roadmap.
              </p>
            </div>
            <Button
              href="/projects/food-delivery-management-system"
              icon={<ArrowRight className="w-4 h-4" />}
              iconPosition="right"
              className="shrink-0"
            >
              Read Case Study
            </Button>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
