import type { InputHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn("min-h-11 w-full rounded-xl border border-border bg-surface px-3 text-base text-ink placeholder:text-ink-muted", className)}
      {...props}
    />
  );
}

export default Input;
