import { ExternalArrow } from "@/components/ui/external-arrow";
import Image from "next/image";
import { readdir } from "node:fs/promises";
import path from "node:path";
import styles from "./about.module.css";

const credentials: Record<string, { title: string; issuer: string; issued: string; dateLabel: string; url: string } | undefined> = {
  "Blockchain-Certification-Training.webp": {
    title: "Blockchain Certification Training",
    issuer: "Simplilearn SkillUp",
    issued: "2022-09-27",
    dateLabel: "September 27, 2022",
    url: "https://lms.simplilearn.com/courses/3111/Blockchain-Certification-Training/certificate/download-skillup",
  },
  "Blockchain-Essentials.webp": {
    title: "Blockchain Essentials",
    issuer: "Cognitive Class",
    issued: "2022-11-05",
    dateLabel: "November 5, 2022",
    url: "https://courses.cognitiveclass.ai/certificates/71250c784c0c4e9fa24ba671b4777be4",
  },
  "Smart-Contracts.webp": {
    title: "Smart Contracts",
    issuer: "University at Buffalo · Coursera",
    issued: "2022-11-25",
    dateLabel: "November 25, 2022",
    url: "https://coursera.org/verify/UVUXGWNV59VB",
  },
  "42-Cursus-Developer-Level-13.webp": {
    title: "42 Cursus - Developer - Level 13",
    issuer: "42",
    issued: "2025-03-22",
    dateLabel: "March 22, 2025",
    url: "https://www.credly.com/badges/bc9cb41f-116a-4409-be04-61d9523d0ef5/public_url",
  },
};

export async function Certificates() {
  const entries = await readdir(path.join(process.cwd(), "public", "certificates"), { withFileTypes: true });
  const images = entries
    .filter(entry => entry.isFile() && /\.(png|jpe?g|webp|avif)$/i.test(entry.name))
    .map(entry => entry.name)
    .sort((a, b) => a.localeCompare(b, "en", { numeric: true }));

  return (
    <section className="mt-10" aria-labelledby="certificates-title">
      <h2 id="certificates-title" className={styles.sectionHeading}>Certificates</h2>
      {images.length === 0 ? (
        <p className={styles.description}>No certificates published yet.</p>
      ) : (
        <ul className="mt-4 grid max-w-[70ch] gap-4 sm:grid-cols-2">
          {images.map(file => {
            const src = `/certificates/${encodeURIComponent(file)}`;
            const credential = credentials[file];
            const title = credential?.title ?? path.parse(file).name.replace(/[-_]+/g, " ");
            return (
              <li key={file}>
                <a href={credential?.url ?? src} className={styles.certificateCard}>
                  <div className="relative aspect-[4/3]">
                    <Image src={src} alt="" fill sizes="(min-width: 1040px) 332px, (min-width: 640px) 46vw, calc(100vw - 40px)"
                      className="object-contain p-4" />
                  </div>
                  <span className="block border-t border-border bg-surface px-4 py-3 text-sm font-semibold">
                    <span className={styles.certificateTitle}>{title}</span>
                    {credential && (
                      <span className="mt-1 block text-xs font-normal text-muted-foreground">
                        {credential.issuer} · <time dateTime={credential.issued}>{credential.dateLabel}</time>
                      </span>
                    )}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      )}
      <p className={styles.footer}>
        <a className="text-link" href="https://www.linkedin.com/in/houssam-hamdy/details/certifications/">
          View certifications on LinkedIn <span aria-hidden="true"><ExternalArrow /></span>
        </a>
      </p>
    </section>
  );
}
