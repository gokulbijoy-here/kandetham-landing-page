import { test } from "node:test";
import assert from "node:assert/strict";
import { contactSchema } from "../src/lib/validation";
import { escapeHtml, sendContactEmail } from "../src/lib/email";
import { checkRateLimit } from "../src/lib/rate-limit";
import { getSiteConfig } from "../src/lib/config";
import { STAGING_APK_URL } from "../src/lib/apk-download";

const valid = { name: "Test Visitor", email: "test@example.com", subject: "A question", message: "This is a test enquiry.", website: "" };
test("valid contact data is accepted and whitespace is trimmed", () => {
  assert.equal(contactSchema.parse({ ...valid, name: " Test Visitor " }).name, valid.name);
});
test("empty, malformed and excessive submissions are rejected", () => {
  for (const input of [{}, { ...valid, email: "bad" }, { ...valid, name: " " }, { ...valid, message: "short" }, { ...valid, subject: "a".repeat(151) }]) {
    assert.equal(contactSchema.safeParse(input).success, false);
  }
});
test("HTML content is safely escaped", () => {
  assert.equal(escapeHtml(`<script>"x" & 'y'</script>`), "&lt;script&gt;&quot;x&quot; &amp; &#39;y&#39;&lt;/script&gt;");
});
test("sixth request is blocked and expires after the window", () => {
  const now = Date.now();
  for (let i = 0; i < 5; i++) assert.equal(checkRateLimit("test-client", now).allowed, true);
  assert.equal(checkRateLimit("test-client", now).allowed, false);
  assert.equal(checkRateLimit("test-client", now + 600001).allowed, true);
});
test("missing email configuration never reports success", async () => {
  // Test only when no real credentials are configured. Never send test emails.
  if (!process.env.RESEND_API_KEY) {
    assert.deepEqual(await sendContactEmail(valid), { configured: false, sent: false });
  }
});
test("site configuration exposes the verified staging APK when selected", () => {
  const config = getSiteConfig();
  if (config.apkIsStaging) {
    assert.equal(config.apkAvailable, true);
    assert.equal(config.apkPath, STAGING_APK_URL);
  }
});
