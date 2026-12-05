import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type ButtonVariant = "primary" | "outline" | "accent";

export function Button({
  className,
  variant = "primary",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: ButtonVariant }) {
  return (
    <button
      className={cn(
        "inline-flex min-h-11 items-center justify-center rounded-full px-5 py-2.5 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50",
        variant === "primary" && "bg-pail-blue text-white hover:bg-pail-blue-deep",
        variant === "outline" && "border border-pail-blue bg-surface text-pail-blue hover:bg-vanilla-cream",
        variant === "accent" && "bg-honey-gold text-ink hover:bg-ghee-amber hover:text-white",
        className,
      )}
      {...props}
    />
  );
}

export default Button;
