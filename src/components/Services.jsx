const services = [
  { num: "1",   name: "Frontend Development", desc: "Pixel-perfect UIs with React and Tailwind — fast, responsive, and elegant." },
  { num: "2",  name: "Backend Development",  desc: "Scalable REST APIs with Node.js and Express, connected to MongoDB." },
  { num: "3", name: "Full Stack MERN Apps",  desc: "End-to-end web applications — from database to deployed product." },
  { num: "4",  name: "UI / UX Design",        desc: "Clean, minimal design with a focus on user experience and visual clarity." },
  { num: "5",   name: "Freelance Projects",    desc: "Available for remote and Qatar-based client work on a project basis." },
];

export default function Services() {
  return (
    <section id="skills" className="bg-[#141414] border-t border-white/[0.06]" style={{ padding: "140px 80px" }}>

      <div className="flex items-center gap-4 mb-20">
        <span className="text-[10px] tracking-[0.5em] uppercase text-white/35">What I Do</span>
        <span className="flex-1 h-[1px] bg-white/[0.06]" />
      </div>

      <div className="border-t border-white/[0.06]">
        {services.map((s) => (
          <div key={s.num}
            className="group grid border-b border-white/[0.06] cursor-default transition-all duration-400 hover:pl-8"
            style={{ gridTemplateColumns: "60px 1fr 1fr", padding: "48px 0" }}>
            <span className="font-serif italic text-[14px] text-white/35 group-hover:text-[#C9A84C] transition-colors duration-300 self-center">
              {s.num}
            </span>
            <span className="font-serif text-cream group-hover:text-[#C9A84C] transition-colors duration-300 self-center"
              style={{ fontSize: "clamp(24px, 3vw, 42px)", letterSpacing: "-0.5px" }}>
              {s.name}
            </span>
            <span className="text-[14px] leading-[1.9] text-white/30 self-center" style={{ paddingLeft: "40px" }}>
              {s.desc}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
