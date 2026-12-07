import { existsSync } from "node:fs";
import path from "node:path";
import { z } from "zod";

export function getSiteConfig() {
  const requested = process.env.APK_DOWNLOAD_PATH || "/downloads/kandetham.apk";
  const publicDir = path.resolve(process.cwd(), "public");
  const resolved = path.resolve(publicDir, `.${requested}`);
  const safe = /^\/downloads\/[\w/.-]+\.apk$/.test(requested)
    && resolved.startsWith(`${publicDir}${path.sep}`);
  const email = z.string().email().safeParse(process.env.CONTACT_TO_EMAIL);
  return {
    apkAvailable: safe && existsSync(resolved),
    apkPath: safe ? requested : "/downloads/kandetham.apk",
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
