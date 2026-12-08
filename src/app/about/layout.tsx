import type { ReactNode } from "react";
import { AboutNavigation } from "@/components/about/about-navigation";
import styles from "@/components/about/about.module.css";

export default function AboutLayout({ children }: { children: ReactNode }) {
  return <div className={styles.layout} data-compact-page>
    <AboutNavigation />
    <div className={styles.content}>{children}</div>
  </div>;
}
