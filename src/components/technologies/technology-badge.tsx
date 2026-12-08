import { getTechnologyIcon } from "@/lib/technology-icons";
import styles from "./technology-stack.module.css";

export function TechnologyBadge({ technology }: { technology: string }) {
  const icon = getTechnologyIcon(technology);

  return <span className={styles.badge}>
    {icon && <span className={styles.icon} aria-hidden="true">
      <img
        className={icon.darkIcon ? styles.lightIcon : undefined}
        src={icon.icon}
        alt=""
        width={16}
        height={16}
        decoding="async"
      />
      {icon.darkIcon && <img className={styles.darkIcon} src={icon.darkIcon} alt="" width={16} height={16} decoding="async" />}
    </span>}
    <span>{technology}</span>
  </span>;
}
