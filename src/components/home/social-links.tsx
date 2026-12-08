import { ContactIcon } from "@/components/contact/contact-icon";
import { contact } from "@/config/contact";
import styles from "./social-links.module.css";

export function SocialLinks() {
  return <nav className={styles.socials} aria-label="Social profiles">
    <a href={contact.github} className={styles.link}><ContactIcon kind="github" /><span>GitHub</span></a>
    <a href={contact.linkedin} className={styles.link}><ContactIcon kind="linkedin" /><span>LinkedIn</span></a>
    <a href={contact.discord} className={styles.link}><ContactIcon kind="discord" /><span>Discord</span></a>
  </nav>;
}
