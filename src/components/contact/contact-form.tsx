"use client";

import { useEffect, useRef, useState, type SubmitEvent } from "react";
import { ContactSuccessDialog } from "./contact-success-dialog";
import { sendContactMessage } from "@/app/contact/actions";
import { Button } from "@/components/ui/button";
import { contactTopics } from "@/config/contact-topics";
import styles from "./contact.module.css";

export function ContactForm() {
  const [status, setStatus] = useState("");
  const [statusTone, setStatusTone] = useState<"success" | "error" | null>(null);
  const [ready, setReady] = useState(false);
  const [sending, setSending] = useState(false);
  const [successOpen, setSuccessOpen] = useState(false);
  const submitButton = useRef<HTMLButtonElement>(null);

  // Prevent native submission of personal data before hydration.
  useEffect(() => setReady(true), []);

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending) return;
    const form = event.currentTarget;
    setSending(true);
    setStatus("");
    setStatusTone(null);

    try {
      const result = await sendContactMessage(new FormData(form));
      if (result.ok) {
        form.reset();
        setStatus("Your message was sent.");
        setStatusTone("success");
        setSuccessOpen(true);
      } else {
        setStatus(result.message);
        setStatusTone("error");
      }
    } catch {
      setStatus("Couldn’t send your message. Please try again or use the email link.");
      setStatusTone("error");
    } finally {
      setSending(false);
    }
  }

  return (
    <div className={styles.formPlacement}>
      <form className={styles.form} method="post" onSubmit={handleSubmit} aria-label="Send a message">
        <div className={styles.fields}>
          <div className={styles.nameRow}>
            <div className={styles.field}>
              <label htmlFor="contact-name">Name</label>
              <input id="contact-name" name="name" autoComplete="name" placeholder="Your name" required maxLength={100} />
            </div>
            <div className={styles.field}>
              <label htmlFor="contact-email">Email</label>
              <input id="contact-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required maxLength={254} />
            </div>
          </div>
          <div className={styles.field}>
            <label htmlFor="contact-subject">Subject</label>
            <select id="contact-subject" name="subject" defaultValue="" required>
              <option value="" disabled>Select a topic…</option>
              {contactTopics.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
            </select>
          </div>
          <div className={styles.field}>
            <label htmlFor="contact-message">Message</label>
            <textarea id="contact-message" name="message" placeholder="Write your message here…" required minLength={10} maxLength={5000} rows={4} />
          </div>
        </div>
        <input type="text" name="website" hidden autoComplete="off" />
        <div className={styles.formFooter}>
          <Button ref={submitButton} type="submit" disabled={!ready || sending} className={styles.sendButton}>
            {sending ? "Sending…" : "Send message"} <svg className={styles.sendIcon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true"><path d="M21 3 10 14" strokeLinecap="round" strokeLinejoin="round" /><path d="m21 3-7 18-4-7-7-4 18-7Z" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </Button>
        </div>
        <p className={styles.status} data-tone={statusTone ?? undefined} role="status">{status}</p>
        <noscript><p>Please use the email link if JavaScript is disabled.</p></noscript>
      </form>
      <ContactSuccessDialog open={successOpen} onOpenChange={setSuccessOpen}
        onReturnFocus={() => submitButton.current?.focus()} />
    </div>
  );
}
