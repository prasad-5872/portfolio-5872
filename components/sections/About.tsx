import React from "react";
import { aboutData } from "@/content/about";
import { Section } from "@/ui/Section";
import { Tag } from "@/ui/Tag";
import { Reveal } from "@/ui/Reveal";
import { Card } from "@/ui/Card";
import { Compass, BookOpen } from "lucide-react";

export function About() {
  return (
    <Section
      id="about"
      eyebrow="01 · Background & Focus"
      title="Curiosity, Practical Code, and Continuous Growth"
      description="Grounding computer science principles through hands-on implementation and algorithmic problem solving."
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Narrative Columns */}
        <div className="lg:col-span-7 space-y-5 text-text-secondary leading-relaxed text-base sm:text-lg">
          {aboutData.paragraphs.map((paragraph, idx) => (
            <Reveal key={idx} delay={0.08 * (idx + 1)}>
              <p className={idx === 0 ? "text-text-primary font-medium" : ""}>
                {paragraph}
              </p>
            </Reveal>
          ))}
        </div>

        {/* Focus Areas Card */}
        <div className="lg:col-span-5">
          <Reveal delay={0.2}>
            <Card className="space-y-6">
              <div className="flex items-center gap-2.5 pb-2 border-b border-border-subtle">
                <Compass className="w-5 h-5 text-accent" />
                <h3 className="font-display font-semibold text-lg text-text-primary">
                  Interests / Focus Areas
                </h3>
              </div>

              <p className="text-xs text-text-muted leading-relaxed">
                Core academic interests and practical focus domains guiding daily study and technical projects:
              </p>

              <div className="flex flex-wrap gap-2 pt-1">
                {aboutData.focusAreas.map((area) => (
                  <Tag key={area} variant="accent" size="md">
                    {area}
                  </Tag>
                ))}
              </div>

              <div className="p-4 rounded-lg bg-bg-elevated/70 border border-border-subtle space-y-2">
                <div className="flex items-center gap-2 text-xs font-mono font-medium text-text-primary">
                  <BookOpen className="w-3.5 h-3.5 text-accent" />
                  <span>Academic Approach</span>
                </div>
                <p className="text-xs text-text-secondary leading-normal">
                  Emphasizing practical comprehension: validating algorithmic logic through self-guided coding exercises and collaborative repository development.
                </p>
              </div>
            </Card>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
