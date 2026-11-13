import React from "react";
import { Section } from "@/ui/Section";
import { Reveal } from "@/ui/Reveal";

interface Step {
  number: string;
  title: string;
  description: string;
}

const STEPS: Step[] = [
  {
    number: "01",
    title: "Learn",
    description: "Study fundamentals, review documentation, and examine established patterns.",
  },
  {
    number: "02",
    title: "Understand the Problem",
    description: "Clarify system requirements, edge conditions, and stakeholder needs first.",
  },
  {
    number: "03",
    title: "Design",
    description: "Structure data models, define module boundaries, and outline logic flows.",
  },
  {
    number: "04",
    title: "Build",
    description: "Implement clean, readable code with structured version control checkpoints.",
  },
  {
    number: "05",
    title: "Test",
    description: "Validate functionality across scenarios, verify corner cases, and catch errors.",
  },
  {
    number: "06",
    title: "Improve",
    description: "Refactor logic, incorporate feedback, and optimize code clarity and performance.",
  },
];

export function HowIBuild() {
  return (
    <Section
      id="how-i-build"
      eyebrow="02 · Philosophy & Methodology"
      title="How I Build Software"
      description="A structured engineering mindset for approaching complex technical problems from concept through iteration."
    >
      {/* Editorial horizontal process cards on desktop, stacked on mobile */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 sm:gap-4 lg:gap-3">
        {STEPS.map((step, idx) => (
          <Reveal key={step.number} delay={0.06 * (idx + 1)}>
            <div className="h-full rounded-xl bg-bg-surface border border-border-subtle p-5 hover:border-border-strong hover:bg-bg-elevated/40 transition-all flex flex-col justify-between group">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-xs font-bold text-accent px-2 py-0.5 rounded bg-accent-subtle border border-accent/20">
                    {step.number}
                  </span>
                  <span className="font-mono text-[10px] text-text-muted opacity-60 group-hover:opacity-100 transition-opacity">
                    Step {idx + 1}/6
                  </span>
                </div>
                <h3 className="font-display font-semibold text-base text-text-primary mb-2 group-hover:text-accent transition-colors">
                  {step.title}
                </h3>
                <p className="text-xs text-text-secondary leading-relaxed">
                  {step.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-border-subtle/50 flex items-center justify-between text-[11px] font-mono text-text-muted">
                <span>Phase</span>
                <span>{step.number}</span>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="mt-6 text-center">
        <p className="text-xs font-mono text-text-muted italic">
          Presented as a guiding engineering philosophy for continuous technical improvement.
        </p>
      </div>
    </Section>
  );
}
