"use client";

import React, { useState } from "react";
import { foodDeliveryProjectData } from "@/content/projects/food-delivery-management-system";
import { Section } from "@/ui/Section";
import { Tag } from "@/ui/Tag";
import { Reveal } from "@/ui/Reveal";
import { Card } from "@/ui/Card";
import { Layers, ArrowRight, Code, Server, Database, Users, Layout } from "lucide-react";

const LAYER_ICONS: Record<string, React.ReactNode> = {
  frontend: <Code className="w-5 h-5" />,
  backend: <Server className="w-5 h-5" />,
  database: <Database className="w-5 h-5" />,
  roles: <Users className="w-5 h-5" />,
  dashboards: <Layout className="w-5 h-5" />,
};

export function ProjectAnatomy() {
  const anatomy = foodDeliveryProjectData.anatomy;
  const [activeLayerId, setActiveLayerId] = useState<string>(anatomy[0].id);

  const activeLayer =
    anatomy.find((l) => l.id === activeLayerId) || anatomy[0];

  return (
    <Section
      id="project-anatomy"
      eyebrow="05 · Interactive Inspection"
      title="System Anatomy"
      description="Inspect each architectural layer of the Food Delivery Management System. Select or tap a layer below to examine its implementation scope."
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Interactive Selector List (Keyboard & Touch Accessible) */}
        <div className="lg:col-span-5 space-y-2.5" role="tablist" aria-label="System architectural layers">
          {anatomy.map((layer) => {
            const isActive = layer.id === activeLayerId;
            return (
              <button
                key={layer.id}
                role="tab"
                id={`tab-${layer.id}`}
                aria-selected={isActive}
                aria-controls={`panel-${layer.id}`}
                tabIndex={isActive ? 0 : -1}
                onClick={() => setActiveLayerId(layer.id)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveLayerId(layer.id);
                  }
                }}
                className={`w-full text-left p-4 rounded-xl border transition-all duration-200 flex items-center justify-between cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                  isActive
                    ? "bg-bg-elevated border-accent text-text-primary shadow-sm ring-1 ring-accent/30"
                    : "bg-bg-surface border-border-subtle text-text-secondary hover:border-border-strong hover:bg-bg-elevated/40"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-9 h-9 rounded-lg flex items-center justify-center transition-colors ${
                      isActive
                        ? "bg-accent text-white"
                        : "bg-bg-elevated text-text-muted"
                    }`}
                  >
                    {LAYER_ICONS[layer.id] || <Layers className="w-4 h-4" />}
                  </div>
                  <div>
                    <span className="block font-mono text-[10px] uppercase text-text-muted">
                      {layer.subtitle}
                    </span>
                    <span className="font-display font-semibold text-sm sm:text-base">
                      {layer.name}
                    </span>
                  </div>
                </div>

                <ArrowRight
                  className={`w-4 h-4 transition-transform duration-200 ${
                    isActive ? "text-accent translate-x-1" : "text-text-muted opacity-40"
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Layer Detail Viewer Card */}
        <div className="lg:col-span-7">
          <Reveal delay={0.1}>
            <Card
              className="p-6 sm:p-8 min-h-[340px] flex flex-col justify-between border-2 border-border-strong relative"
            >
              <div
                id={`panel-${activeLayer.id}`}
                role="tabpanel"
                aria-labelledby={`tab-${activeLayer.id}`}
                className="space-y-6"
              >
                <div className="flex items-center justify-between pb-4 border-b border-border-subtle">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono text-xs font-semibold px-2.5 py-1 rounded bg-accent-subtle text-accent border border-accent/20">
                      {activeLayer.subtitle}
                    </span>
                    <h4 className="font-display font-bold text-xl sm:text-2xl text-text-primary">
                      {activeLayer.name}
                    </h4>
                  </div>
                  <span className="font-mono text-xs text-text-muted">
                    Layer Specs
                  </span>
                </div>

                <div className="space-y-3">
                  <h5 className="font-mono text-xs uppercase tracking-wider text-text-muted font-semibold">
                    Description & Purpose
                  </h5>
                  <p className="text-base text-text-secondary leading-relaxed">
                    {activeLayer.description}
                  </p>
                </div>

                <div className="space-y-3 pt-2">
                  <h5 className="font-mono text-xs uppercase tracking-wider text-text-muted font-semibold">
                    Associated Components & Technologies
                  </h5>
                  <div className="flex flex-wrap gap-2">
                    {activeLayer.tech.map((item) => (
                      <Tag key={item} variant="default" size="md">
                        {item}
                      </Tag>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-border-subtle flex items-center justify-between text-xs font-mono text-text-muted">
                <span>Integrated FDMS Prototype Layer</span>
                <span>Keyboard & Touch Enabled</span>
              </div>
            </Card>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
