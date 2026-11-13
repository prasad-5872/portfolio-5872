import React from "react";
import { educationData } from "@/content/education";
import { Section } from "@/ui/Section";
import { Reveal } from "@/ui/Reveal";
import { Card } from "@/ui/Card";
import { Tag } from "@/ui/Tag";
import { GraduationCap, BookOpen, School } from "lucide-react";

export function Education() {
  return (
    <Section
      id="education"
      eyebrow="08 · Academic Background"
      title="Formal Education"
      description="Foundational undergraduate coursework and continuous academic progress."
    >
      <div className="max-w-3xl">
        {educationData.map((edu, idx) => (
          <Reveal key={edu.institution + idx} delay={0.1}>
            <Card className="space-y-5 border-l-4 border-l-accent">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-border-subtle">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <GraduationCap className="w-5 h-5 text-accent" />
                    <h3 className="font-display font-bold text-xl text-text-primary">
                      {edu.degree}
                    </h3>
                  </div>
                  <p className="text-sm font-medium text-text-secondary">
                    {edu.field}
                  </p>
                </div>

                <Tag variant="accent" size="md" className="self-start sm:self-auto font-mono">
                  {edu.currentLevel}
                </Tag>
              </div>

              <div className="space-y-3">
                <div className="flex items-center gap-2.5 text-text-primary text-sm font-medium">
                  <School className="w-4 h-4 text-accent shrink-0" />
                  <span>{edu.institution}</span>
                </div>

                <div className="p-3.5 rounded-lg bg-bg-elevated border border-border-subtle flex items-start gap-3">
                  <BookOpen className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                  <p className="text-xs text-text-secondary leading-relaxed">
                    Undergraduate curriculum structured around core computer science fundamentals, including Programming Languages (C, Java, Python), Data Structures & Algorithms, and Database Management Systems.
                  </p>
                </div>
              </div>

              <div className="pt-2 text-xs font-mono text-text-muted flex items-center justify-between">
                <span>Degree Progression</span>
                <span>Active Undergraduate Student</span>
              </div>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
