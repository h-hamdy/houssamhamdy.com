"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { Button } from "@/components/ui/button";
import styles from "./contact.module.css";

interface ContactSuccessDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onReturnFocus: () => void;
}

export function ContactSuccessDialog({ open, onOpenChange, onReturnFocus }: ContactSuccessDialogProps) {
  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className={styles.successOverlay} />
        <Dialog.Content className={styles.successDialog} onCloseAutoFocus={event => {
          event.preventDefault();
          onReturnFocus();
        }}>
          <Dialog.Close asChild>
            <Button variant="ghost" aria-label="Close confirmation" className={styles.successClose}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" aria-hidden="true">
                <path d="m6 6 12 12M18 6 6 18" />
              </svg>
            </Button>
          </Dialog.Close>
          <div className={styles.successMark} aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
              <path d="m5 12 4 4L19 6" />
            </svg>
          </div>
          <p className={styles.successEyebrow}>Message sent</p>
          <Dialog.Title className={styles.successTitle}>Thanks for reaching out!</Dialog.Title>
          <Dialog.Description className={styles.successDescription}>
            Your message is in my inbox. I’ll get back to you as soon as I can.
          </Dialog.Description>
          <Dialog.Close asChild>
            <Button className={styles.successDone}>Back to the notebook</Button>
          </Dialog.Close>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
