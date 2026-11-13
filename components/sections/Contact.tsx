"use client";

import React, { useState } from "react";
import { siteConfig } from "@/content/site";
import { Section } from "@/ui/Section";
import { Reveal } from "@/ui/Reveal";
import { Card } from "@/ui/Card";
import { Button } from "@/ui/Button";
import { Mail, Github, Linkedin, Send, CheckCircle2, AlertCircle } from "lucide-react";

export function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  /**
   * Accessible Client-Side Mailto Handler:
   * Per specifications, no fake server backend is used. This form directly compiles
   * the user's inputs into an encoded mailto: URL and invokes their default email client.
   */
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!name.trim()) {
      setError("Please provide your name.");
      return;
    }
    if (!email.trim() || !email.includes("@")) {
      setError("Please provide a valid email address.");
      return;
    }
    if (!message.trim()) {
      setError("Please include a brief message.");
      return;
    }

    const emailSubject = encodeURIComponent(
      subject.trim()
        ? `[Portfolio Contact] ${subject.trim()}`
        : `[Portfolio Inquiry] From ${name.trim()}`
    );

    const emailBody = encodeURIComponent(
      `Hi Prasad,\n\n${message.trim()}\n\n---\nSender Name: ${name.trim()}\nSender Email: ${email.trim()}`
    );

    const mailtoUrl = `mailto:${siteConfig.email}?subject=${emailSubject}&body=${emailBody}`;

    setSubmitted(true);
    window.location.href = mailtoUrl;
  };

  return (
    <Section
      id="contact"
      eyebrow="09 · Get in Touch"
      title="Let's Build Something Meaningful."
      description="Open to software development opportunities, internships, technical collaborations, and hands-on learning projects."
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Contact Info & Channels */}
        <div className="lg:col-span-5 space-y-6">
          <Reveal delay={0.1}>
            <p className="text-base text-text-secondary leading-relaxed">
              Whether you are looking for a motivated student intern to join your engineering team, discussing an interesting software project, or sharing feedback, I welcome your message.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="space-y-3 pt-2">
              <a
                href={siteConfig.links.email}
                className="p-4 rounded-xl bg-bg-surface border border-border-subtle hover:border-accent hover:bg-bg-elevated/40 transition-all flex items-center gap-3.5 group"
              >
                <div className="w-10 h-10 rounded-lg bg-accent-subtle text-accent flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <Mail className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <span className="block font-mono text-[11px] uppercase tracking-wider text-text-muted">
                    Direct Email
                  </span>
                  <span className="font-medium text-sm text-text-primary group-hover:text-accent transition-colors truncate block">
                    {siteConfig.email}
                  </span>
                </div>
              </a>

              <a
                href={siteConfig.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-xl bg-bg-surface border border-border-subtle hover:border-accent hover:bg-bg-elevated/40 transition-all flex items-center gap-3.5 group"
              >
                <div className="w-10 h-10 rounded-lg bg-accent-subtle text-accent flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <Linkedin className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <span className="block font-mono text-[11px] uppercase tracking-wider text-text-muted">
                    LinkedIn Network
                  </span>
                  <span className="font-medium text-sm text-text-primary group-hover:text-accent transition-colors truncate block">
                    linkedin.com/in/kattiboyina-penchala-prasad
                  </span>
                </div>
              </a>

              <a
                href={siteConfig.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-xl bg-bg-surface border border-border-subtle hover:border-accent hover:bg-bg-elevated/40 transition-all flex items-center gap-3.5 group"
              >
                <div className="w-10 h-10 rounded-lg bg-accent-subtle text-accent flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <Github className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <span className="block font-mono text-[11px] uppercase tracking-wider text-text-muted">
                    GitHub Code
                  </span>
                  <span className="font-medium text-sm text-text-primary group-hover:text-accent transition-colors truncate block">
                    github.com/prasad-5872
                  </span>
                </div>
              </a>
            </div>
          </Reveal>
        </div>

        {/* Client-Side Mail Form */}
        <div className="lg:col-span-7">
          <Reveal delay={0.2}>
            <Card className="p-6 sm:p-8">
              <div className="mb-6">
                <h3 className="font-display font-bold text-xl text-text-primary">
                  Send a Direct Message
                </h3>
                <p className="text-xs text-text-muted mt-1">
                  Fills and triggers your preferred mail client with structured message content.
                </p>
              </div>

              {submitted && (
                <div className="mb-6 p-4 rounded-lg bg-accent-subtle border border-accent/20 flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-accent shrink-0 mt-0.5" />
                  <div className="text-xs text-text-primary">
                    <p className="font-semibold">Email client opened!</p>
                    <p className="text-text-secondary mt-0.5">
                      If your mail application did not open automatically, you can also write directly to{" "}
                      <a href={siteConfig.links.email} className="text-accent underline font-mono">
                        {siteConfig.email}
                      </a>.
                    </p>
                  </div>
                </div>
              )}

              {error && (
                <div className="mb-6 p-3.5 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center gap-2.5 text-xs text-red-600 dark:text-red-400">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block font-mono text-xs uppercase tracking-wider text-text-muted mb-1.5"
                    >
                      Your Name <span className="text-accent">*</span>
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Alex Morgan"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-bg-elevated border border-border-subtle focus:border-accent text-sm text-text-primary placeholder:text-text-muted/60 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block font-mono text-xs uppercase tracking-wider text-text-muted mb-1.5"
                    >
                      Your Email <span className="text-accent">*</span>
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g. alex@company.com"
                      className="w-full px-3.5 py-2.5 rounded-lg bg-bg-elevated border border-border-subtle focus:border-accent text-sm text-text-primary placeholder:text-text-muted/60 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block font-mono text-xs uppercase tracking-wider text-text-muted mb-1.5"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="e.g. Internship Opportunity / Project Inquiry"
                    className="w-full px-3.5 py-2.5 rounded-lg bg-bg-elevated border border-border-subtle focus:border-accent text-sm text-text-primary placeholder:text-text-muted/60 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block font-mono text-xs uppercase tracking-wider text-text-muted mb-1.5"
                  >
                    Message <span className="text-accent">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Describe your inquiry, project, or role details..."
                    className="w-full px-3.5 py-2.5 rounded-lg bg-bg-elevated border border-border-subtle focus:border-accent text-sm text-text-primary placeholder:text-text-muted/60 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent resize-y"
                  />
                </div>

                <div className="pt-2">
                  <Button
                    type="submit"
                    size="md"
                    className="w-full sm:w-auto"
                    icon={<Send className="w-4 h-4" />}
                    iconPosition="right"
                  >
                    Open in Mail Client
                  </Button>
                </div>
              </form>
            </Card>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
