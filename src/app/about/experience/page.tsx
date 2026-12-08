import { ExternalArrow } from "@/components/ui/external-arrow";
import type { Metadata } from "next";
import Link from "next/link";
import styles from "@/components/about/about.module.css";

export const metadata: Metadata = { title: "Experience", description: "Houssam Hamdy’s software engineering experience across application development, backend systems, and communication platforms." };

export default function ExperiencePage() {
  return <section aria-labelledby="experience-title">
    <h1 id="experience-title" className={styles.sectionHeading}>Experience</h1>
    <p className={styles.description}>Some of the engineering work I’ve been part of.</p>
    <ul className={styles.entries}>
      <li>
        <div className={`${styles.experienceHeader} ${styles.employmentHeader}`}>
          <img src="/icons/companies/gomobile.svg" width={64} height={64} alt=""
            className="size-14 shrink-0 rounded-sm border border-border bg-white p-2 object-contain sm:size-16" />
          <div>
            <h2 className={styles.entryTitle}>GoMobile Africa</h2>
            <p className="text-xs font-normal text-muted-foreground">Software Engineer</p>
          </div>
          <p className={styles.employmentDates}>
            <time className="whitespace-nowrap" dateTime="2024-11">Nov 2024</time>
            {" – "}
            <time className="whitespace-nowrap" dateTime="2026-10">Oct 2026</time>
          </p>
        </div>
        <ul className={`${styles.description} list-disc space-y-2 pl-5`}>
          <li>Engineered core features of GoMobile&apos;s communication platform, including voice, SMS, AI agents, and CRM workflows, using NestJS, TypeScript, and React.</li>
          <li>Won the 2025 RAM Digital Open Innovation competition by co-developing an AI-powered flight assistance solution adopted in production by Royal Air Maroc, leading to a commercial contract.</li>
          <li>Owned WhatsApp Business integrations with Meta and 360dialog, and contributed to the TypeScript SDK, APIs, and developer tooling.</li>
          <li>Designed modular LLM and speech-to-text integrations using Groq and Deepgram, and built a Google Sheets add-on for automated order confirmation.</li>
        </ul>
      </li>
      <li>
        <div className={`${styles.experienceHeader} ${styles.employmentHeader}`}>
          <img src="/icons/companies/um6p.svg" width={64} height={64} alt=""
            className="size-14 shrink-0 rounded-sm border border-border bg-white p-2 object-contain sm:size-16" />
          <div>
            <h2 className={styles.entryTitle}>Mohammed VI Polytechnic University</h2>
            <p className="text-xs font-normal text-muted-foreground">Software Engineering Intern</p>
          </div>
          <p className={styles.employmentDates}>
            <time dateTime="2024">2024</time>
          </p>
        </div>
        <ul className={`${styles.description} list-disc space-y-2 pl-5`}>
          <li>Developed full-stack features for the Young Leaders platform using NestJS, TypeScript, and React, including REST APIs, user authentication, and profile management.</li>
        </ul>
      </li>
    </ul>
    <p className={styles.footer}><Link href="/projects" className="text-link">Explore the project case studies <span aria-hidden="true"><ExternalArrow /></span></Link></p>
  </section>;
}
