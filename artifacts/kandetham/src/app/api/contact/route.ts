import { NextRequest, NextResponse } from "next/server";
import { contactSchema } from "@/lib/validation";
import { checkRateLimit } from "@/lib/rate-limit";
import { sendContactEmail } from "@/lib/email";

export const runtime = "nodejs";
const MAX_BYTES = 24000;

export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") || request.headers.get("host");
  if (origin) {
    let valid = false;
    try { valid = new URL(origin).host === host; } catch { /* invalid origin */ }
    if (!valid) return NextResponse.json({ message: "This request is not allowed." }, { status: 403 });
  }
  // Only trust forwarding headers supplied/overwritten by the hosting proxy.
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const limit = checkRateLimit(ip);
  if (!limit.allowed) return NextResponse.json(
    { message: "Too many requests. Please try again in a few minutes." },
    { status: 429, headers: { "Retry-After": String(limit.retryAfter) } },
  );
  if (!request.headers.get("content-type")?.includes("application/json")) {
    return NextResponse.json({ message: "Please submit a JSON form." }, { status: 415 });
  }
  const reader = request.body?.getReader();
  let raw = "";
  if (!reader) return NextResponse.json({ message: "A message is required." }, { status: 400 });
  const decoder = new TextDecoder();
  let bytes = 0;
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > MAX_BYTES) {
        await reader.cancel();
        return NextResponse.json({ message: "Your message is too large." }, { status: 413 });
      }
      raw += decoder.decode(value, { stream: true });
    }
    raw += decoder.decode();
    const data = JSON.parse(raw);
    if (typeof data?.website === "string" && data.website.length) {
      return NextResponse.json({ message: "Unable to submit this form." }, { status: 400 });
    }
    const result = contactSchema.safeParse(data);
    if (!result.success) return NextResponse.json(
      { message: "Please check your details.", errors: result.error.flatten().fieldErrors },
      { status: 400 },
    );
    const email = await sendContactEmail(result.data);
    if (!email.configured) return NextResponse.json(
      { message: "Contact email is not configured yet. Please try again once the team enables it." },
      { status: 503 },
    );
    if (!email.sent) return NextResponse.json(
      { message: "Your message could not be sent. Please try again later." },
      { status: 502 },
    );
    return NextResponse.json({ message: "Your message has been sent. Thank you for reaching out!" });
  } catch (error) {
    if (error instanceof SyntaxError) {
      return NextResponse.json({ message: "Invalid form data." }, { status: 400 });
    }
    return NextResponse.json({ message: "Unable to send your message right now. Please try again later." }, { status: 502 });
  }
}
