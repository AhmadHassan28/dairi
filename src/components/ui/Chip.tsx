import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export function Chip({ className, ...props }: HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn("inline-flex min-h-11 items-center rounded-full border border-border bg-surface px-3 text-sm font-medium text-ink", className)}
      {...props}
    />
  );
}

export default Chip;
