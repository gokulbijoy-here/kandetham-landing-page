import { ArrowDown, ArrowRight, Download, MapPin } from "lucide-react";
import { PhoneMockup } from "./PhoneMockup";

const ticker = ["REPORT", "DISCOVER", "RECONNECT", "KOCHI", "THRISSUR", "KOZHIKODE", "THIRUVANANTHAPURAM", "KANNUR", "KOLLAM"];

export function Hero({ apkAvailable, apkPath, apkIsStaging }: { apkAvailable: boolean; apkPath: string; apkIsStaging: boolean }) {
  return (
    <section id="home" className="relative overflow-hidden border-b-[3px] border-ink bg-sun">
      <div aria-hidden className="dot-grid absolute inset-0 opacity-[0.12]" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 pb-16 pt-10 sm:px-6 md:pt-16 lg:grid-cols-[1.15fr_0.85fr] lg:pb-24">
        <div className="rise">
          <p className="inline-flex max-w-full -rotate-2 items-center gap-2 border-[3px] border-ink bg-snow px-3 py-1.5 text-[10px] sm:text-xs font-bold uppercase tracking-[0.12em] shadow-[4px_4px_0_#111]">
            <MapPin className="h-3.5 w-3.5" aria-hidden /> Built for communities in Kerala
          </p>
          <h1 className="font-display mt-7 text-[clamp(1.9rem,9.5vw,6.4rem)] leading-[0.92]">
            LOST<br />SOMETHING?
            <span className="mt-2 block">
              <span className="inline-block -rotate-1 bg-ink px-3 text-sun">LET&apos;S</span>{" "}
              FIND IT.
            </span>
          </h1>
          <p className="mt-7 max-w-xl text-lg font-semibold leading-snug sm:text-xl">
            Kandetham brings communities together to reconnect lost belongings with the people who are looking for them.
          </p>
          <p className="mt-3 max-w-xl text-base text-ink/80">
            An AI-powered Lost &amp; Found platform built to make reporting, discovering and recovering lost belongings easier.
          </p>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <a href="#download" className="btn-brut bg-ink text-sun on-dark-hover" data-testid="button-hero-download"
              aria-describedby="hero-apk-note">
              <Download className="h-5 w-5" aria-hidden /> Download the app
            </a>
            <a href="#how" className="btn-brut bg-snow" data-testid="button-hero-how">
              How it works <ArrowRight className="arrow h-5 w-5" aria-hidden />
            </a>
          </div>
          <p id="hero-apk-note" className="mt-4 text-xs font-bold uppercase tracking-widest text-ink/70">
            {apkAvailable ? (apkIsStaging ? "Android staging test APK · approved testers only" : `Android APK ready · ${apkPath.split("/").pop()}`) : "Android APK — release coming soon"}
          </p>
        </div>
        <div className="rise relative px-5 sm:px-12 [animation-delay:.15s]">
          <PhoneMockup />
        </div>
      </div>
      <a href="#about" aria-label="Scroll to About" className="absolute bottom-20 left-1/2 hidden -translate-x-1/2 lg:block">
        <ArrowDown className="float h-6 w-6" aria-hidden />
      </a>
      <div className="overflow-hidden border-t-[3px] border-ink bg-ink py-3 text-sun" aria-hidden>
        <div className="marquee flex w-max gap-8 whitespace-nowrap font-display text-lg">
          {[...ticker, ...ticker].map((t, i) => (
            <span key={i} className="flex items-center gap-8">
              {t} <span className="inline-block h-3 w-3 rotate-45 bg-sun" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
