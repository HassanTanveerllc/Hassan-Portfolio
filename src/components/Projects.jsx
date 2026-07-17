
const projects = [
  { num: "01", name: "Noir E-Commerce",   desc: "Full-stack fashion store with cart, authentication, and product management.", tech: ["React", "Node.js", "MongoDB"], bg: "linear-gradient(135deg,#0d0d0d,#1a1a2e)" },
  { num: "02", name: "Portfolio Website", desc: "Personal portfolio built with React and Tailwind — clean, dark, and minimal.",  tech: ["React", "Tailwind", "Vercel"],   bg: "linear-gradient(135deg,#0a0a0a,#1c1a14)" },
  { num: "03", name: "Task Manager App",  desc: "Full-stack productivity app with JWT auth and real-time updates.",             tech: ["MERN Stack", "JWT"],             bg: "linear-gradient(135deg,#0d0d0d,#0f1a0f)" },
  { num: "04", name: "Weather Dashboard", desc: "Real-time weather app fetching live data from OpenWeather API.",               tech: ["React", "REST API"],             bg: "linear-gradient(135deg,#111111,#1a1218)" },
];

export default function Projects() {
  return (
    <section id="projects" className="bg-[#0C0C0C] border-t border-white/[0.06]"
      style={{ padding: "80px 24px" }}>
      <div className="flex items-center gap-4 mb-12">
        <span className="text-[10px] tracking-[0.5em] uppercase text-white/35">Selected Work</span>
        <span className="flex-1 h-[1px] bg-white/[0.06]" />
        <span className="text-[10px] tracking-[0.3em] uppercase text-[#C9A84C]">{projects.length} Projects</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {projects.map((p) => (
          <div key={p.num} className="group relative overflow-hidden cursor-pointer bg-[#0a0a0a] rounded-sm">

            <div className="relative overflow-hidden" style={{ paddingTop: "65%" }}>
              <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-[1.04] flex items-center justify-center"
                style={{ background: p.bg }}>
                <div className="w-1/2 h-1/2 border border-white/[0.04] rotate-12 absolute" />
                <div className="w-1/3 h-1/3 border border-white/[0.06] -rotate-6 absolute" />
                <span className="font-serif italic absolute text-white/[0.04]"
                  style={{ fontSize: "clamp(14px, 2vw, 18px)", letterSpacing: "6px", bottom: "28%" }}>
                  {p.name}
                </span>
              </div>
            </div>

            {/* Info */}
            <div className="absolute bottom-0 left-0 right-0"
              style={{ padding: "28px 24px 24px", background: "linear-gradient(to top, rgba(0,0,0,0.95) 0%, transparent 100%)" }}>
              <div className="font-serif italic text-[#C9A84C] mb-1" style={{ fontSize: "11px" }}>{p.num}</div>
              <div className="font-serif text-cream mb-2" style={{ fontSize: "clamp(16px, 4vw, 24px)", letterSpacing: "-0.5px" }}>
                {p.name}
              </div>
              <p className="text-white/30 leading-[1.7] mb-3 hidden md:block" style={{ fontSize: "12px" }}>
                {p.desc}
              </p>
              <div className="flex gap-2 flex-wrap">
                {p.tech.map((t) => (
                  <span key={t} className="text-[9px] tracking-[0.2em] uppercase text-[#C9A84C]/60 border border-[#C9A84C]/20 px-2 py-1">
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <div className="absolute top-4 right-4 w-8 h-8 border border-white/15 flex items-center justify-center text-cream text-sm opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
              ↗
            </div>

          </div>
        ))}
      </div>
    </section>
  );
}
