import Image from "next/image";

export function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <span className={`relative block h-10 w-10 shrink-0 overflow-hidden border-[3px] ${dark ? "border-sun" : "border-ink"} bg-sun`}>
        <Image src="/brand/logo-mark.png" alt="" fill sizes="40px" className="object-cover" priority />
      </span>
      <span className={`font-display text-xl tracking-tight ${dark ? "text-sun" : "text-ink"}`}>KANDETHAM</span>
    </span>
  );
}
