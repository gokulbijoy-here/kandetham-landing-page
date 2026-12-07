"use client";

import { useEffect, useState } from "react";
import { Download, Menu, X } from "lucide-react";
import { Logo } from "./Logo";

const links = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#how", label: "How It Works" },
  { href: "#download", label: "Download" },
  { href: "#contact", label: "Contact" },
];

export function Navbar({ apkAvailable, apkPath }: { apkAvailable: boolean; apkPath: string }) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 border-b-[3px] border-ink bg-paper transition-shadow ${scrolled ? "shadow-[0_5px_0_#111]" : ""}`}
    >
      <nav aria-label="Primary" className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <a href="#home" aria-label="Kandetham home" data-testid="link-logo">
          <Logo />
        </a>
        <ul className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="relative px-3 py-2 text-sm font-bold uppercase tracking-wide hover:bg-sun"
                data-testid={`link-nav-${l.label.toLowerCase().replace(/\s/g, "-")}`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-3">
          <a
            href="#download"
            className="btn-brut hidden min-h-11 bg-sun px-4 py-2 text-sm sm:inline-flex"
            data-testid="button-nav-download"
            title={apkAvailable ? `Android APK at ${apkPath}` : "APK coming soon"}
          >
            <Download className="h-4 w-4" aria-hidden /> Download App
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="btn-brut min-h-11 w-11 bg-snow p-0 lg:hidden"
            data-testid="button-menu"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>
      <div
        id="mobile-menu"
        hidden={!open}
        className="border-t-[3px] border-ink bg-sun lg:hidden"
      >
        <ul className="mx-auto flex max-w-7xl flex-col px-4 py-3 sm:px-6">
          {links.map((l, i) => (
            <li key={l.href} className="border-b-2 border-ink last:border-b-0">
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between py-4 font-display text-2xl"
                data-testid={`link-mobile-${l.label.toLowerCase().replace(/\s/g, "-")}`}
              >
                {l.label}
                <span className="font-sans text-sm font-bold">0{i + 1}</span>
              </a>
            </li>
          ))}
          <li className="pt-3 sm:hidden">
            <a href="#download" onClick={() => setOpen(false)} className="btn-brut w-full bg-ink text-sun">
              <Download className="h-4 w-4" aria-hidden /> Download App
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
