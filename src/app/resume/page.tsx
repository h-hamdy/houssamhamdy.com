import { ExternalArrow } from "@/components/ui/external-arrow";
import type { Metadata } from "next";
import Link from "next/link";
import { PageHeading } from "@/components/layout/page-heading";

export const metadata: Metadata = { title: "Resume", description: "Professional background of Houssam Hamdy." };

export default function ResumePage() {
  return (
    <>
      <PageHeading eyebrow="Professional background" title="Resume"><p>Experience, education, and engineering work.</p></PageHeading>
      <section aria-labelledby="resume-preview" className="mt-12 max-w-prose border-t border-border pt-8">
        <h2 id="resume-preview" className="section-title">A considered overview</h2>
        <p className="mt-4 text-muted-foreground">This page will present my professional background in a concise, readable format, alongside a current downloadable CV.</p>
        <p className="preview-note mt-8">Foundation preview. Experience details and the CV file are awaiting review; no download is available yet.</p>
        <Link href="/projects" className="text-link mt-8 inline-flex min-h-11 items-center">Explore the projects space <span aria-hidden="true" className="ml-2"><ExternalArrow /></span></Link>
      </section>
    </>
  );
}
