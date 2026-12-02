"use server";

export type ContactState = { status: "idle" | "success" | "error"; message?: string };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Handles the contact form. Set CONTACT_WEBHOOK_URL (e.g. a Formspree, Web3Forms,
 * Make/Zapier or Slack webhook) to receive messages as JSON.
 */
export async function sendMessage(_prev: ContactState, formData: FormData): Promise<ContactState> {
  // Honeypot — bots fill every field.
  if (formData.get("company")) return { status: "success" };

  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  if (!name || name.length > 120) return { status: "error", message: "Please enter your name." };
  if (!EMAIL_RE.test(email) || email.length > 200)
    return { status: "error", message: "Please enter a valid email address." };
  if (message.length < 10 || message.length > 5000)
    return { status: "error", message: "Your message should be between 10 and 5000 characters." };

  const endpoint = process.env.CONTACT_WEBHOOK_URL;
  if (!endpoint) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[contact] CONTACT_WEBHOOK_URL not set — message:", { name, email, message });
      return { status: "success" };
    }
    return {
      status: "error",
      message: "The contact form isn't available right now — please reach out on Instagram or Facebook.",
    };
  }

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ name, email, message, source: "zubuyerkaolin.com" }),
    });
    if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
    return { status: "success" };
  } catch (err) {
    console.error("[contact]", err);
    return { status: "error", message: "Something went wrong. Please try again in a moment." };
  }
}
