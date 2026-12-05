import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export function Badge({
  className,
  tone = "amber",
  ...props
}: HTMLAttributes<HTMLSpanElement> & { tone?: "amber" | "green" | "danger" }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold",
        tone === "amber" && "border-ghee-amber text-ghee-amber",
        tone === "green" && "border-meadow-green text-meadow-green",
        tone === "danger" && "border-danger text-danger",
        className,
      )}
      {...props}
    />
  );
}

export default Badge;
