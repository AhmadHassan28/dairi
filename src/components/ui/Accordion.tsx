import type { ReactNode } from "react";

export function Accordion({ title, children }: { title: string; children: ReactNode }) {
  return (
    <details className="rounded-xl border border-border bg-surface p-4">
      <summary className="cursor-pointer font-semibold text-ink">{title}</summary>
      <div className="pt-3 text-ink-muted">{children}</div>
    </details>
  );
}

export default Accordion;
