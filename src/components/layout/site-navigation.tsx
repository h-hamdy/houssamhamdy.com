"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import dynamic from "next/dynamic";
import { usePathname } from "next/navigation";
import { navigation } from "@/config/navigation";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const MobileNavigation = dynamic(() => import("./mobile-navigation"));

export function SiteNavigation() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 64rem)");
    function closeOnDesktop(event: MediaQueryListEvent) {
      if (event.matches) setOpen(false);
    }
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  function isActive(href: string): boolean {
    return href === "/" ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);
  }

  return (
    <>
      <nav aria-label="Main navigation" className="hidden lg:block">
        <ul className="flex items-center gap-1">
          {navigation.map(({ href, label }) => (
            <li key={href}>
              <Link href={href} aria-current={isActive(href) ? "page" : undefined}
                className={cn("nav-link", isActive(href) && "nav-link-active")}>
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
      <div className="order-last shrink-0 lg:hidden">
        <Button ref={trigger} variant="outline" aria-label="Open menu" aria-haspopup="dialog"
          aria-expanded={open} aria-controls={hasOpened ? "mobile-navigation-dialog" : undefined}
          onClick={() => { setHasOpened(true); setOpen(true); }}
          className="size-11 rounded-full border-0 bg-transparent p-0 text-primary shadow-none hover:bg-accent">
          <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
            <path d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </Button>
        {hasOpened && <MobileNavigation open={open} onOpenChange={setOpen} pathname={pathname}
          onReturnFocus={() => trigger.current?.focus()} />}

      </div>
    </>
  );
}
