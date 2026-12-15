import type { ReactNode } from "react";
import type { Base16Theme } from "@toasty/tokens";

export type PageProps = { theme: Base16Theme };

export type Page = {
  id: string;
  title: string;
  Content: (props: PageProps) => ReactNode;
};

export function Example({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="space-y-3">
      <h2 className="text-sm text-[var(--text-dim)]">{label}</h2>
      <div className="bg-[var(--panel)] p-6">{children}</div>
    </div>
  );
}
