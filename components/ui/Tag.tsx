import React from "react";

interface TagProps {
  children: React.ReactNode;
  variant?: "default" | "accent" | "outline" | "subtle";
  size?: "sm" | "md";
  className?: string;
}

export function Tag({
  children,
  variant = "default",
  size = "md",
  className = "",
}: TagProps) {
  const sizeStyles = {
    sm: "text-xs px-2.5 py-1",
    md: "text-xs sm:text-sm px-3 py-1.5",
  };

  const variantStyles = {
    default:
      "bg-bg-elevated/90 text-text-primary border border-border-subtle/80 shadow-2xs hover:border-accent/40",
    accent:
      "bg-accent-subtle text-accent border border-accent/25 font-medium shadow-2xs",
    outline:
      "bg-transparent text-text-secondary border border-border-strong hover:border-accent",
    subtle:
      "bg-bg-subtle/80 text-text-muted border border-border-subtle font-mono text-[11px]",
  };

  return (
    <span
      className={`inline-flex items-center rounded-lg font-mono tracking-wide transition-all ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
