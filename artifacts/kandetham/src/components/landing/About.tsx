import { Users, ScanSearch, Hand } from "lucide-react";

const principles = [
  { icon: Users, title: "Community Driven", body: "Neighbours, commuters and students looking out for each other. Every report widens the circle of eyes.", bg: "bg-sun", rot: "md:-rotate-1" },
  { icon: ScanSearch, title: "AI Assisted Matching", body: "Images and descriptions are compared to surface items that might be yours. Suggestions, not promises.", bg: "bg-ink text-paper", rot: "md:translate-y-8" },
  { icon: Hand, title: "Simple & Accessible", body: "A few taps to report. Clear words, big buttons, nothing to figure out when you are already stressed.", bg: "bg-snow", rot: "md:rotate-1" },
];

export function About() {
  return (
    <section id="about" className="relative border-b-[3px] border-ink bg-paper py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <div className="reveal">
            <p className="inline-block border-2 border-ink bg-sun px-3 py-1 text-xs font-bold tracking-[0.2em]">01 / ABOUT US</p>
            <h2 className="font-display mt-6 text-[clamp(2.2rem,6vw,4.5rem)] leading-[0.95]">
              LOST ITEMS SHOULDN&apos;T <span className="underline decoration-sun decoration-[10px] underline-offset-[6px]">STAY LOST.</span>
            </h2>
          </div>
          <div className="reveal space-y-5 self-end text-lg leading-relaxed">
            <p>Kandetham is a community-focused Lost &amp; Found platform designed to help people report missing belongings and discover items reported by others.</p>
            <p className="border-l-[6px] border-sun pl-5 text-ink/80">
              Using AI-assisted image and description matching, Kandetham aims to make the process of finding lost belongings smarter, simpler and more accessible.
            </p>
          </div>
        </div>

        <ul className="mt-16 grid gap-8 md:grid-cols-3 md:gap-6">
          {principles.map((p, i) => (
            <li key={p.title} className={`reveal ${p.rot}`} style={{ transitionDelay: `${i * 90}ms` }}>
              <article className={`brut group h-full p-7 transition-transform hover:-translate-y-1 ${p.bg}`} data-testid={`card-principle-${i}`}>
                <div className="flex items-start justify-between">
                  <span className={`grid h-14 w-14 place-items-center border-[3px] ${i === 1 ? "border-sun bg-sun text-ink" : "border-ink bg-paper"} transition-transform group-hover:rotate-6`}>
                    <p.icon className="h-7 w-7" aria-hidden />
                  </span>
                  <span className="font-display text-4xl opacity-30">0{i + 1}</span>
                </div>
                <h3 className="font-display mt-8 text-2xl">{p.title}</h3>
                <p className={`mt-3 leading-relaxed ${i === 1 ? "text-paper/80" : "text-ink/75"}`}>{p.body}</p>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
