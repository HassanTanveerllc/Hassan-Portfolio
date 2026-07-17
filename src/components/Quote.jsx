export default function Quote() {
  return (
    <section className="bg-[#0f0f0f] border-t border-white/[0.06] flex flex-col items-center text-center relative overflow-hidden"
      style={{ padding: "160px 80px" }}>

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-serif select-none pointer-events-none whitespace-nowrap"
        style={{ fontSize: "clamp(100px, 16vw, 220px)", color: "transparent", WebkitTextStroke: "1px rgba(201,168,76,0.04)", letterSpacing: "-4px" }}>
        DREAM
      </div>

      <div className="flex items-center gap-5 mb-14 relative z-10">
        <span className="w-12 h-[1px] bg-[#C9A84C]/40" />
        <span className="w-2 h-2 bg-[#C9A84C] rotate-45" />
        <span className="w-12 h-[1px] bg-[#C9A84C]/40" />
      </div>

      <p className="font-serif italic text-cream leading-[1.4] relative z-10 mb-14"
        style={{ fontSize: "clamp(26px, 4vw, 52px)", maxWidth: "860px" }}>
        "The best investment you can make is in yourself — your skills, your craft, your vision."
      </p>

      <div className="flex items-center gap-5 relative z-10">
        <span className="w-10 h-[1px] bg-[#C9A84C]" />
        <span className="text-[10px] tracking-[0.5em] uppercase text-[#C9A84C]">Hassan — Web Developer,</span>
        <span className="w-10 h-[1px] bg-[#C9A84C]" />
      </div>
    </section>
  );
}
