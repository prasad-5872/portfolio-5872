import React from "react";
import Link from "next/link";
import { siteConfig } from "@/content/site";
import { Github, Linkedin, Mail, ArrowUp } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-border-subtle bg-bg-surface/50 transition-colors duration-200">
      <div className="max-w-container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start">
          {/* Identity & Mission */}
          <div className="md:col-span-6 space-y-3">
            <Link
              href="/"
              className="inline-block font-display font-bold text-lg text-text-primary tracking-tight hover:text-accent transition-colors"
            >
              {siteConfig.name}
            </Link>
            <p className="text-sm text-text-secondary max-w-md">
              {siteConfig.role} at {siteConfig.university}.
            </p>
            <p className="font-mono text-xs text-text-muted italic pt-1">
              &ldquo;{siteConfig.oneSentenceMission}&rdquo;
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <p className="font-mono text-xs uppercase tracking-wider text-text-muted font-semibold">
              Navigation
            </p>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/#about"
                  className="text-text-secondary hover:text-accent transition-colors"
                >
                  About & Background
                </Link>
              </li>
              <li>
                <Link
                  href="/#skills"
                  className="text-text-secondary hover:text-accent transition-colors"
                >
                  Technical Skills
                </Link>
              </li>
              <li>
                <Link
                  href="/#projects"
                  className="text-text-secondary hover:text-accent transition-colors"
                >
                  Featured Project (FDMS)
                </Link>
              </li>
              <li>
                <Link
                  href="/#experience"
                  className="text-text-secondary hover:text-accent transition-colors"
                >
                  Experience & Education
                </Link>
              </li>
            </ul>
          </div>

          {/* Connect Links */}
          <div className="md:col-span-3 space-y-3">
            <p className="font-mono text-xs uppercase tracking-wider text-text-muted font-semibold">
              Connect
            </p>
            <div className="flex flex-col space-y-2 text-sm">
              <a
                href={siteConfig.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-text-secondary hover:text-accent transition-colors"
              >
                <Github className="w-4 h-4 shrink-0" />
                <span>GitHub</span>
              </a>
              <a
                href={siteConfig.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-text-secondary hover:text-accent transition-colors"
              >
                <Linkedin className="w-4 h-4 shrink-0" />
                <span>LinkedIn</span>
              </a>
              <a
                href={siteConfig.links.email}
                className="inline-flex items-center gap-2 text-text-secondary hover:text-accent transition-colors"
              >
                <Mail className="w-4 h-4 shrink-0" />
                <span className="truncate">{siteConfig.email}</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-border-subtle flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-text-muted font-mono">
          <p>
            © {currentYear} {siteConfig.name}. All verified academic and project rights reserved.
          </p>
          <a
            href="#main-content"
            className="inline-flex items-center gap-1.5 hover:text-accent transition-colors py-1"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
