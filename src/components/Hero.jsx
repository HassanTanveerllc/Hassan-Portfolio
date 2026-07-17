
export default function Hero() {
  return (
    <section className="min-h-screen bg-[#0C0C0C] flex flex-col justify-end relative overflow-hidden"
      style={{ padding: "0 80px 120px" }}>

      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#C9A84C]/30 to-transparent" />

      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-serif select-none pointer-events-none whitespace-nowrap"
        style={{ fontSize: "clamp(140px, 22vw, 320px)", color: "transparent", WebkitTextStroke: "1px rgba(201,168,76,0.04)", letterSpacing: "-6px" }}>
        HASSAN
      </div>

      <div className="flex items-center gap-5 mb-10">
        <span className="w-10 h-[1px] bg-[#C9A84C]" />
        <span className="text-[10px] tracking-[0.5em] uppercase text-[#C9A84C]">
          Full Stack Web Developer — Qatar
        </span>
      </div>

      <h1 className="font-serif text-cream leading-[0.88] mb-20"
        style={{ fontSize: "clamp(64px, 11vw, 160px)", letterSpacing: "-4px" }}>
        Crafting
        <em className="block italic text-[#C9A84C]"
          style={{ paddingLeft: "clamp(60px, 9vw, 160px)" }}>
          Digital Worlds.
        </em>
      </h1>

      <div className="flex flex-col md:flex-row justify-between md:items-end gap-8 pt-12 border-t border-white/[0.06]">

        <p className="text-[15px] leading-[2] text-white/35 max-w-[320px]">
          I build clean, fast, and purposeful web experiences using the MERN stack — from pixel-perfect frontends to scalable backends.
        </p>

        <div className="flex flex-col md:flex-row gap-3 md:gap-5">
          <a href="#projects"
            className="bg-[#C9A84C] text-[#0C0C0C] text-center md:w-[160px] w-full font-medium rounded-md text-[10px] tracking-[0.3em] uppercase hover:bg-[#F0EDE8] transition-colors duration-300"
            style={{ padding: "15px 0" }}>
            View Work
          </a>
          <a href="#contact"
            className="border border-white/20 text-[#F0EDE8] md:w-[160px] w-full rounded-md text-center text-[10px] tracking-[0.3em] uppercase hover:border-[#C9A84C] hover:text-[#C9A84C] transition-all duration-300"
            style={{ padding: "15px 0" }}>
            Contact
          </a>
        </div>

      </div>
    </section>
  );
}
