import React from "react";
import Link from "next/link";
import { foodDeliveryProjectData } from "@/content/projects/food-delivery-management-system";
import { Button } from "@/ui/Button";
import { Tag } from "@/ui/Tag";
import { ArrowLeft, Github, AlertCircle } from "lucide-react";

export function CaseStudyHero() {
  const p = foodDeliveryProjectData;

  return (
    <div className="pt-24 sm:pt-32 pb-12 sm:pb-16 border-b border-border-subtle bg-bg-surface/60">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-6 max-w-4xl">
          {/* Breadcrumb / Back Link */}
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-xs font-mono text-text-muted hover:text-accent transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Portfolio Projects</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2.5">
            <Tag variant="accent" size="sm">
              Academic Case Study
            </Tag>
            <Tag variant="default" size="sm">
              Team Project
            </Tag>
            <Tag variant="subtle" size="sm">
              Full-Stack Architecture
            </Tag>
          </div>

          <h1 className="font-display font-extrabold text-3xl sm:text-5xl md:text-6xl text-text-primary tracking-tight leading-[1.12]">
            {p.title}
          </h1>

          <p className="text-base sm:text-xl text-text-secondary leading-relaxed font-normal">
            {p.caseStudy.overview}
          </p>

          {/* Action Links & Explicit Team Disclaimer */}
          <div className="pt-2 flex flex-wrap items-center gap-4">
            <Button
              href={p.repositoryUrl}
              external
              size="md"
              icon={<Github className="w-4 h-4" />}
            >
              View GitHub Repository
            </Button>

            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-bg-elevated border border-border-strong text-xs font-mono text-text-secondary">
              <AlertCircle className="w-4 h-4 text-accent shrink-0" />
              <span>{p.teamDisclaimer}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
