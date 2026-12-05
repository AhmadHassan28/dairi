import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export function Ribbon({ className, ...props }: HTMLAttributes<HTMLSpanElement>) {
  return <span className={cn("inline-flex rounded-r-full rounded-tl-md bg-pail-blue px-4 py-2 text-sm font-semibold text-white", className)} {...props} />;
}

export default Ribbon;
