import { Search, MapPin, Sparkles, KeyRound, Wallet, Backpack, Bell } from "lucide-react";

const items = [
  { icon: Wallet, name: "Brown leather wallet", place: "Ernakulam South", tag: "LOST", tone: "bg-chili text-snow" },
  { icon: KeyRound, name: "Bike keys, red tag", place: "MG Road, Kochi", tag: "FOUND", tone: "bg-leaf text-snow" },
  { icon: Backpack, name: "Blue school bag", place: "Thampanoor", tag: "LOST", tone: "bg-chili text-snow" },
];

export function PhoneMockup() {
  return (
    <figure className="relative mx-auto w-full max-w-[340px]" aria-label="Conceptual illustration of the Kandetham app">
      {/* geometric decor */}
      <div aria-hidden className="absolute -left-10 top-10 h-28 w-28 rounded-full border-[3px] border-ink bg-snow" />
      <div aria-hidden className="spin-slow absolute -right-8 -top-6 h-24 w-24 border-[3px] border-ink bg-ink [clip-path:polygon(50%_0,61%_35%,98%_35%,68%_57%,79%_91%,50%_70%,21%_91%,32%_57%,2%_35%,39%_35%)]" />
      <div aria-hidden className="stripe absolute -bottom-6 -right-6 h-20 w-36 border-[3px] border-ink" />

      {/* phone */}
      <div className="relative rounded-[2.6rem] border-[3px] border-ink bg-ink p-2.5 shadow-[12px_12px_0_#111]">
        <div className="relative overflow-hidden rounded-[2rem] border-2 border-ink bg-paper">
          <div className="flex items-center justify-between bg-ink px-5 pb-2 pt-3 text-[10px] font-bold text-paper">
            <span>9:41</span>
            <span className="h-4 w-20 rounded-full bg-ink-2" />
            <span>4G</span>
          </div>
          <div className="space-y-3 p-4">
            <div className="flex items-center justify-between">
              <span className="font-display text-base">KANDETHAM</span>
              <Bell className="h-4 w-4" aria-hidden />
            </div>
            <div className="flex items-center gap-2 border-2 border-ink bg-snow px-3 py-2 text-xs text-ink/60">
              <Search className="h-3.5 w-3.5" aria-hidden /> Search wallets, keys, phones…
            </div>
            <div className="relative overflow-hidden border-2 border-ink bg-sun p-3">
              <div aria-hidden className="scan absolute inset-x-0 top-0 h-0.5 bg-ink/60" />
              <p className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest">
                <Sparkles className="h-3 w-3" aria-hidden /> Possible match
              </p>
              <p className="mt-1 text-sm font-bold leading-tight">Your lost wallet looks similar to an item found near you</p>
              <div className="mt-2 flex gap-2">
                <span className="grid h-10 w-10 place-items-center border-2 border-ink bg-snow"><Wallet className="h-5 w-5" aria-hidden /></span>
                <span className="grid h-10 w-10 place-items-center border-2 border-ink bg-snow"><Wallet className="h-5 w-5" aria-hidden /></span>
                <span className="ml-auto self-end border-2 border-ink bg-ink px-2 py-1 text-[10px] font-bold text-sun">VIEW</span>
              </div>
            </div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-ink/60">Near you</p>
            <ul className="space-y-2">
              {items.map((it) => (
                <li key={it.name} className="flex items-center gap-2.5 border-2 border-ink bg-snow p-2">
                  <span className="grid h-9 w-9 shrink-0 place-items-center border-2 border-ink bg-paper">
                    <it.icon className="h-4 w-4" aria-hidden />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-xs font-bold">{it.name}</span>
                    <span className="flex items-center gap-1 text-[10px] text-ink/60"><MapPin className="h-2.5 w-2.5" aria-hidden />{it.place}</span>
                  </span>
                  <span className={`border border-ink px-1.5 py-0.5 text-[9px] font-bold ${it.tone}`}>{it.tag}</span>
                </li>
              ))}
            </ul>
            <div className="grid grid-cols-2 gap-2 pt-1">
              <span className="border-2 border-ink bg-ink py-2 text-center text-[11px] font-bold text-sun">REPORT LOST</span>
              <span className="border-2 border-ink bg-snow py-2 text-center text-[11px] font-bold">REPORT FOUND</span>
            </div>
          </div>
        </div>
      </div>

      {/* floating labels */}
      <span style={{ ["--r" as string]: "-8deg" }} className="float absolute -left-6 top-[38%] border-[3px] border-ink bg-chili px-3 py-1.5 font-display text-sm text-snow shadow-[4px_4px_0_#111] sm:-left-14">
        LOST ITEM
      </span>
      <span style={{ ["--r" as string]: "6deg" }} className="float-d absolute -right-4 top-[22%] border-[3px] border-ink bg-snow px-3 py-1.5 font-display text-sm shadow-[4px_4px_0_#111] sm:-right-12">
        FOUND ITEM
      </span>
      <span style={{ ["--r" as string]: "-4deg" }} className="float absolute -right-2 bottom-[18%] flex items-center gap-1.5 border-[3px] border-ink bg-ink px-3 py-1.5 font-display text-sm text-sun shadow-[4px_4px_0_#fff] sm:-right-10">
        <span className="pulse-dot h-2 w-2 rounded-full bg-sun" aria-hidden /> AI MATCH
      </span>

      <figcaption className="mt-8 text-center text-[11px] font-bold uppercase tracking-[0.18em] text-ink/70">
        Conceptual illustration — not an actual app screenshot
      </figcaption>
    </figure>
  );
}
