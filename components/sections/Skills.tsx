import React from "react";
import { skillsData } from "@/content/skills";
import { Section } from "@/ui/Section";
import { Tag } from "@/ui/Tag";
import { Reveal } from "@/ui/Reveal";
import { Card } from "@/ui/Card";
import { Code2, Layers, Info } from "lucide-react";

export function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="03 · Technical Competencies"
      title="Skills & Technologies"
      description="Foundational programming competencies and project-applied tools. Presented transparently without arbitrary percentage meters."
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
        {/* Core Skills Column */}
        <Reveal delay={0.1}>
          <Card className="h-full flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-border-subtle">
                <div className="w-9 h-9 rounded-lg bg-accent-subtle flex items-center justify-center text-accent">
                  <Code2 className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg text-text-primary">
                    {skillsData.coreSkills.category}
                  </h3>
                  <p className="font-mono text-xs text-text-muted">
                    Foundational Academic & Independent Study
                  </p>
                </div>
              </div>

              <p className="text-sm text-text-secondary leading-relaxed">
                {skillsData.coreSkills.description}
              </p>

              <div className="space-y-3 pt-2">
                {skillsData.coreSkills.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="p-3 rounded-lg bg-bg-elevated border border-border-subtle flex flex-col sm:flex-row sm:items-center justify-between gap-1.5"
                  >
                    <span className="font-mono font-semibold text-sm text-text-primary">
                      {skill.name}
                    </span>
                    {skill.note && (
                      <span className="text-xs text-text-muted font-normal">
                        {skill.note}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-border-subtle text-xs text-text-muted flex items-center gap-1.5 font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-accent inline-block" />
              <span>Core Language & Algorithmic Concepts</span>
            </div>
          </Card>
        </Reveal>

        {/* Project Technologies Column */}
        <Reveal delay={0.2}>
          <Card className="h-full flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-border-subtle">
                <div className="w-9 h-9 rounded-lg bg-accent-subtle flex items-center justify-center text-accent">
                  <Layers className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg text-text-primary">
                    Project Technologies
                  </h3>
                  <p className="font-mono text-xs text-text-muted">
                    Food Delivery Management System Stack
                  </p>
                </div>
              </div>

              <p className="text-sm text-text-secondary leading-relaxed">
                {skillsData.projectTechnologies.description}
              </p>

              <div className="pt-2">
                <p className="font-mono text-xs uppercase tracking-wider text-text-muted font-semibold mb-3">
                  Applied Tech Stack:
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {skillsData.projectTechnologies.skills.map((skill) => (
                    <Tag
                      key={skill.name}
                      variant="default"
                      size="md"
                      className="px-3.5 py-2 font-mono text-xs sm:text-sm font-medium hover:border-accent hover:text-accent transition-colors"
                    >
                      {skill.name}
                    </Tag>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-lg bg-bg-subtle/70 border border-border-subtle space-y-2 mt-4">
                <div className="flex items-center gap-2 text-xs font-mono font-medium text-text-primary">
                  <Info className="w-3.5 h-3.5 text-accent" />
                  <span>Verified Context Note</span>
                </div>
                <p className="text-xs text-text-secondary leading-normal">
                  Technologies practiced through end-to-end implementation of the academic project prototype, connecting web views, Spring Boot backend services, and MySQL relational tables.
                </p>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-border-subtle text-xs text-text-muted flex items-center gap-1.5 font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-accent inline-block" />
              <span>Full-Stack Integration Stack</span>
            </div>
          </Card>
        </Reveal>
      </div>
    </Section>
  );
}
