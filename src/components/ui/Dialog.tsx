import type { ReactNode } from "react";

export function Dialog({ children, title }: { children: ReactNode; title: string }) {
  return (
    <dialog open aria-labelledby="dialog-title" className="rounded-2xl border border-border bg-surface p-5 text-ink shadow-soft">
      <h2 id="dialog-title" className="font-display text-2xl font-semibold">{title}</h2>
      {children}
    </dialog>
  );
}

export default Dialog;
