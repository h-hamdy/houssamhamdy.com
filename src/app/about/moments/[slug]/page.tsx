import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { momentPreviews } from "@/data/moment-previews";
import { getAllMoments, getMomentBySlug } from "@/lib/content/moments";
import { compileMdx } from "@/lib/content/mdx";
import { mdxComponents } from "@/components/mdx/components";
import styles from "@/components/about/moment-story.module.css";
import "@/components/mdx/content.css";

export const dynamicParams = false;
type Props = { params: Promise<{ slug: string }> };
export async function generateStaticParams() {
  return (await getAllMoments()).map(({ metadata }) => ({ slug: metadata.slug }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const moment = await getMomentBySlug((await params).slug);
  if (!moment) notFound();
  return { title: moment.metadata.title, description: moment.metadata.description, robots: moment.metadata.draft ? { index: false, follow: false } : { index: true } };
}
export default async function MomentPage({ params }: Props) {
  const moment = await getMomentBySlug((await params).slug);
  if (!moment) notFound();
  const { metadata, body } = moment;
  const location = momentPreviews.find(preview => preview.slug === metadata.slug)?.location;
  const { Content } = await compileMdx(body);
  return <section className={styles.story} aria-labelledby="moment-title">
    <Link href="/about/moments" className="text-link text-sm">← All moments</Link>
    <header className={styles.header}>
      {location && <p className={styles.date}>{location}</p>}
      <h1 id="moment-title" className={styles.title}>{metadata.title}</h1>
      <p className={styles.description}>{metadata.description}</p>
    </header>
    {metadata.cover && (
      <figure className={styles.cover}>
        <Image src={metadata.cover} alt={metadata.coverAlt ?? metadata.title} width={1200} height={900}
          sizes="(min-width: 900px) 800px, 100vw" priority />
      </figure>
    )}
    <article className={`mdx-content ${styles.article}`}>
      <Content components={mdxComponents} />
    </article>
  </section>;
}
