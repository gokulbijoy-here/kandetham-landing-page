import { Resend } from "resend";
import { z } from "zod";
import type { ContactInput } from "./validation";

export const escapeHtml = (value: string) => value.replace(/[&<>"']/g, char => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
})[char]!);

export async function sendContactEmail(input: ContactInput) {
  const key = process.env.RESEND_API_KEY;
  const to = z.string().email().safeParse(process.env.CONTACT_TO_EMAIL);
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!key || !to.success || !from) return { configured: false, sent: false };
  const resend = new Resend(key);
  const { data, error } = await resend.emails.send({
    from,
    to: [to.data],
    replyTo: input.email,
    subject: `[Kandetham] ${input.subject.replace(/[\r\n]/g, " ")}`,
    text: `Name: ${input.name}\nEmail: ${input.email}\nSubject: ${input.subject}\n\n${input.message}`,
    html: `<h2>New Kandetham enquiry</h2><p><strong>Name:</strong> ${escapeHtml(input.name)}</p><p><strong>Email:</strong> ${escapeHtml(input.email)}</p><p><strong>Subject:</strong> ${escapeHtml(input.subject)}</p><p style="white-space:pre-wrap">${escapeHtml(input.message)}</p>`,
  });
  return { configured: true, sent: !error && Boolean(data?.id) };
}
