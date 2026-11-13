"use client";

import React, { useState } from "react";
import Image from "next/image";
import { experienceData } from "@/content/experience";
import { Section } from "@/ui/Section";
import { Reveal } from "@/ui/Reveal";
import { Card } from "@/ui/Card";
import { Tag } from "@/ui/Tag";
import { Briefcase, Building2, MapPin, Calendar, CheckCircle2, Maximize2, X, FileText, Download } from "lucide-react";

export function Experience() {
  const [activeModalImage, setActiveModalImage] = useState<{ src: string; title: string } | null>(null);

  return (
    <Section
      id="experience"
      eyebrow="06 · Industry Exposure"
      title="Practical Experience"
      description="Documented industry internships, hands-on software development training, and organizational exposure."
    >
      <div className="max-w-3xl">
        <div className="relative border-l-2 border-border-strong pl-6 sm:pl-8 space-y-8 ml-2">
          {experienceData.map((exp, idx) => (
            <Reveal key={exp.company + idx} delay={0.1 * (idx + 1)}>
              <div className="relative">
                {/* Timeline Node Dot */}
                <span className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-accent border-4 border-bg-canvas" />

                <Card className="space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-border-subtle">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-accent-subtle flex items-center justify-center text-accent shrink-0">
                        <Building2 className="w-4 h-4" />
                      </div>
                      <div>
                        <h3 className="font-display font-bold text-lg sm:text-xl text-text-primary">
                          {exp.company}
                        </h3>
                        {exp.role && (
                          <div className="flex items-center gap-1.5 text-xs text-accent font-mono font-medium">
                            <Briefcase className="w-3.5 h-3.5" />
                            <span>{exp.role}</span>
                          </div>
                        )}
                      </div>
                    </div>

                    <Tag variant="accent" size="sm" className="self-start sm:self-auto">
                      {exp.type}
                    </Tag>
                  </div>

                  {/* Metadata Row */}
                  <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-text-muted">
                    {exp.period && (
                      <div className="flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-accent" />
                        <span>{exp.period}</span>
                      </div>
                    )}
                    {exp.location && (
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-accent" />
                        <span>{exp.location}</span>
                      </div>
                    )}
                  </div>

                  {exp.description && (
                    <p className="text-sm text-text-secondary leading-relaxed">
                      {exp.description}
                    </p>
                  )}

                  {/* Highlights */}
                  {exp.highlights && exp.highlights.length > 0 && (
                    <div className="space-y-2 pt-1">
                      {exp.highlights.map((item, hIdx) => (
                        <div key={hIdx} className="flex items-start gap-2.5 text-xs text-text-secondary">
                          <CheckCircle2 className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                          <span className="leading-relaxed">{item}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Technologies */}
                  {exp.technologies && exp.technologies.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {exp.technologies.map((t) => (
                        <Tag key={t} size="sm">
                          {t}
                        </Tag>
                      ))}
                    </div>
                  )}

                  {/* Action Bar: Certificate & Official Letter Links */}
                  <div className="pt-3 border-t border-border-subtle flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap items-center gap-4">
                      {exp.verificationImage && (
                        <button
                          type="button"
                          onClick={() =>
                            setActiveModalImage({
                              src: exp.verificationImage!,
                              title: `${exp.company} Excellence Certificate`,
                            })
                          }
                          className="inline-flex items-center gap-1.5 text-xs font-mono text-accent hover:underline cursor-pointer"
                        >
                          <Maximize2 className="w-3.5 h-3.5" />
                          <span>View Certificate</span>
                        </button>
                      )}

                      {exp.pdfUrl && (
                        <a
                          href={exp.pdfUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-mono text-text-primary hover:text-accent hover:underline"
                        >
                          <FileText className="w-3.5 h-3.5 text-accent" />
                          <span>Official Letter (PDF)</span>
                        </a>
                      )}
                    </div>

                    <span className="font-mono text-[11px] text-text-muted">
                      Verified Documentation
                    </span>
                  </div>
                </Card>
              </div>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Verification Image Modal */}
      {activeModalImage && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex flex-col justify-between p-4 sm:p-6 animate-fadeIn"
          onClick={() => setActiveModalImage(null)}
        >
          <div className="flex items-center justify-between text-white z-10" onClick={(e) => e.stopPropagation()}>
            <h4 className="font-display font-semibold text-base sm:text-lg">
              {activeModalImage.title}
            </h4>
            <button
              type="button"
              onClick={() => setActiveModalImage(null)}
              className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="relative flex-1 flex items-center justify-center my-4 overflow-hidden" onClick={(e) => e.stopPropagation()}>
            <div className="relative max-w-4xl max-h-[75vh] w-full h-full flex items-center justify-center px-4">
              <div className="relative w-full h-full max-h-[75vh] rounded-xl overflow-hidden shadow-2xl border border-white/20">
                <Image
                  src={activeModalImage.src}
                  alt={activeModalImage.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 1200px"
                  className="object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </Section>
  );
}
