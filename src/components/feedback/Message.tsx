import type { ReactNode } from "react";

/** Shared layout for empty, missing and error states. */
export function Message({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <section className="space-y-4">
      <h1 className="text-3xl font-semibold">{title}</h1>
      {children}
    </section>
  );
}
