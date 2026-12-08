import Image from "next/image";
import portrait from "@/assets/houssam-hamdy.png";
import styles from "./portrait.module.css";

export function Portrait() {
  return (
    <figure className={styles.portrait}>
      <div className={styles.imageFrame}>
          <Image
            src={portrait}
            alt="Houssam Hamdy"
            preload
            sizes="(min-width: 1024px) 332px, (min-width: 768px) 295px, (min-width: 400px) 258px, 65vw"
            className={styles.image}
          />
      </div>
      <figcaption className="mt-3 text-center">
        <p className="font-editorial text-xl font-semibold">Houssam Hamdy</p>
        <p className="mt-1 font-mono text-xs text-muted-foreground">Software engineer · Morocco</p>
      </figcaption>
    </figure>
  );
}
