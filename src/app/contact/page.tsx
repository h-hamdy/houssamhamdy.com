import { ExternalArrow } from "@/components/ui/external-arrow";
import type { Metadata } from "next";
import Image from "next/image";
import { contact } from "@/config/contact";
import { ContactForm } from "@/components/contact/contact-form";
import { ContactIcon } from "@/components/contact/contact-icon";
import styles from "@/components/contact/contact.module.css";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Houssam Hamdy about engineering, projects, or an idea you would like to share.",
};

export default function ContactPage() {
  return (
    <div className={styles.page}>
      <header className={styles.pageHeading}>
        <div className={styles.headingCopy}>
          <h1 className={`page-title ${styles.title}`}>Say Hey! 👋</h1>
          <p className={styles.lede}>A place to say hello, share an idea, ask a question, or start a conversation.</p>
          <span className={styles.underline} aria-hidden="true" />
        </div>
        <div className={styles.contactQr}>
          <Image src="/contact/contact-qr.png" alt="QR code to contact Houssam" width={112} height={112} priority />
        </div>
      </header>
      <div className={styles.content}>
        <ul className={styles.links} aria-label="Contact information">
          <li>
            <a href={`mailto:${contact.email}`} className={styles.contactLink}>
              <ContactIcon kind="email" />
              <span><strong>Email</strong><span className={styles.email}>{contact.email}</span></span>
            </a>
          </li>
          <li>
            <a href={contact.github} className={styles.contactLink}>
              <ContactIcon kind="github" />
              <span><strong>GitHub</strong><span>Check out my code and projects.</span></span>
              <span className={styles.arrow} aria-hidden="true"><ExternalArrow /></span>
            </a>
          </li>
          <li>
            <a href={contact.linkedin} className={styles.contactLink}>
              <ContactIcon kind="linkedin" />
              <span><strong>LinkedIn</strong><span>Let’s connect professionally.</span></span>
              <span className={styles.arrow} aria-hidden="true"><ExternalArrow /></span>
            </a>
          </li>
          <li>
            <a href={contact.discord} className={styles.contactLink}>
              <ContactIcon kind="discord" />
              <span><strong>Discord</strong><span>Let’s chat on Discord.</span></span>
              <span className={styles.arrow} aria-hidden="true"><ExternalArrow /></span>
            </a>
          </li>
          <li>
            <a href={contact.leetcode} className={styles.contactLink}>
              <ContactIcon kind="leetcode" />
              <span><strong>LeetCode</strong><span>View my coding practice profile.</span></span>
              <span className={styles.arrow} aria-hidden="true"><ExternalArrow /></span>
            </a>
          </li>
        </ul>
        <ContactForm />
      </div>
    </div>
  );
}
