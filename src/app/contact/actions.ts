"use server";

import { contactTopics } from "@/config/contact-topics";

const deliveryError = "Couldn’t send your message. Please try again or use the email link.";

export async function sendContactMessage(formData: FormData) {
  function readField(name: string) {
    const value = formData.get(name);
    return typeof value === "string" ? value.trim() : "";
  }

  if (readField("website")) return { ok: false, message: deliveryError };

  const name = readField("name");
  const email = readField("email");
  const subject = readField("subject");
  const topic = contactTopics.find(({ value }) => value === subject);
  const message = readField("message");

  if (!name || name.length > 100 || email.length > 254 ||
      !/^[^\s@,<>]+@[^\s@,<>]+\.[^\s@,<>]+$/.test(email) ||
      !topic || message.length < 10 || message.length > 5000) {
    return { ok: false, message: "Check your name, email, topic, and message, then try again." };
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.CONTACT_FROM_EMAIL?.trim();
  const to = process.env.CONTACT_RECIPIENT_EMAIL?.trim();

  if (!apiKey || !from || !to) {
    return { ok: false, message: "The form is unavailable right now. Please use the email link." };
  }

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `Website contact: ${topic.label}`,
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      }),
      signal: AbortSignal.timeout(8000),
      cache: "no-store",
    });

    if (response.ok) return { ok: true as const };
    console.error("Contact delivery rejected by Resend", response.status);
  } catch {
    console.error("Contact delivery could not reach Resend");
  }

  return { ok: false, message: deliveryError };
}
