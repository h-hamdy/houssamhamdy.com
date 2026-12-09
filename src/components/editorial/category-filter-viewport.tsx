"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import styles from "./category-filters.module.css";

function revealLink(viewport: HTMLDivElement, link: HTMLElement) {
  if (viewport.scrollWidth <= viewport.clientWidth) return;
  const bounds = viewport.getBoundingClientRect();
  const target = link.getBoundingClientRect();
  if (target.left < bounds.left) viewport.scrollLeft += target.left - bounds.left - 4;
  else if (target.right > bounds.right) viewport.scrollLeft += target.right - bounds.right + 4;
}

export function CategoryFilterViewport({ children, selected }: { children: ReactNode; selected: string }) {
  const viewport = useRef<HTMLDivElement>(null);
  const [edges, setEdges] = useState({ start: false, end: false });

  useEffect(() => {
    const element = viewport.current;
    if (!element) return;
    function update() {
      if (!element) return;
      const start = element.scrollLeft > 1;
      const end = element.scrollWidth - element.clientWidth - element.scrollLeft > 1;
      setEdges(previous => previous.start === start && previous.end === end ? previous : { start, end });
    }
    function resize() {
      if (!element) return;
      const active = element.querySelector<HTMLElement>('[aria-current]:not([aria-current="false"])');
      if (active) revealLink(element, active);
      update();
    }
    const observer = new ResizeObserver(resize);
    observer.observe(element);
    if (element.firstElementChild) observer.observe(element.firstElementChild);
    element.addEventListener("scroll", update, { passive: true });
    resize();
    return () => { observer.disconnect(); element.removeEventListener("scroll", update); };
  }, [selected]);

  return <div className={styles.frame} data-overflow-start={edges.start} data-overflow-end={edges.end}>
    <div ref={viewport} className={styles.viewport} onFocusCapture={event => {
      const link = event.target.closest("a");
      // Pointer focus happens before click; moving the link here can cancel a tap.
      if (viewport.current && link?.matches(":focus-visible")) revealLink(viewport.current, link);
    }}>{children}</div>
  </div>;
}
