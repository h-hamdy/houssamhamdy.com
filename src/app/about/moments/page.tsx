import { ExternalArrow } from "@/components/ui/external-arrow";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getAllMoments } from "@/lib/content/moments";
import { momentPreviews, type MomentPreview } from "@/data/moment-previews";
import styles from "@/components/about/moments.module.css";

export const metadata: Metadata = { title: "Moments", description: "Personal stories, memorable experiences, and notes from beyond engineering." };

function MomentText({ text }: { text: string }) {
  return text.split(/(Stephen Wolfram|Metamathematics|GoMobile|Royal Air Maroc's Digital Open Innovation)/).map((part, index) => {
    if (part === "Stephen Wolfram") {
      return <a key={index} className={styles.personLink} href="https://en.wikipedia.org/wiki/Stephen_Wolfram">{part}</a>;
    }
    if (part === "Royal Air Maroc's Digital Open Innovation") {
      return <a key={index} className={styles.personLink} href="https://www.linkedin.com/company/ram-open-innovation">{part}</a>;
    }
    if (part === "GoMobile") {
      return <a key={index} className={styles.personLink} href="https://www.gomobile.ma/">{part}</a>;
    }
    if (part === "Metamathematics") return <em key={index}>{part}</em>;
    return part;
  });
}

export default async function MomentsPage() {
  const moments = await getAllMoments();
  const previews: readonly (Omit<MomentPreview, "cover" | "coverAlt"> & { cover?: string | undefined; coverAlt?: string | undefined })[] = [
    ...momentPreviews,
    ...moments.filter(({ metadata }) => !momentPreviews.some(preview => preview.slug === metadata.slug))
      .map(({ metadata }) => metadata),
  ];

  return (
    <section className={styles.page} aria-labelledby="moments-title">
      <header className={styles.header}>
        <h1 id="moments-title">Moments</h1>
        <p>A collection of meaningful experiences, milestones, and memories from my journey.</p>
      </header>
      <ul className={styles.list}>
        {previews.map((preview, index) => {
          const story = moments.find(({ metadata }) => metadata.slug === preview.slug);
          const metadata = story?.metadata;
          const cover = metadata?.cover ?? preview.cover;
          const alt = metadata?.coverAlt ?? preview.coverAlt;
          return (
            <li key={preview.slug} id={preview.slug} className={styles.row}>
              {cover && (
                <figure className={styles.photo}>
                  <Image src={cover} alt={alt ?? preview.title} fill
                    sizes="(min-width: 1152px) 516px, (min-width: 768px) 46vw, 100vw"
                    priority={index === 0} />
                </figure>
              )}
              <div className={styles.copy}>
                {metadata?.publishedAt && !preview.location && !preview.date && (
                  <time className={styles.date} dateTime={metadata.publishedAt}>
                    {new Intl.DateTimeFormat("en", { month: "short", year: "numeric", timeZone: "UTC" }).format(new Date(metadata.publishedAt))}
                  </time>
                )}
                {(preview.date || preview.location) && (
                  <div className={styles.date}>
                    {preview.date && <time dateTime={preview.date}>
                      {new Intl.DateTimeFormat("en", { month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${preview.date}-01`))}
                    </time>}
                    {preview.location && <span>{preview.date ? "· " : ""}{preview.location}</span>}
                  </div>
                )}
                <h2>{preview.title}</h2>
                {metadata && !preview.paragraphs ? (
                  <>
                    <p>{metadata.description}</p>
                    <Link className="text-link" href={`/about/moments/${preview.slug}`}>
                      Read the full story <span aria-hidden="true">→</span>
                    </Link>
                  </>
                ) : preview.paragraphs ? preview.paragraphs.map(paragraph => (
                  <p key={paragraph}><MomentText text={paragraph} /></p>
                )) : <p className={styles.pending}>Story coming soon.</p>}
                {preview.storyUrl && (
                  <a className="text-link" href={preview.storyUrl}>
                    Read the full story <span aria-hidden="true">→</span>
                  </a>
                )}
                {preview.postUrl && (
                  <a className="text-link" href={preview.postUrl}>
                    {preview.postLabel ?? "View LinkedIn post"} <span aria-hidden="true"><ExternalArrow /></span>
                  </a>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
