import { z } from "zod";
import { resolveApkDownload } from "./apk-download";

export function getSiteConfig() {
  const email = z.string().email().safeParse(process.env.CONTACT_TO_EMAIL);
  return {
    ...resolveApkDownload(),
    contactEmail: email.success ? email.data : null,
    contactConfigured: Boolean(
      process.env.RESEND_API_KEY && email.success
      && process.env.CONTACT_FROM_EMAIL
    ),
  };
}

export function getSiteUrl(): URL | undefined {
  const raw = process.env.SITE_URL;
  if (!raw) return undefined;
  try {
    const url = new URL(raw);
    return url.protocol === "https:" || url.protocol === "http:" ? url : undefined;
  } catch { return undefined; }
}
