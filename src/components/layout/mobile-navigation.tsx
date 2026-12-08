"use client";

import Link from "next/link";
import { navigation } from "@/config/navigation";
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

interface MobileNavigationProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  pathname: string;
  onReturnFocus: () => void;
}

export default function MobileNavigation({ open, onOpenChange, pathname, onReturnFocus }: MobileNavigationProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent id="mobile-navigation-dialog" onCloseAutoFocus={event => {
        event.preventDefault();
        onReturnFocus();
      }}>
        <SheetTitle className="font-editorial text-3xl font-semibold">Explore the notebook</SheetTitle>
        <SheetDescription className="mt-2 text-sm text-muted-foreground">Work, experiences, and a little about me.</SheetDescription>
        <nav aria-label="Mobile navigation" className="mt-8">
          <ul className="divide-y divide-border">
            {navigation.map(({ href, label }) => {
              const active = href === "/" ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);
              return (
                <li key={href}>
                  <SheetClose asChild>
                    <Link href={href} aria-current={active ? "page" : undefined}
                      className={cn("flex min-h-14 items-center justify-between py-3 text-lg", active && "font-semibold text-primary underline underline-offset-8")}>
                      {label}<span aria-hidden="true">↗</span>
                    </Link>
                  </SheetClose>
                </li>
              );
            })}
          </ul>
        </nav>
        <p className="mt-auto pt-12 font-mono text-xs text-muted-foreground">Houssam Hamdy · Morocco</p>
      </SheetContent>
    </Sheet>
  );
}
