import type { ReactNode } from "react";

export function Sheet({ children, title }: { children: ReactNode; title: string }) {
  return (
    <aside aria-label={title} className="rounded-2xl bg-surface p-5 shadow-soft">
      <h2 className="font-display text-2xl font-semibold text-ink">{title}</h2>
      {children}
    </aside>
  );
}

export default Sheet;
