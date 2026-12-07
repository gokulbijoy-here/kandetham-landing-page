import { Camera, Sparkles, Handshake, ArrowRight } from "lucide-react";

const steps = [
  { n: "01", title: "REPORT", icon: Camera, body: "Lost something? Submit its details, description and image through Kandetham." },
  { n: "02", title: "DISCOVER", icon: Sparkles, body: "Browse reported items and let AI-assisted matching help identify potentially relevant items." },
  { n: "03", title: "RECONNECT", icon: Handshake, body: "Connect with the person who reported the item and work towards getting it back." },
];

export function HowItWorks() {
  return (
    <section id="how" className="on-ink relative overflow-hidden border-b-[3px] border-ink bg-ink py-20 text-snow md:py-28">
      <div aria-hidden className="absolute -right-20 top-10 h-64 w-64 rounded-full border-[3px] border-sun/30" />
      <div aria-hidden className="absolute -right-6 top-24 h-32 w-32 rotate-12 border-[3px] border-sun/30" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="reveal max-w-3xl">
          <p className="inline-block border-2 border-sun px-3 py-1 text-xs font-bold tracking-[0.2em] text-sun">02 / THE PROCESS</p>
          <h2 className="font-display mt-6 text-[clamp(2.2rem,6vw,4.5rem)] leading-[0.95]">
            THREE STEPS.<br /><span className="text-sun">ONE HAPPY RETURN.</span>
          </h2>
        </div>

        <ol className="mt-16 grid gap-6 lg:grid-cols-3">
          {steps.map((s, i) => (
            <li
              key={s.n}
              className={`reveal relative ${i === 1 ? "lg:mt-12" : ""} ${i === 2 ? "lg:mt-24" : ""}`}
              style={{ transitionDelay: `${i * 120}ms` }}
            >
              <article className="group h-full border-[3px] border-sun bg-ink-2 p-7 shadow-[6px_6px_0_#FACC15] transition-transform hover:-translate-y-1" data-testid={`card-step-${s.n}`}>
                <div className="flex items-end justify-between">
                  <span className="font-display text-[6.5rem] leading-[0.8] text-sun">{s.n}</span>
                  <span className="grid h-14 w-14 place-items-center border-[3px] border-sun bg-sun text-ink transition-transform group-hover:-rotate-6">
                    <s.icon className="h-7 w-7" aria-hidden />
                  </span>
                </div>
                <h3 className="font-display mt-8 text-3xl tracking-tight">{s.title}</h3>
                <p className="mt-3 leading-relaxed text-snow/75">{s.body}</p>
              </article>
              {i < 2 && (
                <ArrowRight aria-hidden className="absolute -right-5 top-1/2 z-10 hidden h-8 w-8 text-sun lg:block" />
              )}
            </li>
          ))}
        </ol>
        <p className="reveal mt-14 max-w-2xl text-sm text-snow/60">
          AI suggestions help narrow the search. They are not a guarantee — the final confirmation always happens between people.
        </p>
      </div>
    </section>
  );
}
