
const links = [
  { label: "Email",    href: "mailto:hassan@email.com", sub: "mradeelllc@email.com"       },
  { label: "GitHub",   href: "#",                       sub: "github.com/hassan"       },
  { label: "LinkedIn", href: "#",                       sub: "linkedin.com/in/hassan"  },
  { label: "WhatsApp", href: "#",                       sub: "Available for projects"  },
];

export default function Contact() {
  return (
    <section id="contact" className="bg-[#0C0C0C] border-t border-white/[0.06]">

      {/* Mobile — 1 column, Desktop — 2 columns */}
      <div className="grid grid-cols-1 md:grid-cols-2">

        {/* Left */}
        <div className="border-b md:border-b-0 md:border-r border-white/[0.06] flex flex-col justify-center"
          style={{ padding: "80px 24px" }}>
          <div className="flex items-center gap-4 mb-12">
            <span className="text-[10px] tracking-[0.5em] uppercase text-[#444]">Get In Touch</span>
            <span className="flex-1 h-[1px] bg-white/[0.06]" />
          </div>

          <h2 className="font-serif text-cream leading-[0.95] mb-8"
            style={{ fontSize: "clamp(40px, 7vw, 96px)", letterSpacing: "-2px" }}>
            Let's build<br />
            <em className="italic text-[#C9A84C]">together.</em>
          </h2>

          <p className="text-[14px] leading-[2] text-white/35" style={{ maxWidth: "340px" }}>
            Available for freelance projects, remote work, and full-time opportunities in Qatar and worldwide.
          </p>
        </div>

        {/* Right */}
        <div className="flex flex-col justify-center"
          style={{ padding: "40px 24px" }}>
          {links.map((link) => (
            <a key={link.label} href={link.href}
              className="flex justify-between items-center border-b border-white/[0.06] group hover:pl-4 transition-all duration-300"
              style={{ padding: "28px 0" }}>
              <div>
                <div className="text-[10px] tracking-[0.4em] uppercase text-white/25 mb-1 group-hover:text-[#C9A84C] transition-colors duration-300">
                  {link.label}
                </div>
                <div className="text-[13px] md:text-[15px] text-white/40 group-hover:text-cream transition-colors duration-300">
                  {link.sub}
                </div>
              </div>
              <span className="text-[20px] text-white/35 group-hover:text-[#C9A84C] transition-colors duration-300">→</span>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
}
