
const items = [
  "React", "Node.js", "MongoDB", "Express",
  "JavaScript", "Tailwind CSS", "REST APIs", "Git & GitHub",
  "HTML & CSS", "MERN Stack",
];

export default function Marquee() {
  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div className="border-t border-b border-white/[0.07] overflow-hidden bg-[#0C0C0C]" style={{padding: "12px 0"}}>
      <div style={{ display: "flex", animation: "marquee 24s linear infinite", whiteSpace: "nowrap" }}>
        {repeated.map((item, i) => (
          <span key={i} className="inline-flex items-center flex-shrink-0">
            <span className="text-[10px] tracking-[0.5em] uppercase text-[#444]" style={{padding: "0 24px"}}>
              {item}
            </span>
            <span className="w-1 h-1 rounded-full bg-[#C9A84C]/40 flex-shrink-0" style={{margin: "0 24px"}} />
          </span>
        ))}
      </div>
      <style>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
