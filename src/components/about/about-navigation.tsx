"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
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
  return (
    <CategoryFilterViewport selected={pathname}>
      <nav className={styles.filters} aria-label="About sections">
        {pages.map(({ href, label }) => {
          const current = pathname === href
            ? "page"
            : href !== "/about" && pathname.startsWith(`${href}/`) ? "location" : undefined;

          return (
            <Link className={styles.filter} key={href} href={href} aria-current={current}>
              {label}
            </Link>
          );
        })}
      </nav>
    </CategoryFilterViewport>
  );
}
