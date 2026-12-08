"use client";

import { ExternalArrow } from "@/components/ui/external-arrow";

import Link from "next/link";
import { navigation } from "@/config/navigation";
import { Sheet, SheetClose, SheetContent, SheetTitle } from "@/components/ui/sheet";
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
      <SheetContent id="mobile-navigation-dialog" aria-describedby={undefined} onCloseAutoFocus={event => {
        event.preventDefault();
        onReturnFocus();
      }}>
        <SheetTitle className="sr-only">Navigation</SheetTitle>
        <nav aria-label="Mobile navigation">
          <ul className="divide-y divide-border">
            {navigation.map(({ href, label }) => {
              const active = href === "/" ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);
              return (
                <li key={href}>
                  <SheetClose asChild>
                    <Link href={href} aria-current={active ? "page" : undefined}
                      className={cn("flex min-h-14 items-center justify-between py-3 text-lg", active && "font-semibold text-primary underline underline-offset-8")}>
                      {label}<span aria-hidden="true"><ExternalArrow /></span>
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
