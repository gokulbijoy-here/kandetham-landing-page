import { existsSync, statSync } from "node:fs";
import path from "node:path";

export const STAGING_APK_URL =
  "https://github.com/gokulbijoy-here/kandetham-landing-page/releases/download/v3.0.0-staging.6/Kandetham_V3_0.1.7_build.apk";
export const STAGING_BACKEND_URL =
  "https://kandetham-staging-756980589411.asia-south1.run.app";

const LEGACY_STAGING_APK_URL =
  "https://github.com/gokulbijoy-here/kandetham-landing-page/releases/download/v2.0.0-staging.1/Kandetham_V2_Test.apk";

const PREVIOUS_STAGING_APK_URL =
  "https://github.com/gokulbijoy-here/kandetham-landing-page/releases/download/v2.0.0-staging.2/Kandetham_V2_0.1.1.apk";

const PREVIOUS_V2_APK_URL =
  "https://github.com/gokulbijoy-here/kandetham-landing-page/releases/download/v2.0.0-staging.3/Kandetham_V2_0.1.2.apk";

const PREVIOUS_V3_APK_URL =
  "https://github.com/gokulbijoy-here/kandetham-landing-page/releases/download/v3.0.0-staging.4/Kandetham_V3_0.1.3.apk";

const PREVIOUS_V3_015_APK_URL =
  "https://github.com/gokulbijoy-here/kandetham-landing-page/releases/download/v3.0.0-staging.5/Kandetham_V3_0.1.5_build.apk";

const DEFAULT_LOCAL_APK = "/downloads/kandetham.apk";

export function resolveApkDownload(
  requestedPath = process.env.APK_DOWNLOAD_PATH,
  publicDir = path.resolve(process.cwd(), "public"),
) {
  const stagingRelease = {
    apkAvailable: true,
    apkPath: STAGING_APK_URL,
    apkIsStaging: true,
  };
  const requested = requestedPath?.trim() || DEFAULT_LOCAL_APK;
  if (requested === STAGING_APK_URL || requested === LEGACY_STAGING_APK_URL || requested === PREVIOUS_STAGING_APK_URL || requested === PREVIOUS_V2_APK_URL || requested === PREVIOUS_V3_APK_URL || requested === PREVIOUS_V3_015_APK_URL) return stagingRelease;

  // Preserve local-file support without allowing arbitrary remote URLs or traversal.
  const downloadsDir = path.resolve(publicDir, "downloads");
  const resolved = path.resolve(publicDir, `.${requested}`);
  const safe = /^\/downloads\/[\w/.-]+\.apk$/.test(requested)
    && !requested.split("/").includes("..")
    && resolved.startsWith(`${downloadsDir}${path.sep}`);
  if (safe && existsSync(resolved) && statSync(resolved).isFile()) {
    return { apkAvailable: true, apkPath: requested, apkIsStaging: false };
  }
  // An unchanged legacy default should not disable the already-published APK.
  if (requested === DEFAULT_LOCAL_APK) return stagingRelease;
  return { apkAvailable: false, apkPath: DEFAULT_LOCAL_APK, apkIsStaging: false };
}
