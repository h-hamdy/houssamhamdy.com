"use client";

import { useRef, useState, type ReactNode } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ExternalArrow } from "@/components/ui/external-arrow";
import styles from "./image-viewer.module.css";

export function ImageViewer({ src, alt, children }: { src: string; alt: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLAnchorElement>(null);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <a ref={trigger} href={src} className={styles.trigger} aria-label={`Enlarge image: ${alt || "Project image"}`}
        aria-haspopup="dialog" onClick={event => {
          if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
          event.preventDefault();
          setOpen(true);
        }}>{children}</a>
      <Dialog.Portal>
        <Dialog.Overlay className={styles.overlay} />
        <Dialog.Content className={styles.viewer} aria-describedby={undefined} onCloseAutoFocus={event => {
          event.preventDefault();
          trigger.current?.focus();
        }}>
          <Dialog.Title className="sr-only">{alt || "Project image"}</Dialog.Title>
          <div className={styles.toolbar}>
            <a href={src} target="_blank" rel="noopener noreferrer">Open original <ExternalArrow /></a>
            <Dialog.Close className={styles.close} aria-label="Close image">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18" /></svg>
            </Dialog.Close>
          </div>
          <div className={styles.imageArea}><img src={src} alt={alt} /></div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
