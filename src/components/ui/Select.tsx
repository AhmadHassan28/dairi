import type { SelectHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export function Select({ className, ...props }: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      className={cn("min-h-11 w-full rounded-xl border border-border bg-surface px-3 text-base text-ink", className)}
      {...props}
    />
  );
}

export default Select;
