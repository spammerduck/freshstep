import { useState } from "react";
import { useReveal } from "../hooks/useReveal";

const products = [
  {
    name: "FreshStep Lite",
    tag: "B2C · Home",
    desc: "A compact, budget-friendly device for everyday home use. Drop in a pair, walk away clean.",
    price: "$649",
    sub: "One-time",
    features: ["1 shoe tray", "90s cycle", "Wi-Fi ready", "App control"],
    cta: "Pre-order",
    popular: false,
  },
  {
    name: "FreshStep Pro",
    tag: "B2C · Premium",
    desc: "A premium device designed for high-end homes and boutique fitness studios.",
    price: "$1,490",
    sub: "One-time",
    features: ["2 independent trays", "60s cycle (dual-zone)", "Matter + Thread", "On-device AI", "White-glove install"],
    cta: "Reserve Pro",
    popular: true,
  },
  {
    name: "FreshStep Station",
    tag: "B2C · Commercial",
    desc: "Large multi-pair station for gyms, hospitals and hotels. Handles dozens of shoes per hour.",
    price: "From $4,900",
    sub: "Volume pricing",
    features: ["8 simultaneous slots", "Continuous throughput", "Central dashboard", "Operator analytics", "Service plan included"],
    cta: "Book a consult",
    popular: false,
  },
];

export default function Products() {
  const [hovered, setHovered] = useState<number | null>(null);
  const { ref, inView } = useReveal<HTMLDivElement>(0.1);

  return (
    <section id="products" className="py-20 md:py-32 relative bg-white">
      <div className="mx-auto max-w-7xl px-6" ref={ref}>
        <div className={`grid md:grid-cols-12 gap-6 mb-14 transition-all duration-1000 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`} style={{ transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)" }}>
          <div className="md:col-span-5">
            <div className="text-[11px] uppercase tracking-[0.2em] text-[#0066ff]/70 mb-3">The product line</div>
            <h2 className="font-display text-4xl md:text-5xl leading-[1.02] text-[#0a1929]">
              Three devices.
              <br />
              <span className="font-serif italic font-normal text-[#0066ff]">Every use case.</span>
            </h2>
          </div>
          <div className="md:col-span-5 md:col-start-8 self-end">
            <p className="text-[15px] text-[#64748b] leading-relaxed">
              From a single pair in a hallway, to a hundred pairs in a hospital — FreshStep
              scales with the demand.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-5">
          {products.map((p, i) => {
            const isHovered = hovered === i;
            return (
              <div
                key={p.name}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                className={`relative rounded-3xl p-7 md:p-8 flex flex-col cursor-pointer transition-all duration-700 ${
                  p.popular ? "dark-card" : "soft-card"
                } ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"} ${
                  isHovered ? "scale-[1.02] -translate-y-1" : ""
                }`}
                style={{
                  transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
                  transitionDelay: inView ? `${150 + i * 120}ms` : "0ms",
                }}
              >
                {p.popular && (
                  <div className="absolute -top-3 left-7 transition-transform duration-500 hover:scale-105">
                    <div className="rounded-full bg-white text-[#0a1929] px-3 py-1 text-[10px] font-medium tracking-wider shadow-md">
                      MOST POPULAR
                    </div>
                  </div>
                )}

                <div>
                  <div className={`text-[10px] font-mono uppercase tracking-widest transition-colors duration-300 ${p.popular ? "text-[#4d94ff]" : "text-[#0066ff]/70"}`}>
                    {p.tag}
                  </div>
                  <div className={`font-display text-2xl font-medium mt-2 transition-colors duration-300 ${p.popular ? "text-white" : "text-[#0a1929]"}`}>
                    {p.name}
                  </div>
                  <p className={`text-[13px] mt-2 leading-relaxed transition-colors duration-300 ${p.popular ? "text-white/65" : "text-[#64748b]"}`}>
                    {p.desc}
                  </p>
                </div>

                <div className="mt-7 flex items-baseline gap-1">
                  <span className={`font-display text-4xl font-medium ${p.popular ? "text-white" : "text-[#0a1929]"}`}>
                    {p.price}
                  </span>
                  <span className={`text-[12px] ${p.popular ? "text-white/50" : "text-[#64748b]"}`}>
                    {p.sub}
                  </span>
                </div>

                <button
                  className={`mt-6 h-11 rounded-full text-sm font-medium transition-all duration-400 ${
                    p.popular
                      ? "bg-[#0066ff] text-white hover:bg-[#4d94ff] hover:shadow-lg hover:shadow-[#0066ff]/50"
                      : "bg-[#0a1929] text-white hover:bg-[#0066ff] hover:shadow-lg hover:shadow-[#0066ff]/40"
                  }`}
                  style={{ transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)" }}
                >
                  {p.cta}
                </button>

                <div className={`mt-7 pt-7 space-y-2.5 ${p.popular ? "border-t border-white/10" : "border-t border-[#0066ff]/10"}`}>
                  {p.features.map((f, j) => (
                    <div
                      key={f}
                      className={`flex items-start gap-2.5 text-[13px] transition-all duration-500 ${p.popular ? "text-white/75" : "text-[#64748b]"}`}
                      style={{
                        transform: isHovered ? "translateX(4px)" : "translateX(0)",
                        transitionDelay: `${j * 30}ms`,
                        transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
                      }}
                    >
                      <svg className={`h-4 w-4 mt-0.5 shrink-0 transition-transform duration-300 ${p.popular ? "text-[#4d94ff]" : "text-[#0066ff]"}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
                        <path d="M20 6 9 17l-5-5" />
                      </svg>
                      {f}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}