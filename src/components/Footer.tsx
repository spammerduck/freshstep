import { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setEmail("");
      }, 3000);
    }
  };

  return (
    <footer className="border-t border-[#0066ff]/8 py-14 md:py-20 bg-white">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid md:grid-cols-12 gap-10">
          <div className="md:col-span-4">
            <a href="#" className="flex items-center gap-2.5 group">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-[#0066ff] to-[#003d99] grid place-items-center shadow-md shadow-[#0066ff]/25 transition-all duration-500 group-hover:shadow-lg group-hover:shadow-[#0066ff]/40 group-hover:scale-105">
                <svg viewBox="0 0 24 24" className="h-4 w-4 text-white transition-transform duration-500 group-hover:rotate-12" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 17h18" />
                  <path d="M5 17l1-5a2 2 0 0 1 2-1.5h2.5a2 2 0 0 0 1.5-.7L14 8h2a3 3 0 0 1 3 3v3" />
                  <path d="M8 17v2" />
                  <path d="M16 17v2" />
                </svg>
              </div>
              <div>
                <div className="font-display text-base font-semibold text-[#0a1929] transition-colors duration-300 group-hover:text-[#0066ff]">FreshStep</div>
                <div className="text-[9px] uppercase tracking-[0.22em] text-[#0066ff] mt-0.5">UV-C</div>
              </div>
            </a>
            <p className="mt-5 text-[13px] text-[#64748b] max-w-xs leading-relaxed">
              A new, clean step toward a healthier future. From oil rigs to living rooms.
            </p>
          </div>

          {[
            { title: "Product", links: ["Lite", "Pro", "Station", "For business"] },
            { title: "Technology", links: ["UV-C explained", "ATEX compliance", "3D scanning", "Specs"] },
            { title: "Company", links: ["About", "Press", "Careers", "Contact"] },
          ].map((c) => (
            <div key={c.title} className="md:col-span-2">
              <div className="text-[11px] font-mono uppercase tracking-widest text-[#64748b] mb-4">{c.title}</div>
              <ul className="space-y-2.5">
                {c.links.map((l) => (
                  <li key={l}>
                    <a href="#" className="text-[13px] text-[#1e3a5f] hover:text-[#0066ff] transition-colors duration-300 inline-block hover:translate-x-1 transform-gpu" style={{ transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)" }}>
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="md:col-span-2">
            <div className="text-[11px] font-mono uppercase tracking-widest text-[#64748b] mb-4">Newsletter</div>
            <p className="text-[12px] text-[#64748b] mb-3">Production updates, no spam.</p>
            <form onSubmit={onSubmit} className="space-y-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className={`w-full h-9 rounded-full bg-[#f5f8fc] border px-4 text-[12px] text-[#0a1929] placeholder:text-[#64748b] focus:outline-none focus:ring-2 focus:ring-[#0066ff]/30 transition-all duration-300 ${
                  submitted ? "border-emerald-400/60 bg-emerald-400/5" : "border-[#0066ff]/15 hover:border-[#0066ff]/30 focus:bg-white"
                }`}
                required
              />
              <button
                type="submit"
                className="w-full h-9 rounded-full bg-[#0066ff] text-white text-[12px] font-medium hover:bg-[#003d99] transition-all duration-400 active:scale-95"
                style={{ transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)" }}
              >
                {submitted ? "Subscribed ✓" : "Subscribe"}
              </button>
            </form>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-[#0066ff]/8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[12px] text-[#64748b]">
          <div>© 2025 FreshStep Labs, Inc. All rights reserved.</div>
          <div className="flex gap-5">
            {["Privacy", "Terms", "Cookies", "HSE compliance"].map((l) => (
              <a key={l} href="#" className="hover:text-[#0066ff] transition-colors duration-300">{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}