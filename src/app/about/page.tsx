import { ExternalArrow } from "@/components/ui/external-arrow";
import type { Metadata } from "next";
import Link from "next/link";
import styles from "@/components/about/about.module.css";

export const metadata: Metadata = { title: "About", description: "Houssam Hamdy, a software engineer from Morocco. Engineering, music, guitar, and a place to document a learning journey." };

export default function AboutPage() {
  return <>
    <h1 className="sr-only">Introduction</h1>
    <div className={styles.introduction}>
      <p>Hey, I&apos;m Houssam, a software engineer from Morocco. I&apos;ve always been the kind of person who wants to understand how things work rather than just know how to use them. That&apos;s a big part of what drew me to technology. When I&apos;m away from my computer, I enjoy playing guitar, listening to music, exploring new places, and spending time with people I care about.</p>
      <p>I built this little corner of the internet to document my learning journey, write articles about the different technologies and concepts I explore, and share what I learn along the way. Writing helps me organise my thoughts and deepen my understanding, while giving me something to come back to when I inevitably forget things. You&apos;ll also find some of my projects, personal thoughts, and memorable experiences here.</p>
      <p>Glad you&apos;re here, btw! 👋</p>
    </div>
    <p className={styles.footer}>Have something in common? <Link href="/contact" className="text-link">Say hey <span aria-hidden="true"><ExternalArrow /></span></Link></p>
  </>;
}
