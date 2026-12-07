import { Mail } from "lucide-react";
import { Logo } from "./Logo";

const links = [
  { href: "#home", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#how", label: "How It Works" },
  { href: "#download", label: "Download" },
  { href: "#contact", label: "Contact" },
];

export function Footer({ contactEmail }: { contactEmail: string | null }) {
  const year = new Date().getFullYear();
  return (
    <footer className="on-ink bg-ink text-snow">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <p aria-hidden className="font-display text-[clamp(3rem,14vw,11rem)] leading-[0.85] text-sun">KANDETHAM</p>
        <div className="mt-12 grid gap-10 border-t-[3px] border-sun pt-10 md:grid-cols-3">
          <div>
            <Logo dark />
            <p className="mt-4 max-w-xs text-snow/70">An AI-powered community Lost &amp; Found platform, built in and for Kerala.</p>
          </div>
          <nav aria-label="Footer">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-sun">Navigate</p>
            <ul className="mt-4 grid grid-cols-2 gap-2">
              {links.map((l) => (
                <li key={l.href}><a href={l.href} className="font-medium hover:text-sun hover:underline">{l.label}</a></li>
              ))}
            </ul>
          </nav>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-sun">Contact</p>
            {contactEmail ? (
              <a href={`mailto:${contactEmail}`} className="mt-4 inline-flex items-center gap-2 break-all font-medium hover:text-sun" data-testid="link-footer-email">
                <Mail className="h-4 w-4 shrink-0" aria-hidden /> {contactEmail}
              </a>
            ) : (
              <a href="#contact" className="mt-4 inline-flex items-center gap-2 font-medium hover:text-sun">
                <Mail className="h-4 w-4" aria-hidden /> Use the contact form
              </a>
            )}
          </div>
        </div>
        <div className="mt-12 flex flex-col justify-between gap-3 border-t border-snow/20 pt-6 text-sm text-snow/60 sm:flex-row">
          <p>&copy; {year} Kandetham. All rights reserved.</p>
          <p className="font-bold text-sun">Made for communities.</p>
        </div>
      </div>
    </footer>
  );
}
