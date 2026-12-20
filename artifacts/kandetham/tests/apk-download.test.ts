import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { resolveApkDownload, STAGING_APK_URL } from "../src/lib/apk-download.ts";

test("empty or legacy default config exposes the verified staging APK", () => {
  const dir = mkdtempSync(path.join(os.tmpdir(), "kandetham-apk-"));
  try {
    for (const requested of ["", "/downloads/kandetham.apk", STAGING_APK_URL, "https://github.com/gokulbijoy-here/kandetham-landing-page/releases/download/v2.0.0-staging.2/Kandetham_V2_0.1.1.apk", "https://github.com/gokulbijoy-here/kandetham-landing-page/releases/download/v2.0.0-staging.1/Kandetham_V2_Test.apk"]) {
      assert.deepEqual(resolveApkDownload(requested, dir), {
        apkAvailable: true,
        apkPath: STAGING_APK_URL,
        apkIsStaging: true,
      });
    }
  } finally { rmSync(dir, { recursive: true, force: true }); }
});

test("an existing local APK overrides the staging release", () => {
  const dir = mkdtempSync(path.join(os.tmpdir(), "kandetham-apk-"));
  try {
    mkdirSync(path.join(dir, "downloads"));
    writeFileSync(path.join(dir, "downloads", "kandetham.apk"), "fixture");
    writeFileSync(path.join(dir, "downloads", "custom.apk"), "fixture");
    for (const requested of ["", "/downloads/kandetham.apk", "/downloads/custom.apk"]) {
      assert.deepEqual(resolveApkDownload(requested, dir), {
        apkAvailable: true,
        apkPath: requested || "/downloads/kandetham.apk",
        apkIsStaging: false,
      });
    }
  } finally { rmSync(dir, { recursive: true, force: true }); }
});

test("missing custom files, traversal and arbitrary external links are rejected", () => {
  const dir = mkdtempSync(path.join(os.tmpdir(), "kandetham-apk-"));
  try {
    mkdirSync(path.join(dir, "downloads"));
    writeFileSync(path.join(dir, "outside.apk"), "fixture");
    mkdirSync(path.join(dir, "downloads", "directory.apk"));
    for (const requested of [
      "/downloads/missing.apk",
      "/downloads/../outside.apk",
      "/outside.apk",
      "/downloads/directory.apk",
      "https://example.com/untrusted.apk",
      "javascript:alert(1)",
    ]) assert.equal(resolveApkDownload(requested, dir).apkAvailable, false, requested);
  } finally { rmSync(dir, { recursive: true, force: true }); }
});
