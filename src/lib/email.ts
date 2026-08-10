import { createServerFn } from "@tanstack/react-start";
import { Resend } from "resend";

/**
 * Live site URL used in the welcome email. The published preview URL is the only
 * address the owner can open; keep it in sync if the site goes live elsewhere.
 */
const SITE_URL = "https://c33643568e89f8ad5d3286d09343df94.ctonew.app";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Subscribes an email address and sends a welcome email via Resend.
 *
 * Server-only: reads RESEND_API_KEY and RESEND_EMAIL_FROM from the environment.
 * Call from the client as `subscribeEmail({ data: email })` — the fetcher RPCs to
 * the server. Callable from server code (e.g. the /api/subscribe route) too.
 */
export const subscribeEmail = createServerFn({ method: "POST" })
  .validator((email: unknown): string => {
    if (typeof email !== "string" || !EMAIL_RE.test(email.trim())) {
      throw new Error("Please enter a valid email address.");
    }
    return email.trim().toLowerCase();
  })
  .handler(async ({ data: email }) => {
    const apiKey = process.env.RESEND_API_KEY;
    const from = process.env.RESEND_EMAIL_FROM;
    if (!apiKey || !from) {
      console.error("subscribeEmail: RESEND_API_KEY or RESEND_EMAIL_FROM is not set");
      throw new Error("Email service is not configured.");
    }

    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to: email,
      subject: "Welcome to TechFlow Intelligence",
      text: `Thanks for joining! Try our free AI Tool Finder: ${SITE_URL}/tools/ai-finder`,
    });

    if (error) {
      console.error("subscribeEmail: Resend send failed", error);
      throw new Error("We couldn't send the welcome email. Please try again.");
    }

    return { ok: true as const };
  });
