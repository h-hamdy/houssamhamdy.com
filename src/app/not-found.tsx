import Link from "next/link";
import { PageHeading } from "@/components/layout/page-heading";

export default function NotFound() {
  return (
    <>
      <PageHeading eyebrow="404 · Page not found" title="A missing page">
        <p>This address doesn’t lead to a page. You can return home to find your way.</p>
      </PageHeading>
      <Link href="/" className="text-link mt-6 inline-flex min-h-11 items-center">
        Return home
      </Link>
    </>
  );
}
