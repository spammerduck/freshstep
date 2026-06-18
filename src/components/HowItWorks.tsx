import { useEffect, useState } from "react";
import { useReveal } from "../hooks/useReveal";

const steps = [
  { num: "01", title: "Insert", desc: "The user places the shoe into the special tray inside the device.", time: "0s" },
  { num: "02", title: "3D Scan", desc: "Internal sensors 3D-scan the shoe's interior shape in just 2 seconds.", time: "2s" },
  { num: "03", title: "Smart Path", desc: "The computer calculates the optimal robotic arm trajectory inside.", time: "3s" },
  { num: "04", title: "UV-C Delivery", desc: "The robotic arm delivers UV-C to the deepest, hardest-to-reach points.", time: "30s" },
  { num: "05", title: "Dose Control", desc: "Integrated sensors ensure no spot is left under-exposed.", time: "85s" },
  { num: "06", title: "Auto Report", desc: "The system logs the cycle to your central network — which shoe, when.", time: "89s" },
  { num: "07", title: "Green Light", desc: "A green LED signals the shoe is fully sterile and ready to wear.", time: "90s" },
];

export default function HowItWorks() {
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);
  const { ref, inView } = useReveal<HTMLDivElement>(0.1);

  useEffect(() => {
    const id = setInterval(() => setActive((a) => (a + 1) % steps.length), 2400);
    return () => clearInterval(id);
  }, []);

  const current = steps[active];
  const progress = ((active + 1) / steps.length) * 100;

  return (
    <section id="how" className="py-20 md:py-32 bg-white relative overflow-hidden">
      <div className="absolute inset-0 grid-bg-blue opacity-30 pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-6" ref={ref}>
        <div className={`grid md:grid-cols-12 gap-6 mb-14 transition-all duration-1000 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`} style={{ transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)" }}>
          <div className="md:col-span-5">
            <div className="text-[11px] uppercase tracking-[0.2em] text-[#0066ff]/70 mb-3">How it works</div>
            <h2 className="font-display text-4xl md:text-5xl leading-[1.02] text-[#0a1929]">
              Highly complex
              <br />
              <span className="font-serif italic font-normal text-[#0066ff]">engineering.</span>
              <br />
              Effortless for the user.
            </h2>
          </div>
          <div className="md:col-span-5 md:col-start-8 self-end">
            <p className="text-[15px] text-[#64748b] leading-relaxed">
              Seven steps, ninety seconds. The user does one thing — place the shoe. Everything
              else is automatic.
            </p>
          </div>
        </div>

        <div className={`grid md:grid-cols-12 gap-6 transition-all duration-1000 delay-200 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`} style={{ transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)" }}>
          {/* Left: timeline */}
          <div className="md:col-span-5 space-y-1">
            {steps.map((s, i) => {
              const isActive = active === i;
              const isHovered = hovered === i;
              return (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  onMouseEnter={() => setHovered(i)}
                  onMouseLeave={() => setHovered(null)}
                  className={`group w-full text-left flex items-start gap-4 rounded-2xl p-4 transition-all duration-500 border ${
                    isActive
                      ? "bg-white border-[#0066ff]/30 shadow-md shadow-[#0066ff]/10 translate-x-1"
                      : isHovered
                      ? "bg-white/60 border-[#0066ff]/10 translate-x-0.5"
                      : "border-transparent bg-transparent"
                  }`}
                  style={{ transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)" }}
                >
                  <div className={`font-mono text-[11px] w-8 mt-0.5 shrink-0 transition-all duration-500 ${
                    isActive ? "text-[#0066ff] scale-110" : "text-[#0066ff]/40"
                  }`}>
                    {s.num}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className={`text-sm font-medium transition-colors duration-300 ${
                        isActive ? "text-[#0a1929]" : "text-[#64748b]"
                      }`}>
                        {s.title}
                      </span>
                      <span className="text-[10px] font-mono text-[#64748b]/60">· {s.time}</span>
                    </div>
                    <div
                      className={`text-[12px] text-[#64748b] mt-1.5 leading-relaxed transition-all duration-500 ${
                        isActive ? "opacity-100 max-h-20" : "opacity-0 max-h-0 overflow-hidden"
                      }`}
                      style={{ transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)" }}
                    >
                      {s.desc}
                    </div>
                  </div>
                  <div className={`mt-1.5 h-1.5 w-1.5 rounded-full shrink-0 transition-all duration-500 ${
                    isActive
                      ? "bg-[#0066ff] shadow-[0_0_12px_rgba(0,102,255,0.7)] scale-150"
                      : isHovered
                      ? "bg-[#0066ff]/50 scale-125"
                      : "bg-[#0066ff]/15"
                  }`} />
                </button>
              );
            })}
          </div>

          {/* Right: device visualization */}
          <div className="md:col-span-7">
            <div className="soft-card rounded-3xl p-6 md:p-8 relative overflow-hidden group hover-lift">
              <div className="flex items-center justify-between mb-6 text-[10px] font-mono text-[#64748b]">
                <div className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#4d94ff] transition-transform duration-500 group-hover:scale-125" />
                  <span className="h-1.5 w-1.5 rounded-full bg-[#4d94ff]/60" />
                  <span className="h-1.5 w-1.5 rounded-full bg-[#4d94ff]/30" />
                </div>
                <span>freshstep.app / console</span>
              </div>

              <div className="flex items-center gap-3 mb-6">
                <div className={`h-11 w-11 rounded-full grid place-items-center font-mono text-[12px] font-semibold transition-all duration-500 ${
                  active >= 5 ? "bg-emerald-500 text-white" : "bg-gradient-to-br from-[#0066ff] to-[#003d99] text-white"
                }`} key={active}>
                  {current.num}
                </div>
                <div>
                  <div className="text-[10px] font-mono uppercase tracking-widest text-[#0066ff]/60 transition-all duration-300">Step {active + 1} of 7</div>
                  <div className="font-display text-xl text-[#0a1929] leading-none mt-0.5 transition-all duration-300" key={`title-${active}`}>{current.title}</div>
                </div>
                <div className="ml-auto font-mono text-sm text-[#0066ff] num-tabular transition-all duration-300" key={`time-${active}`}>{current.time}</div>
              </div>

              <div
                className="aspect-[5/4] rounded-2xl relative overflow-hidden flex items-center justify-center transition-all duration-500"
                style={{ background: "linear-gradient(180deg, #f5f8fc 0%, #e8f0fc 100%)" }}
              >
                <svg viewBox="0 0 400 320" className="w-full h-full max-w-md" fill="none">
                  <defs>
                    <linearGradient id="hwArm" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0" stopColor="#ffffff" />
                      <stop offset="1" stopColor="#94a3b8" />
                    </linearGradient>
                    <linearGradient id="hwShoe" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0" stopColor="#ffffff" />
                      <stop offset="1" stopColor="#94a3b8" />
                    </linearGradient>
                    <linearGradient id="hwLaser" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0" stopColor="#0066ff" stopOpacity="0.8" />
                      <stop offset="1" stopColor="#0066ff" stopOpacity="0" />
                    </linearGradient>
                  </defs>

                  <rect x="50" y="40" width="300" height="240" rx="16" fill="#ffffff" stroke="#94a3b8" strokeWidth="1" />
                  <rect x="60" y="50" width="280" height="180" rx="10" fill="#f5f8fc" />

                  <g className={`transition-opacity duration-700 ${active >= 1 && active <= 2 ? "opacity-50" : "opacity-0"}`}>
                    {[0, 1, 2, 3, 4].map((i) => (
                      <line key={i} x1={120 + i * 20} y1="180" x2={120 + i * 20} y2="220" stroke="#0066ff" strokeWidth="0.5" />
                    ))}
                    {[0, 1, 2].map((i) => (
                      <line key={i} x1="120" y1={180 + i * 12} x2="220" y2={180 + i * 12} stroke="#0066ff" strokeWidth="0.5" />
                    ))}
                  </g>

                  <g>
                    <path d="M 120 220 L 118 215 Q 120 208 130 208 L 215 208 Q 225 208 228 215 L 226 220 Z" fill="#0a1929" />
                    <path d="M 130 208 Q 127 178 145 172 Q 180 168 205 172 Q 225 175 228 208 Z" fill="url(#hwShoe)" stroke="#0066ff" strokeWidth="0.5" />
                    <path d="M 145 192 L 195 184" stroke="#003d99" strokeWidth="1" opacity="0.6" />
                    <path d="M 150 198 L 198 190" stroke="#003d99" strokeWidth="1" opacity="0.5" />
                    <path d="M 155 204 L 200 196" stroke="#003d99" strokeWidth="1" opacity="0.4" />
                  </g>

                  <rect x="170" y="60" width="60" height="10" rx="3" fill="url(#hwArm)" stroke="#94a3b8" strokeWidth="0.5" />
                  <rect x="186" y="70" width="28" height="40" rx="6" fill="url(#hwArm)" stroke="#94a3b8" strokeWidth="0.5" />
                  <circle cx="200" cy="110" r="10" fill="#0a1929" />
                  <circle cx="200" cy="110" r="10" fill="none" stroke="#0066ff" strokeWidth="1.5" />
                  <circle cx="200" cy="110" r="3.5" fill="#0066ff" />
                  <rect x="120" y="105" width="80" height="10" rx="5" fill="url(#hwArm)" stroke="#94a3b8" strokeWidth="0.5" />
                  <rect x="80" y="90" width="44" height="40" rx="6" fill="#0a1929" />
                  <rect x="82" y="92" width="40" height="36" rx="5" fill="#051428" stroke="#0066ff" strokeWidth="1" />
                  <circle cx="102" cy="110" r="10" fill="#000000" />
                  <circle cx="102" cy="110" r="8" fill="none" stroke="#0066ff" strokeWidth="1" />
                  <circle cx="102" cy="110" r="5" fill="#4d94ff" opacity="0.7" />
                  <circle cx="102" cy="110" r="2" fill="#ffffff" />

                  <g className={`transition-opacity duration-700 ${active >= 3 && active <= 4 ? "opacity-100" : "opacity-0"}`}>
                    <line x1="102" y1="130" x2="102" y2="215" stroke="url(#hwLaser)" strokeWidth="2" />
                    <line x1="102" y1="130" x2="102" y2="215" stroke="#4d94ff" strokeWidth="0.5" opacity="0.7" />
                    <ellipse cx="102" cy="210" rx="50" ry="4" fill="#0066ff" opacity="0.35" />
                  </g>

                  <g className={`transition-all duration-700 ${active === 6 ? "opacity-100 scale-100" : "opacity-0 scale-50"}`} style={{ transformOrigin: "200px 160px" }}>
                    <circle cx="200" cy="160" r="22" fill="#10b981" />
                    <path d="M 190 160 L 198 168 L 212 154" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                  </g>

                  <text x="200" y="155" textAnchor="middle" fontSize="11" fill="#003d99" fontFamily="Inter, sans-serif" fontWeight="500" className={`transition-opacity duration-500 ${active === 0 ? "opacity-100" : "opacity-0"}`}>Insert shoe</text>
                  <text x="200" y="100" textAnchor="middle" fontSize="9" fill="#003d99" fontFamily="JetBrains Mono, monospace" letterSpacing="1" className={`transition-opacity duration-500 ${active === 1 ? "opacity-100" : "opacity-0"}`}>SCANNING...</text>

                  <g className={`transition-all duration-500 ${active === 5 ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2"}`}>
                    <rect x="120" y="100" width="160" height="44" rx="6" fill="#ffffff" opacity="0.95" stroke="#0066ff" strokeWidth="0.5" />
                    <text x="200" y="118" textAnchor="middle" fontSize="8" fill="#64748b" fontFamily="JetBrains Mono, monospace" letterSpacing="1">REPORT SENT</text>
                    <text x="200" y="135" textAnchor="middle" fontSize="11" fill="#003d99" fontFamily="Inter, sans-serif" fontWeight="600">#482 logged ✓</text>
                  </g>
                </svg>
              </div>

              <div className="mt-6">
                <div className="flex items-center justify-between text-[10px] font-mono text-[#64748b] mb-2">
                  <span>OVERALL CYCLE</span>
                  <span className="text-[#0066ff] font-medium num-tabular transition-all duration-500">{Math.round(progress)}%</span>
                </div>
                <div className="h-1.5 rounded-full bg-[#0066ff]/10 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#0066ff] to-[#4d94ff] transition-all duration-700"
                    style={{ width: `${progress}%`, transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)" }}
                  />
                </div>
                <div className="mt-3 flex items-center justify-between text-[10px] text-[#64748b] font-mono">
                  <span>00:00</span>
                  <span>TOTAL: 90s</span>
                  <span>01:30</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}