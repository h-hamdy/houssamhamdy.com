"use client";

import { useEffect, useState } from "react";
import type { TocEntry } from "@/lib/content/mdx";

export function TableOfContents({ entries }: { entries: readonly TocEntry[] }) {
  const [active, setActive] = useState(entries[0]?.id);
  useEffect(() => {
    const observer = new IntersectionObserver(changes => {
      const visible = changes.filter(entry => entry.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (visible[0]) setActive(visible[0].target.id);
    }, { rootMargin: "0px 0px -70% 0px" });
    for (const entry of entries) {
      const heading = document.getElementById(entry.id);
      if (heading) observer.observe(heading);
    }
    return () => observer.disconnect();
  }, [entries]);

  if (!entries.length) return null;

  const links = <ol>{entries.map((entry, index) => <li key={entry.id}>
      <a href={`#${entry.id}`} aria-current={active === entry.id ? "location" : undefined}
        onClick={event => {
          if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
          setActive(entry.id);
          const disclosure = event.currentTarget.closest("details");
          if (disclosure) {
            disclosure.open = false;
            const heading = document.getElementById(entry.id);
            if (heading) {
              heading.setAttribute("tabindex", "-1");
              heading.focus({ preventScroll: true });
              heading.addEventListener("blur", () => heading.removeAttribute("tabindex"), { once: true });
            }
          }
        }}><span className="case-study-toc-number" aria-hidden="true">{String(index).padStart(2, "0")}</span><span>{entry.title}</span></a>
    </li>)}</ol>;

  return <nav aria-label="On this page" className="case-study-toc">
    <details className="case-study-toc-mobile">
      <summary>On this page<svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="m4 6 4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg></summary>
      {links}
    </details>
    <div className="case-study-toc-desktop">
      <p className="case-study-toc-title">Index of sections</p>
      {links}
    </div>
  </nav>;
}
