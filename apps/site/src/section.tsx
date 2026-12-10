import type { ReactNode } from "react";

export type SectionLink = { id: string; title: string };

export function Section({ id, title, children }: SectionLink & { children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="site-section space-y-6">
      <h2 id={`${id}-title`} className="text-xl">
        {title}
      </h2>
      {children}
    </section>
  );
}

export function Example({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="space-y-3">
      <h3 className="text-sm text-[var(--text-dim)]">{label}</h3>
      <div className="example-panel rounded-xl bg-[var(--panel)] p-6">{children}</div>
    </div>
  );
}
