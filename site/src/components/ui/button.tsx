import * as React from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "outline" | "outline-light" | "ghost" | "dark" | "danger";

const variants: Record<Variant, string> = {
  primary: "bg-accent text-ink hover:bg-accent-dark border border-accent",
  outline: "border border-accent text-ink hover:bg-accent hover:text-ink bg-transparent",
  "outline-light": "border border-white/80 text-white hover:bg-white hover:text-ink bg-transparent",
  ghost: "text-ink hover:bg-black/5 border border-transparent",
  dark: "bg-ink text-white hover:bg-black border border-ink",
  danger: "bg-transparent border border-accent text-ink hover:bg-accent hover:text-ink",
};

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: "sm" | "md" | "lg";
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", type = "button", ...props }, ref) => (
    <button
      ref={ref}
      type={type}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-none font-normal uppercase tracking-[0.2em] transition-colors disabled:pointer-events-none disabled:opacity-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent",
        size === "sm" && "px-3 py-2 text-[10px]",
        size === "md" && "px-5 py-3 text-xs",
        size === "lg" && "px-8 py-4 text-xs",
        variants[variant],
        className,
      )}
      {...props}
    />
  ),
);
Button.displayName = "Button";
