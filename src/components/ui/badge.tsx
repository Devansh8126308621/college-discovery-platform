import * as React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "primary" | "secondary" | "accent" | "outline" | "destructive" | "muted";
}

export function Badge({ className, variant = "primary", ...props }: BadgeProps) {
  const baseStyles =
    "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2";
  
  const variants = {
    primary: "border-transparent bg-primary/10 text-primary hover:bg-primary/20",
    secondary: "border-transparent bg-secondary/10 text-secondary hover:bg-secondary/20",
    accent: "border-transparent bg-accent/10 text-accent hover:bg-accent/20",
    outline: "text-foreground border-border hover:bg-muted",
    destructive: "border-transparent bg-destructive/10 text-destructive hover:bg-destructive/20",
    muted: "border-transparent bg-muted text-muted-foreground hover:bg-muted/80",
  };

  return (
    <div className={cn(baseStyles, variants[variant], className)} {...props} />
  );
}
