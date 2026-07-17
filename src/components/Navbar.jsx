
import { useState, useEffect } from "react";

const links = ["About", "Skills", "Projects", "Contact"];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [menuOpen]);

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 flex justify-between items-center transition-all duration-500 ${scrolled ? "bg-[#0C0C0C]/95 backdrop-blur-sm border-b border-white/[0.06]" : "bg-transparent"}`}
        style={{ padding: "24px 22px" }}>

        <div style={{ fontFamily: "Italiana, serif", fontSize: "20px", letterSpacing: "0.4em", color: "#F0EDE8", textTransform: "uppercase" }}>
          Hassan
        </div>

        <ul className="hidden md:flex gap-10 list-none items-center">
          {links.map((link) => (
            <li key={link}>
              <a href={`#${link.toLowerCase()}`}
                className="text-white text-[11px] tracking-[0.3em] uppercase hover:text-[#C9A84C] transition-colors duration-300">
                {link}
              </a>
            </li>
          ))}
          <li>
            <a href="#contact"
            className="text-[10px] tracking-[0.3em] uppercase bg-[#C9A84C] text-[#0C0C0C] rounded-md hover:bg-[#F0EDE8] transition-all duration-300"
              style={{ padding: "12px 28px" }}>
              Hire Me
            </a>
          </li>
        </ul>

    
        <button
          className="md:hidden flex flex-col gap-[6px] cursor-pointer z-50 relative"
          onClick={() => setMenuOpen(!menuOpen)}
          style={{ background: "none", border: "none", padding: "4px" }}
        >
          <span className={`block w-6 h-[1px] bg-[#F0EDE8] transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-[7px]" : ""}`} />
          <span className={`block w-6 h-[1px] bg-[#F0EDE8] transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`block w-6 h-[1px] bg-[#F0EDE8] transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-[7px]" : ""}`} />
        </button>

      </nav>

      <div
        className="fixed inset-0 z-40 md:hidden transition-all duration-500"
        style={{
          backgroundColor: "rgba(0,0,0,0.6)",
          opacity: menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? "auto" : "none",
        }}
        onClick={() => setMenuOpen(false)}
      />

    
      <div
        className="fixed top-0 right-0 bottom-0 z-50 md:hidden flex flex-col justify-center"
        style={{
          width: "75%",
          backgroundColor: "#111111",
          borderLeft: "1px solid rgba(255,255,255,0.06)",
          transform: menuOpen ? "translateX(0)" : "translateX(100%)",
          transition: "transform 0.5s cubic-bezier(0.77, 0, 0.18, 1)",
          padding: "60px 48px",
        }}
      >
    
        {links.map((link, i) => (
          <a
            key={link}
            href={`#${link.toLowerCase()}`}
            onClick={() => setMenuOpen(false)}
            style={{
              textDecoration: "none",
              padding: "24px 0",
              borderBottom: "1px solid rgba(255,255,255,0.06)",
              display: "flex",
              alignItems: "center",
              gap: "20px",
            }}
          >
            <span style={{
              fontFamily: "Georgia, serif",
              fontSize: "11px",
              fontStyle: "italic",
              color: "#C9A84C",
              opacity: 0.6,
              minWidth: "20px",
            }}>
              0{i + 1}
            </span>
            <span style={{
              fontFamily: "Georgia, serif",
              fontSize: "clamp(28px, 6vw, 40px)",
              color: "#F0EDE8",
              letterSpacing: "-0.5px",
              transition: "color 0.3s",
            }}
              onMouseEnter={e => e.target.style.color = "#C9A84C"}
              onMouseLeave={e => e.target.style.color = "#F0EDE8"}
            >
              {link}
            </span>
          </a>
        ))}

      
        <a
          href="#contact"
          onClick={() => setMenuOpen(false)}
          style={{
            marginTop: "40px",
            padding: "18px 0",
            backgroundColor: "#C9A84C",
            color: "#0C0C0C",
            textAlign: "center",
            fontSize: "10px",
            letterSpacing: "0.4em",
            textTransform: "uppercase",
            textDecoration: "none",
            borderRadius: "6px",
            transition: "background 0.3s",
          }}
          onMouseEnter={e => e.currentTarget.style.backgroundColor = "#F0EDE8"}
          onMouseLeave={e => e.currentTarget.style.backgroundColor = "#C9A84C"}
        >
          Hire Me
        </a>
        <div style={{
          position: "absolute",
          bottom: "40px",
          left: "48px",
          fontSize: "10px",
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          color: "rgba(255,255,255,0.2)",
        }}>
          Achive the Dreams never give up
        </div>
      </div>
    </>
  );
}
