"use client";

import Link from "next/link";
import { useOptimistic, useTransition } from "react";
import { usePathname, useRouter } from "next/navigation";
import { CategoryFilterViewport } from "@/components/editorial/category-filter-viewport";
import styles from "@/components/editorial/category-filters.module.css";

const pages = [
  { href: "/about", label: "Introduction" },
  { href: "/about/experience", label: "Experience" },
  { href: "/about/education", label: "Education" },
  { href: "/about/moments", label: "Moments" },
] as const;

export function AboutNavigation() {
  const pathname = usePathname();
  const router = useRouter();
  const [selected, setSelected] = useOptimistic(pathname);
  const [pending, startTransition] = useTransition();
  return (
    <CategoryFilterViewport selected={selected}>
      <nav className={styles.filters} aria-label="About sections" aria-busy={pending}>
        {pages.map(({ href, label }) => {
          const current = selected === href
            ? "page"
            : href !== "/about" && selected.startsWith(`${href}/`) ? "location" : undefined;

          return (
            <Link className={styles.filter} key={href} href={href} prefetch={true} aria-current={current}
              onNavigate={event => {
                event.preventDefault();
                startTransition(() => {
                  setSelected(href);
                  router.push(href);
                });
              }}>
              {label}
            </Link>
          );
        })}
      </nav>
    </CategoryFilterViewport>
  );
}
