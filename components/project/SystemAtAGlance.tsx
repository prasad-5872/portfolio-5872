"use client";

import React from "react";
import { Users, Server, Database, ArrowDown, ArrowRight, ShieldCheck, Cpu } from "lucide-react";
import { useReducedMotion } from "framer-motion";

export function SystemAtAGlance() {
  const shouldReduceMotion = useReducedMotion();

  const stakeholders = [
    { name: "Customer", action: "Browse & Order" },
    { name: "Restaurant", action: "Menu & Orders" },
    { name: "Delivery Partner", action: "Status & Delivery" },
    { name: "Admin", action: "Platform Control" },
  ];

  return (
    <div className="rounded-2xl bg-bg-surface border border-border-strong p-6 sm:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-border-subtle">
        <div>
          <h3 className="font-display font-bold text-lg sm:text-xl text-text-primary">
            System at a Glance
          </h3>
          <p className="text-xs text-text-muted mt-0.5">
            End-to-end data transaction pipeline from stakeholder inputs to relational persistence.
          </p>
        </div>
        <span className="font-mono text-[11px] text-accent px-2.5 py-1 rounded bg-accent-subtle border border-accent/20 font-medium self-start sm:self-auto">
          High-Level Flow
        </span>
      </div>

      {/* Accessible screen-reader description */}
      <p className="sr-only">
        System architecture diagram: Four stakeholder roles (Customer, Restaurant, Delivery Partner, and Admin) communicate through the Presentation Layer (HTML, CSS, Bootstrap, JavaScript), which sends requests to the Application Layer powered by Spring Boot REST controllers and business services, which persistently reads and writes to the MySQL Relational Database.
      </p>

      {/* Flow Diagram (Responsive: Stacked columns on mobile, unified flow on desktop) */}
      <div className="space-y-6 pt-2">
        {/* Tier 1: Stakeholder Inputs */}
        <div>
          <span className="block font-mono text-[11px] uppercase tracking-wider text-text-muted mb-2 font-semibold">
            Tier 1: Stakeholder Ingress
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {stakeholders.map((s) => (
              <div
                key={s.name}
                className="p-3.5 rounded-xl bg-bg-elevated border border-border-subtle flex flex-col justify-between"
              >
                <div className="flex items-center gap-2 mb-1">
                  <Users className="w-4 h-4 text-accent" />
                  <span className="font-display font-semibold text-sm text-text-primary">
                    {s.name}
                  </span>
                </div>
                <span className="font-mono text-[11px] text-text-muted">
                  {s.action}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Data Flow Indicator */}
        <div className="flex items-center justify-center py-1">
          <div className="flex items-center gap-2 font-mono text-[11px] text-accent">
            <ArrowDown className={`w-4 h-4 ${shouldReduceMotion ? "" : "animate-bounce"}`} />
            <span>HTTP Request / Form Actions</span>
          </div>
        </div>

        {/* Tier 2: Presentation & Application Layer */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-bg-elevated/80 border border-border-strong space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-wider text-text-muted font-semibold">
                Tier 2A: Presentation Layer
              </span>
              <span className="font-mono text-[10px] text-accent bg-accent-subtle px-2 py-0.5 rounded">
                Client
              </span>
            </div>
            <h4 className="font-display font-semibold text-base text-text-primary">
              HTML5 · CSS3 · Bootstrap · JavaScript
            </h4>
            <p className="text-xs text-text-secondary leading-relaxed">
              Provides responsive portal views: Customer menus, Restaurant control dashboards, Courier tracking views, and Admin governance screens.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-bg-elevated/80 border border-accent/40 space-y-2">
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-wider text-text-muted font-semibold">
                Tier 2B: Application Logic Layer
              </span>
              <span className="font-mono text-[10px] text-accent bg-accent-subtle px-2 py-0.5 rounded">
                Server
              </span>
            </div>
            <h4 className="font-display font-semibold text-base text-text-primary flex items-center gap-2">
              <Cpu className="w-4 h-4 text-accent" />
              <span>Spring Boot Service Engine</span>
            </h4>
            <p className="text-xs text-text-secondary leading-relaxed">
              Handles HTTP controllers, credential authentication, business logic validation, state transitions for orders, and database queries.
            </p>
          </div>
        </div>

        {/* Data Flow Indicator */}
        <div className="flex items-center justify-center py-1">
          <div className="flex items-center gap-2 font-mono text-[11px] text-accent">
            <ArrowDown className={`w-4 h-4 ${shouldReduceMotion ? "" : "animate-bounce"}`} />
            <span>JDBC / Relational ORM Connection</span>
          </div>
        </div>

        {/* Tier 3: Database Persistence */}
        <div className="p-4 sm:p-5 rounded-xl bg-bg-elevated border border-border-strong">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-accent-subtle flex items-center justify-center text-accent">
                <Database className="w-4 h-4" />
              </div>
              <div>
                <span className="font-mono text-[11px] uppercase tracking-wider text-text-muted font-semibold">
                  Tier 3: Persistence Layer
                </span>
                <h4 className="font-display font-bold text-base text-text-primary">
                  MySQL Relational Database
                </h4>
              </div>
            </div>
            <span className="font-mono text-xs text-text-muted self-start sm:self-auto">
              ACID Compliant Tables
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2">
            {["Users & Roles", "Menu Items", "Orders & Items", "Delivery Records"].map((table) => (
              <div
                key={table}
                className="p-2 rounded bg-bg-surface border border-border-subtle text-center font-mono text-xs text-text-secondary"
              >
                {table}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
