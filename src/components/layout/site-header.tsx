import Link from "next/link";
import { Container } from "@/components/layout/container";
import { SiteNavigation } from "@/components/layout/site-navigation";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { AmbientSoundToggle } from "@/components/layout/ambient-sound-toggle";

export function SiteHeader() {
  return (
    <header className="border-b border-border bg-background text-foreground">
      <Container className="flex min-h-14 items-center justify-between gap-3 py-2 sm:min-h-16 sm:gap-4 sm:py-3">
        <Link href="/" aria-label="Houssam Hamdy — home" className="group flex min-w-0 items-center gap-2 sm:gap-3">
          <span className="text-sm font-bold tracking-tight text-foreground transition-colors group-hover:text-primary sm:text-base"><span className="text-primary">H</span>oussam <span className="text-primary">H</span>amdy</span>
        </Link>
        <div className="flex shrink-0 items-center gap-1 sm:gap-4">
          <SiteNavigation />
          <AmbientSoundToggle />
          <ThemeToggle />
        </div>
      </Container>
    </header>
  );
}
