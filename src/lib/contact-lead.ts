import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

export const calendlyThirtyMinUrl = "https://calendly.com/djemili-contact/30min";

const contactLeadSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(160),
  company: z.string().trim().max(120).optional().default(""),
  type: z.string().trim().min(2).max(80),
  message: z.string().trim().min(20).max(2000),
  website: z.string().trim().max(0).optional().default(""),
});

function getRequiredEnv(name: "RESEND_API_KEY"): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`${name} is missing. Set it in your environment before sending leads.`);
  }
  return value;
}

function escapeHtml(input: string): string {
  return input
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

export const submitContactLead = createServerFn({ method: "POST" })
  .validator((data: unknown) => contactLeadSchema.parse(data))
  .handler(async ({ data }) => {
    if (data.website) {
      throw new Error("Submission rejected.");
    }

    const apiKey = getRequiredEnv("RESEND_API_KEY");
    const toEmail = process.env.RESEND_TO_EMAIL ?? "taha.djm087@gmail.com";
    const fromEmail = process.env.RESEND_FROM_EMAIL ?? "Portfolio Lead <onboarding@resend.dev>";

    const escapedName = escapeHtml(data.name);
    const escapedEmail = escapeHtml(data.email);
    const escapedCompany = escapeHtml(data.company || "Not provided");
    const escapedType = escapeHtml(data.type);
    const escapedMessage = escapeHtml(data.message).replaceAll("\n", "<br />");

    const subject = `New portfolio lead: ${data.name}`;
    const text = [
      "New lead from portfolio",
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      `Company: ${data.company || "Not provided"}`,
      `Project Type: ${data.type}`,
      "",
      "Message:",
      data.message,
      "",
      `Preferred 30-min call: ${calendlyThirtyMinUrl}`,
    ].join("\n");

    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: data.email,
        subject,
        text,
        html: `<div style="font-family: Arial, sans-serif; line-height: 1.5;">
          <h2 style="margin:0 0 12px;">New lead from portfolio</h2>
          <p style="margin:0 0 8px;"><strong>Name:</strong> ${escapedName}</p>
          <p style="margin:0 0 8px;"><strong>Email:</strong> ${escapedEmail}</p>
          <p style="margin:0 0 8px;"><strong>Company:</strong> ${escapedCompany}</p>
          <p style="margin:0 0 8px;"><strong>Project Type:</strong> ${escapedType}</p>
          <p style="margin:16px 0 8px;"><strong>Message:</strong></p>
          <p style="margin:0 0 16px;">${escapedMessage}</p>
          <p style="margin:0;">Calendly: <a href="${calendlyThirtyMinUrl}">${calendlyThirtyMinUrl}</a></p>
        </div>`,
      }),
    });

    if (!response.ok) {
      // Keep provider details in the server log; the browser only gets a general message.
      console.error("Resend rejected a lead", response.status, await response.text());
      throw new Error("Message could not be sent.");
    }

    const payload = (await response.json()) as { id?: string; error?: { message?: string } };
    if (!payload.id) {
      throw new Error(
        payload.error?.message ?? "Message was accepted but no email ID was returned.",
      );
    }

    return { id: payload.id };
  });
