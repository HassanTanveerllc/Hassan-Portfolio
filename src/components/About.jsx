
export default function About() {
  return (
    <section id="about" className="grid grid-cols-1 md:grid-cols-2 border-t border-white/[0.06]">

      <div className="bg-[#0f0f0f] border-r border-white/[0.06] flex flex-col justify-center"
        style={{ padding: "140px 80px" }}>
        <div className="flex items-center gap-4 mb-16">
          <span className="text-[10px] tracking-[0.5em] uppercase text-white/35">About Me</span>
          <span className="flex-1 h-[1px] bg-white/[0.06]" />
        </div>

        <div className="font-serif leading-none mb-6"
          style={{ fontSize: "clamp(100px, 14vw, 180px)", color: "transparent", WebkitTextStroke: "1px rgba(201,168,76,0.12)", letterSpacing: "-3px" }}>
          4 +
        </div>
        <div className="text-[10px] tracking-[0.4em] uppercase text-[#C9A84C] mb-14">Years in the Gulf</div>

        <h2 className="font-serif text-cream leading-[1.1] mb-10"
          style={{ fontSize: "clamp(32px, 4vw, 52px)" }}>
          Code is my<br />
          <em className="italic text-[#C9A84C]">language.</em>
        </h2>

        <p className="text-[15px] leading-[2] text-white/35" style={{ maxWidth: "380px" }}>
          Self-taught developer from Pakistan, based in Qatar. Started with a dream to reach — building skills one line of code at a time. No degree, just dedication and a lot of VS Code.
        </p>
      </div>

      <div className="bg-[#141414] flex flex-col justify-center" style={{ padding: "100px 75px" }}>
        <div className="flex items-center gap-4 mb-16">
          <span className="text-[10px] tracking-[0.5em] uppercase text-white/35">My Stack</span>
          <div className="flex-1 h-[1px] bg-white/[0.06]" />
        </div>
        
        <div className="grid grid-cols-2 gap-2" style={{marginBottom: "15px"}}>
          {["React", "Node.js", "MongoDB", "Express", "JavaScript", "Tailwind CSS", "Git & GitHub", "REST APIs"].map((skill) => (
            <div key={skill}
              className="px-8 py-6 border border-white/[0.06] text-[11px] tracking-[0.2em] uppercase text-white/35 hover:border-[#C9A84C]/50 hover:text-cream transition-all duration-300 cursor-default">
              {skill}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-4">
          {[["5+", "Projects"], ["4", "Years Gulf"], ["∞", "Passion"]].map(([n, l]) => (
            <div key={l} className="border border-white/[0.06] text-center" style={{ padding: "60px 5px"}}>
              <div className="font-serif text-[#C9A84C] mb-4" style={{ fontSize: "36px" }}>{n}</div>
              <div className="text-[10px] tracking-[0.2em] uppercase text-white/35">{l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}