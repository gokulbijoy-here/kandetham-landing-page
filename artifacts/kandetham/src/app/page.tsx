import { getSiteConfig } from "@/lib/config";
import { Navbar } from "@/components/landing/Navbar";
import { Hero } from "@/components/landing/Hero";
import { About } from "@/components/landing/About";
import { HowItWorks } from "@/components/landing/HowItWorks";
import { Download } from "@/components/landing/Download";
import { Contact } from "@/components/landing/Contact";
import { Footer } from "@/components/landing/Footer";
import { RevealObserver } from "@/components/landing/RevealObserver";

export default async function Page() {
  const config = await getSiteConfig();
  return (
    <div className="grain">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:bg-ink focus:px-4 focus:py-2 focus:text-sun"
      >
        Skip to content
      </a>
      <Navbar apkAvailable={config.apkAvailable} apkPath={config.apkPath} />
      <main id="main">
        <Hero apkAvailable={config.apkAvailable} apkPath={config.apkPath} apkIsStaging={config.apkIsStaging} />
        <About />
        <HowItWorks />
        <Download apkAvailable={config.apkAvailable} apkPath={config.apkPath} apkIsStaging={config.apkIsStaging} />
        <Contact contactConfigured={config.contactConfigured} />
      </main>
      <Footer contactEmail={config.contactEmail} />
      <RevealObserver />
    </div>
  );
}
