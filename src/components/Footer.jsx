
export default function Footer() {
  return (
    <footer className="bg-[#080808] border-t border-white/[0.06] flex flex-col md:flex-row justify-between items-center gap-2"
      style={{ padding: "40px 24px" }}>

      <div className="font-italiana text-medium tracking-[0.3em] text-cream uppercase">
        Hassan
      </div>

      <div className="text-[10px] tracking-[0.2em] text-[#C9A84C]/50 uppercase">
        Achieve The dreams and more
      </div>

      <div className="text-[10px] tracking-[0.2em] text-white/40">
        © 2026 — Built with React & Tailwind
      </div>

    </footer>
  );
}
