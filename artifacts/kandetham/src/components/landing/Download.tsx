import { Download as DownloadIcon, Smartphone, Clock, ShieldCheck } from "lucide-react";

function AndroidIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M17.6 9.48l1.84-3.18a.4.4 0 0 0-.69-.4l-1.86 3.22A11.4 11.4 0 0 0 12 8.08c-1.75 0-3.4.38-4.89 1.04L5.25 5.9a.4.4 0 0 0-.69.4L6.4 9.48A10.8 10.8 0 0 0 1 18h22a10.8 10.8 0 0 0-5.4-8.52zM7 15.25a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5zm10 0a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5z" />
    </svg>
  );
}

export function Download({ apkAvailable, apkPath, apkIsStaging }: { apkAvailable: boolean; apkPath: string; apkIsStaging: boolean }) {
  return (
    <section id="download" className="relative overflow-hidden border-b-[3px] border-ink bg-sun py-20 md:py-28">
      <div aria-hidden className="dot-grid absolute inset-0 opacity-[0.12]" />
      <div aria-hidden className="stripe absolute -left-10 top-0 h-6 w-[140%] -rotate-2 border-y-[3px] border-ink" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="reveal">
          <p className="inline-block border-2 border-ink bg-snow px-3 py-1 text-xs font-bold tracking-[0.2em]">03 / GET THE APP</p>
          <h2 className="font-display mt-6 text-[clamp(2.2rem,6.5vw,5rem)] leading-[0.95]">
            YOUR NEXT FIND IS JUST A <span className="inline-block rotate-1 bg-ink px-3 text-sun">DOWNLOAD</span> AWAY.
          </h2>
          <p className="mt-6 max-w-xl text-lg font-medium">Join the Kandetham community and help make lost and found connections easier.</p>
        </div>

        <div className="reveal">
          <div className="brut relative rotate-1 bg-snow p-7 sm:p-8">
            <span className="absolute -right-3 -top-4 rotate-6 border-[3px] border-ink bg-ink px-3 py-1 text-xs font-bold tracking-widest text-sun">APK</span>
            <div className="flex items-center gap-4">
              <span className="grid h-16 w-16 place-items-center border-[3px] border-ink bg-sun">
                <AndroidIcon className="h-9 w-9" />
              </span>
              <div>
                <p className="font-display text-2xl leading-none">KANDETHAM</p>
                <p className="mt-1 text-sm font-bold uppercase tracking-wider text-ink/60">for Android</p>
              </div>
            </div>

            {apkAvailable ? (
              <a
                href={apkPath}
                download={apkIsStaging ? undefined : "kandetham.apk"}
                className="btn-brut mt-7 w-full bg-ink text-sun"
                data-testid="button-download-apk"
              >
                <DownloadIcon className="h-5 w-5" aria-hidden /> {apkIsStaging ? "Download Android Test APK" : "Download Android App"}
              </a>
            ) : (
              <>
                <button
                  type="button"
                  disabled
                  aria-describedby="apk-status"
                  className="btn-brut mt-7 w-full bg-ink/80 text-sun"
                  data-testid="button-download-apk"
                >
                  <DownloadIcon className="h-5 w-5" aria-hidden /> Download Android App
                </button>
                <p id="apk-status" role="status" className="mt-4 flex items-start gap-2 border-2 border-dashed border-ink bg-paper p-3 text-sm" data-testid="status-apk">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                  The APK is not published yet. This button switches on as soon as the release file is added.
                </p>
              </>
            )}

            {apkAvailable && apkIsStaging && (
              <div className="mt-4 border-2 border-ink bg-paper p-3 text-sm">
                <p className="font-bold">Staging test build 0.1.2 • 67.2 MB</p>
                <p className="mt-1">This debug-signed build is for approved testers. Sign in with your approved test number.</p>
                <p className="mt-2">Install the APK, open Kandetham and choose Lost or Found. The app connects to staging automatically.</p>
                <p className="mt-2">Use fictional details and sample photos. Keep personal information out of reports.</p>
                <div className="mt-3 border-t-2 border-dashed border-ink pt-3">
                  <p className="font-bold">Android 0.1.3 preview · 72.6 MB</p>
                  <p className="mt-1">Try the new yellow app icon and splash screen. Guided reporting needs a server upgrade. Use 0.1.2 above to submit test reports.</p>
                  <p className="mt-2">Going back to 0.1.2 may require uninstalling the preview and clearing its local data.</p>
                  <a className="mt-3 inline-flex min-h-11 items-center gap-2 border-2 border-ink bg-white px-3 py-2 font-bold text-ink hover:underline" href="https://github.com/gokulbijoy-here/kandetham-landing-page/releases/download/v3.0.0-staging.4/Kandetham_V3_0.1.3.apk">
                    <DownloadIcon className="h-4 w-4 shrink-0" aria-hidden /> Download 0.1.3 preview
                  </a>
                </div>
              </div>
            )}

            <ul className="mt-6 space-y-2 text-sm font-medium">
              <li className="flex items-center gap-2"><Smartphone className="h-4 w-4" aria-hidden /> Android application • APK download</li>
              <li className="flex items-center gap-2"><ShieldCheck className="h-4 w-4" aria-hidden /> You may need to allow installs from this source</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
