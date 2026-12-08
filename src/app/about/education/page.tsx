import type { Metadata } from "next";
import { Certificates } from "@/components/about/certificates";
import styles from "@/components/about/about.module.css";

export const metadata: Metadata = { title: "Education", description: "Houssam Hamdy’s engineering education at 1337 / 42 Network and learning through building software." };

export default function EducationPage() {
  return <section aria-labelledby="education-title">
    <h1 id="education-title" className={styles.sectionHeading}>Education</h1>
    <p className={styles.description}>Learning by building, investigating, and working through problems.</p>
    <ul className={styles.entries}>
      <li>
        <div className={`${styles.experienceHeader} ${styles.employmentHeader}`}>
          <img src="/icons/education/1337.png" width={64} height={64} alt=""
            className="size-14 rounded-sm border border-border bg-black object-contain sm:size-16" />
          <div>
            <h2 className={styles.entryTitle}>1337 Coding School (42 Network)</h2>
            <p className="text-xs font-normal text-muted-foreground">UM6P ecosystem, Benguerir</p>
          </div>
          <p className={styles.employmentDates}>
            <time dateTime="2021">2021</time> – <time dateTime="2024">2024</time>
          </p>
        </div>
        <ul className={`${styles.description} list-disc pl-5`}>
          <li>Completed a three-year, project-based software engineering program focused on C/C++, algorithms, data structures, Unix/Linux, and networking through hands-on projects and peer collaboration.</li>
        </ul>
      </li>
    </ul>
    <Certificates />
  </section>;
}
