import { ExternalArrow } from "@/components/ui/external-arrow";
import Image from "next/image";
import { getFeaturedProjects } from "@/lib/content/projects";
import { ProjectsList } from "@/components/projects/projects-list";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Portrait } from "@/components/home/portrait";
import { SocialLinks } from "@/components/home/social-links";
import styles from "./home.module.css";

export default async function HomePage() {
  const featuredProjects = await getFeaturedProjects();
  return (
    <>
      <section
        aria-labelledby="introduction"
        className={`${styles.hero} pb-14 sm:pb-20`}
      >
        <div className="min-w-0">
          <p className="eyebrow mb-6">A personal engineering notebook</p>
          <h1 id="introduction" className={`page-title max-w-2xl ${styles.homeTitle}`}>
            <span className={styles.homeGreeting}>Hi, I’m Houssam Hamdy.</span><br />
            <span className="font-normal italic text-primary">Welcome to my corner.</span>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-relaxed text-muted-foreground">
            I’m a software engineer based in Morocco. I build applications, explore
            how systems work, and write down what I learn along the way.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild>
              <Link href="/about">More about me <span aria-hidden="true"><ExternalArrow /></span></Link>
            </Button>
            <Button asChild variant="outline"><Link href="/projects">View projects</Link></Button>
          </div>
        </div>
        <SocialLinks />
        <Portrait />
      </section>

      <section aria-labelledby="projects-title" className={styles.projects}>
        <header className={styles.projectsHeader}>
          <div className={styles.projectsIntroduction}>
            <p className={styles.projectsEyebrow}>Work &amp; experiments</p>
            <h2 id="projects-title" className={styles.projectsTitle}>Things I build</h2>
            <p className={styles.projectsDescription}>Selected engineering projects, with the problems, decisions, and implementation behind each one.</p>
          </div>
          <Link href="/projects" className={styles.projectsLink}>
            All projects <span aria-hidden="true"><ExternalArrow /></span>
          </Link>
        </header>
        {featuredProjects.length > 0
          ? <section aria-label="Featured projects"><ProjectsList projects={featuredProjects}/></section>
          : <p className="mt-4 text-sm text-muted-foreground">Project case studies are being prepared.</p>}
      </section>

      <section aria-labelledby="home-moments-title" className={styles.projects}>
        <header className={styles.projectsHeader}>
          <div className={styles.projectsIntroduction}>
            <p className={styles.projectsEyebrow}>People &amp; experiences</p>
            <h2 id="home-moments-title" className={styles.projectsTitle}>Moments along the way</h2>
            <p className={styles.projectsDescription}>People, places, and experiences that have shaped my journey, with a few stories to remember.</p>
          </div>
          <Link href="/about/moments" className={styles.projectsLink}>
            All moments <span aria-hidden="true"><ExternalArrow /></span>
          </Link>
        </header>
        <Link href="/about/moments/toubkal" className={styles.momentPreview}>
          <div>
            <h3>Reaching the summit together</h3>
            <p>A trip to Mount Toubkal with the GoMobile team, and a different perspective on teamwork and leadership.</p>
            <span className={styles.momentRead}>Read the full story <span aria-hidden="true">→</span></span>
          </div>
          <Image src="/moments/toubkal.jpeg" alt="The GoMobile team at the summit of Toubkal."
            width={640} height={480} sizes="(max-width: 639px) calc(100vw - 40px), (min-width: 1018px) 224px, 22vw" className={styles.momentThumbnail} />
        </Link>
        <Link href="/about/moments#royal-air-maroc" className={styles.momentPreview}>
          <div>
            <h3>Winning RAM Digital Open Innovation 2025</h3>
            <p>Three intense days with the GoMobile team, building an AI-powered voice solution selected among the winners to work with Royal Air Maroc.</p>
            <span className={styles.momentRead}>Read the story <span aria-hidden="true">→</span></span>
          </div>
          <Image src="/moments/royal-air-maroc.webp" alt="The GoMobile team at the RAM Digital Open Innovation event."
            width={465} height={459} sizes="(max-width: 639px) calc(100vw - 40px), (min-width: 1018px) 224px, 22vw" className={styles.momentThumbnail} />
        </Link>
      </section>


    </>
  );
}
