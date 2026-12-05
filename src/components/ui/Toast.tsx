import type { ReactNode } from "react";

export function Toast({ children }: { children: ReactNode }) {
  return <div role="status" className="rounded-xl bg-ink px-4 py-3 text-sm text-white">{children}</div>;
}

export default Toast;
