import { useEffect, useState } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ids = ["solution", "how", "products", "faq"];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const links = [
    { l: "Solution", h: "#solution" },
    { l: "How it works", h: "#how" },
    { l: "Products", h: "#products" },
    { l: "FAQ", h: "#faq" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 ${
        scrolled
          ? "backdrop-blur-xl bg-white/85 border-b border-[#0066ff]/8 py-2"
          : "bg-transparent py-4"
      }`}
      style={{ transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)" }}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 transition-all duration-500">
        <a href="#" className="flex items-center gap-2.5 shrink-0 group">
          <div className="relative h-8 w-8 rounded-lg bg-gradient-to-br from-[#0066ff] to-[#003d99] grid place-items-center shadow-md shadow-[#0066ff]/25 transition-all duration-500 group-hover:shadow-lg group-hover:shadow-[#0066ff]/40 group-hover:scale-105">
            <svg viewBox="0 0 24 24" className="h-4 w-4 text-white transition-transform duration-500 group-hover:rotate-12" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round">
              <path d="M3 17h18" />
              <path d="M5 17l1-5a2 2 0 0 1 2-1.5h2.5a2 2 0 0 0 1.5-.7L14 8h2a3 3 0 0 1 3 3v3" />
              <path d="M8 17v2" />
              <path d="M16 17v2" />
            </svg>
          </div>
          <div className="leading-none">
            <div className="font-display text-[18px] font-semibold tracking-tight text-[#0a1929] transition-colors duration-300 group-hover:text-[#0066ff]">FreshStep</div>
            <div className="text-[9px] uppercase tracking-[0.22em] text-[#0066ff] mt-0.5">UV-C</div>
          </div>
        </a>

        <div className="hidden md:flex items-center gap-1">
          {links.map((l) => {
            const isActive = activeSection === l.h.slice(1);
            return (
              <a
                key={l.l}
                href={l.h}
                className={`relative px-4 py-2 text-[14px] transition-colors duration-300 ${
                  isActive ? "text-[#0066ff]" : "text-[#1e3a5f] hover:text-[#0066ff]"
                }`}
              >
                {l.l}
                <span
                  className={`absolute bottom-1 left-1/2 -translate-x-1/2 h-px bg-[#0066ff] transition-all duration-500 ${
                    isActive ? "w-6" : "w-0"
                  }`}
                  style={{ transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)" }}
                />
              </a>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <a href="#contact" className="btn-ghost hidden sm:inline-flex">Contact</a>
          <a href="#products" className="btn-primary">Pre-order</a>
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden h-10 w-10 grid place-items-center rounded-full border border-[#0066ff]/15 transition-all duration-300 hover:bg-[#dbeafe] hover:border-[#0066ff]/40 active:scale-95"
            aria-label="Menu"
          >
            <div className="relative h-3.5 w-4">
              <span className={`absolute left-0 right-0 h-px bg-[#0a1929] transition-all duration-300 ${open ? "top-1.5 rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 right-0 h-px bg-[#0a1929] top-1.5 transition-opacity duration-200 ${open ? "opacity-0" : "opacity-100"}`} />
              <span className={`absolute left-0 right-0 h-px bg-[#0a1929] transition-all duration-300 ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
            </div>
          </button>
        </div>
      </nav>

      <div
        className={`md:hidden overflow-hidden transition-all duration-500 ${
          open ? "max-h-96 border-t border-[#0066ff]/10 bg-white/95 backdrop-blur-xl" : "max-h-0"
        }`}
        style={{ transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)" }}
      >
        <div className="px-6 py-4 space-y-1">
          {links.map((l, i) => (
            <a
              key={l.l}
              href={l.h}
              onClick={() => setOpen(false)}
              className="block px-3 py-2.5 text-[15px] text-[#1e3a5f] hover:text-[#0066ff] rounded-lg hover:bg-[#dbeafe] transition-all duration-300"
              style={{
                transform: open ? "translateX(0)" : "translateX(-10px)",
                opacity: open ? 1 : 0,
                transition: `all 0.4s ${0.05 + i * 0.05}s cubic-bezier(0.22, 1, 0.36, 1)`,
              }}
            >
              {l.l}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}