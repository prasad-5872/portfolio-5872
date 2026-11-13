import React from "react";

interface SectionProps {
  id?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
  containerClassName?: string;
  headerAlign?: "left" | "center";
}

export function Section({
  id,
  eyebrow,
  title,
  description,
  children,
  className = "",
  containerClassName = "",
  headerAlign = "left",
}: SectionProps) {
  return (
    <section
      id={id}
      className={`py-16 sm:py-20 md:py-24 transition-colors duration-200 scroll-mt-20 ${className}`}
    >
      <div className={`max-w-container mx-auto px-4 sm:px-6 lg:px-8 ${containerClassName}`}>
        {(eyebrow || title || description) && (
          <div
            className={`mb-10 sm:mb-14 ${
              headerAlign === "center" ? "text-center max-w-2xl mx-auto" : "max-w-3xl"
            }`}
          >
            {eyebrow && (
              <p className="font-mono text-xs uppercase tracking-widest text-accent font-semibold mb-2">
                {eyebrow}
              </p>
            )}
            {title && (
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-display text-text-primary tracking-tight">
                {title}
              </h2>
            )}
            {description && (
              <p className="mt-3 text-base sm:text-lg text-text-secondary leading-relaxed">
                {description}
              </p>
            )}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
