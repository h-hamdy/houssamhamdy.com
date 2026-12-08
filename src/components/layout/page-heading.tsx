import type { ReactNode } from "react";

type PageHeadingProps = { eyebrow: string; title: string; children: ReactNode };

export function PageHeading({ eyebrow, title, children }: PageHeadingProps) {
  return (
    <div className="max-w-prose">
      <p className="eyebrow mb-5">{eyebrow}</p>
      <h1 className="page-title">{title}</h1>
      <div className="mt-6 text-lg leading-relaxed text-muted-foreground">{children}</div>
    </div>
  );
}
