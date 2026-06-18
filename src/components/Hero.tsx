import { useEffect, useState, useRef } from "react";
import { useReveal, useMousePosition } from "../hooks/useReveal";

export default function Hero() {
  const [pct, setPct] = useState(0);
  const [mounted, setMounted] = useState(false);
  const mouse = useMousePosition();
  const { ref: heroRef } = useReveal<HTMLDivElement>(0.05);
  const visualRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 60);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const id = setInterval(() => {
      setPct((p) => (p >= 99.9 ? 0 : +(p + 0.4).toFixed(1)));
    }, 60);
    return () => clearInterval(id);
  }, []);

  const tiltStyle = (depth: number) => ({
    transform: `perspective(1200px) rotateY(${mouse.x * depth}deg) rotateX(${-mouse.y * depth}deg)`,
    transition: "transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)",
  });

  return (
    <section className="relative overflow-hidden bg-white pt-24 md:pt-32">
      <div className="hero-glow" />
      <div className="grid-bg-blue absolute inset-0 pointer-events-none opacity-50" />

      <div className="relative mx-auto max-w-7xl px-6 pb-16 md:pb-24">
        <div ref={heroRef} className="grid md:grid-cols-12 gap-8 md:gap-10 items-center">
          {/* Left content */}
          <div
            className={`md:col-span-6 transition-all duration-1000 ${
              mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
            style={{ transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)" }}
          >
            <div className="inline-flex items-center gap-2 rounded-full bg-[#dbeafe] border border-[#0066ff]/15 px-3 py-1.5 text-[11px] text-[#003d99] transition-all duration-500 hover:bg-[#c7defc] hover:border-[#0066ff]/30 hover:shadow-sm hover:shadow-[#0066ff]/10 cursor-default">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full rounded-full bg-[#0066ff] opacity-60 animate-ping-soft" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#0066ff]" />
              </span>
              B2B · B2C · Chemical-free UV-C
            </div>

            <h1 className="mt-6 font-display text-5xl md:text-6xl lg:text-[5.5rem] leading-[0.96] tracking-tight text-[#0a1929]">
              <span className="block overflow-hidden">
                <span className="inline-block transition-transform duration-1000 delay-100" style={{ transform: mounted ? "translateY(0)" : "translateY(100%)", transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)" }}>A new,</span>
              </span>
              <span className="block overflow-hidden">
                <span className="inline-block transition-transform duration-1000 delay-200" style={{ transform: mounted ? "translateY(0)" : "translateY(100%)", transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)" }}>cleaner step</span>
              </span>
              <span className="block overflow-hidden">
                <span className="inline-block font-serif italic font-normal text-[#0066ff] transition-transform duration-1000 delay-300" style={{ transform: mounted ? "translateY(0)" : "translateY(100%)", transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)" }}>
                  for everyone.
                </span>
              </span>
            </h1>

            <p
              className={`mt-6 text-[15px] text-[#64748b] max-w-md leading-relaxed transition-all duration-1000 delay-500 ${
                mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
              style={{ transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)" }}
            >
              FreshStep kills 99.9% of bacteria, fungi and odor inside shoes using
              medical-grade UV-C light and a precision robotic arm. No chemicals. From
              oil rigs to living rooms.
            </p>

            <div
              className={`mt-8 flex flex-wrap items-center gap-3 transition-all duration-1000 delay-700 ${
                mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
              style={{ transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)" }}
            >
              <a href="#products" className="btn-primary">
                Pre-order
                <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                  <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
                </svg>
              </a>
              <a href="#how" className="btn-ghost group">
                <span className="relative h-3.5 w-3.5">
                  <svg viewBox="0 0 24 24" fill="currentColor" className="absolute inset-0 transition-transform duration-500 group-hover:scale-110">
                    <polygon points="5 3 19 12 5 21 5 3" />
                  </svg>
                </span>
                How it works
              </a>
            </div>

            <div
              className={`mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] text-[#64748b] transition-all duration-1000 delay-[900ms] ${
                mounted ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              }`}
              style={{ transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)" }}
            >
              {[
                "ATEX-certified",
                "ISO 17025 tested",
                "Zero chemicals",
              ].map((t) => (
                <span key={t} className="flex items-center gap-1.5 transition-colors duration-300 hover:text-[#0066ff]">
                  <svg className="h-3.5 w-3.5 text-[#0066ff] transition-transform duration-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Right: product visual */}
          <div
            className={`md:col-span-6 transition-all duration-1000 delay-300 ${
              mounted ? "opacity-100 translate-x-0" : "opacity-0 translate-x-12"
            }`}
            style={{ transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)" }}
            ref={visualRef}
          >
            <div
              className="soft-card rounded-3xl overflow-hidden relative bg-gradient-to-br from-[#f5f8fc] to-[#e8f0fc] hover-lift"
              style={tiltStyle(1.5)}
            >
              <div className="relative aspect-[5/4]">
                {/* Top status */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-[10px] font-mono text-[#1e3a5f]/60 z-20">
                  <div className="flex items-center gap-1.5">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="absolute inline-flex h-full w-full rounded-full bg-[#0066ff] opacity-60 animate-ping-soft" />
                      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#0066ff]" />
                    </span>
                    FRESHSTEP · LIVE
                  </div>
                  <div>254nm · 4.2W</div>
                </div>

                {/* Animated gradient corner accents */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[#0066ff]/10 to-transparent opacity-0 transition-opacity duration-700 hover:opacity-100" />

                <svg viewBox="0 0 500 400" className="absolute inset-0 w-full h-full" fill="none">
                  <defs>
                    <radialGradient id="floor" cx="50%" cy="50%">
                      <stop offset="0%" stopColor="#94a3b8" stopOpacity="0.2" />
                      <stop offset="100%" stopColor="#94a3b8" stopOpacity="0" />
                    </radialGradient>
                    <linearGradient id="shelfG" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0" stopColor="#ffffff" />
                      <stop offset="1" stopColor="#cbd5e1" />
                    </linearGradient>
                    <linearGradient id="armG" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0" stopColor="#ffffff" />
                      <stop offset="1" stopColor="#94a3b8" />
                    </linearGradient>
                    <linearGradient id="shoe1g" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0" stopColor="#ffffff" />
                      <stop offset="1" stopColor="#e2e8f0" />
                    </linearGradient>
                    <linearGradient id="shoe2g" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0" stopColor="#f1f5f9" />
                      <stop offset="1" stopColor="#94a3b8" />
                    </linearGradient>
                    <linearGradient id="laserG" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0" stopColor="#0066ff" stopOpacity="0.9" />
                      <stop offset="1" stopColor="#0066ff" stopOpacity="0" />
                    </linearGradient>
                    <radialGradient id="laserGlow" cx="50%" cy="50%">
                      <stop offset="0%" stopColor="#0066ff" stopOpacity="0.4" />
                      <stop offset="100%" stopColor="#0066ff" stopOpacity="0" />
                    </radialGradient>
                  </defs>

                  <ellipse cx="250" cy="360" rx="200" ry="14" fill="url(#floor)" />

                  <rect x="60" y="290" width="380" height="14" rx="2" fill="url(#shelfG)" stroke="#94a3b8" strokeWidth="0.5" />
                  <rect x="60" y="304" width="380" height="40" rx="2" fill="#0a1929" opacity="0.08" />
                  <rect x="60" y="298" width="380" height="2" fill="#0066ff" opacity="0.7" />

                  <g>
                    <path d="M 110 292 L 108 287 Q 110 281 122 281 L 215 281 Q 227 281 230 287 L 228 292 Z" fill="#0a1929" />
                    <path d="M 120 281 Q 117 254 134 248 Q 170 242 196 248 Q 226 252 230 281 Z" fill="url(#shoe1g)" stroke="#94a3b8" strokeWidth="0.5" />
                    <path d="M 146 264 L 187 257" stroke="#0066ff" strokeWidth="1" opacity="0.6" />
                    <path d="M 152 270 L 190 263" stroke="#0066ff" strokeWidth="1" opacity="0.5" />
                    <path d="M 158 276 L 192 270" stroke="#0066ff" strokeWidth="1" opacity="0.4" />
                    <path d="M 128 272 Q 170 257 222 272" stroke="#0066ff" strokeWidth="1.5" fill="none" opacity="0.7" />
                  </g>

                  <g>
                    <path d="M 280 292 L 278 287 Q 280 281 292 281 L 385 281 Q 397 281 400 287 L 398 292 Z" fill="#0a1929" />
                    <path d="M 290 281 Q 287 254 304 248 Q 340 242 366 248 Q 396 252 400 281 Z" fill="url(#shoe2g)" stroke="#0066ff" strokeWidth="0.5" />
                    <path d="M 316 264 L 357 257" stroke="#003d99" strokeWidth="1" opacity="0.7" />
                    <path d="M 322 270 L 360 263" stroke="#003d99" strokeWidth="1" opacity="0.6" />
                    <path d="M 328 276 L 362 270" stroke="#003d99" strokeWidth="1" opacity="0.5" />
                    <path d="M 298 272 Q 340 257 392 272" stroke="#003d99" strokeWidth="1.5" fill="none" opacity="0.7" />
                  </g>

                  <rect x="210" y="50" width="80" height="14" rx="3" fill="url(#armG)" stroke="#94a3b8" strokeWidth="0.5" />
                  <circle cx="250" cy="57" r="2.5" fill="#0066ff" />
                  <circle cx="250" cy="57" r="5" fill="#0066ff" opacity="0.3" />

                  <rect x="232" y="64" width="36" height="56" rx="7" fill="url(#armG)" stroke="#94a3b8" strokeWidth="0.5" />

                  <circle cx="250" cy="120" r="13" fill="#0a1929" />
                  <circle cx="250" cy="120" r="13" fill="none" stroke="#0066ff" strokeWidth="2" />
                  <circle cx="250" cy="120" r="5" fill="#0066ff" />

                  <rect x="170" y="114" width="80" height="12" rx="6" fill="url(#armG)" stroke="#94a3b8" strokeWidth="0.5" />

                  <rect x="130" y="98" width="44" height="48" rx="7" fill="#0a1929" />
                  <rect x="132" y="100" width="40" height="44" rx="6" fill="#051428" stroke="#0066ff" strokeWidth="1.2" />
                  <circle cx="152" cy="122" r="11" fill="#000000" />
                  <circle cx="152" cy="122" r="9" fill="none" stroke="#0066ff" strokeWidth="1.2" />
                  <circle cx="152" cy="122" r="6" fill="#4d94ff" opacity="0.7" />
                  <circle cx="152" cy="122" r="2.5" fill="#ffffff" />
                  <circle cx="138" cy="108" r="1.2" fill="#10b981" />
                  <circle cx="143" cy="108" r="1.2" fill="#10b981" />
                  <circle cx="148" cy="108" r="1.2" fill="#0066ff" />
                  <text x="152" y="140" textAnchor="middle" fontSize="7" fill="#4d94ff" fontFamily="JetBrains Mono, monospace" fontWeight="700">UV-C</text>

                  <ellipse cx="152" cy="215" rx="80" ry="55" fill="url(#laserGlow)" />

                  <line x1="152" y1="146" x2="152" y2="285" stroke="url(#laserG)" strokeWidth="2.5" />
                  <line x1="152" y1="146" x2="152" y2="285" stroke="#4d94ff" strokeWidth="0.6" opacity="0.7" />
                  <ellipse cx="152" cy="280" rx="45" ry="3.5" fill="#0066ff" opacity="0.35" />
                  <ellipse cx="152" cy="280" rx="22" ry="2.5" fill="#4d94ff" opacity="0.6" />

                  <g>
                    <rect x="310" y="170" width="140" height="50" rx="7" fill="#ffffff" opacity="0.95" />
                    <rect x="310" y="170" width="140" height="50" rx="7" fill="none" stroke="#0066ff" strokeWidth="0.6" opacity="0.6" />
                    <text x="322" y="186" fontSize="8" fill="#64748b" fontFamily="JetBrains Mono, monospace" letterSpacing="1.2">SANITIZATION</text>
                    <text x="322" y="210" fontSize="22" fill="#003d99" fontFamily="Inter, sans-serif" fontWeight="600" className="num-tabular">{pct.toFixed(1)}%</text>
                    <circle cx="438" cy="184" r="3.5" fill="#10b981" />
                    <circle cx="438" cy="184" r="6" fill="#10b981" opacity="0.3" />
                    <line x1="160" y1="146" x2="310" y2="195" stroke="#0066ff" strokeWidth="0.6" opacity="0.5" strokeDasharray="3 3" />
                  </g>

                  <g>
                    <rect x="20" y="195" width="130" height="36" rx="18" fill="#0a1929" opacity="0.92" />
                    <circle cx="42" cy="213" r="6" fill="#10b981" />
                    <circle cx="42" cy="213" r="9" fill="#10b981" opacity="0.3" />
                    <text x="58" y="210" fontSize="11" fill="#ffffff" fontFamily="Inter, sans-serif" fontWeight="500">3D Scan</text>
                    <text x="58" y="222" fontSize="9" fill="#4d94ff" fontFamily="JetBrains Mono, monospace">DONE · 1.8s</text>
                  </g>

                  <g opacity="0.7">
                    <circle cx="152" cy="180" r="1.2" fill="#4d94ff" />
                    <circle cx="152" cy="210" r="1.2" fill="#4d94ff" />
                    <circle cx="152" cy="240" r="1.2" fill="#4d94ff" />
                  </g>
                </svg>

                <div className="absolute bottom-0 left-0 right-0 bg-white/70 backdrop-blur-md border-t border-white/80 px-4 py-2 flex items-center justify-between text-[10px] font-mono text-[#1e3a5f]/70 transition-all duration-500 hover:bg-white/85">
                  <div className="flex items-center gap-3">
                    <span>CYCLE 90s</span>
                    <span className="text-[#0066ff]">·</span>
                    <span>UV-C DOSE TRACKED</span>
                  </div>
                  <div>00:23 / 01:30</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}