import React from "react";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hoverEffect?: boolean;
  borderAccent?: boolean;
}

export function Card({
  children,
  className = "",
  hoverEffect = false,
  borderAccent = false,
}: CardProps) {
  return (
    <div
      className={`rounded-2xl bg-bg-surface/90 backdrop-blur-sm border ${
        borderAccent ? "border-accent/40 shadow-sm" : "border-border-subtle"
      } p-6 sm:p-7 transition-all duration-300 ${
        hoverEffect
          ? "hover:border-accent/50 hover:shadow-xl hover:shadow-accent/5 hover:-translate-y-1 hover:bg-bg-surface"
          : "shadow-sm"
      } ${className}`}
    >
      {children}
    </div>
  );
}
