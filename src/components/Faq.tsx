import { useState } from "react";
import { useReveal } from "../hooks/useReveal";

const faqs = [
  {
    q: "Is UV-C light safe for shoes and skin?",
    a: "Absolutely. The laser only activates when the cabinet door is fully closed and the dual-redundant interlock is engaged. There is zero UV exposure to the user — FreshStep is independently certified to IEC 62471 photobiological safety standards and ATEX directives for hazardous areas.",
  },
  {
    q: "Will it damage delicate materials like suede, leather or knit?",
    a: "No. The 3D scan identifies the exact material composition in 2 seconds, and the AI calibrates laser power, dwell time and trajectory for that specific shoe. We've tested across 14,000+ pairs of leather, suede, knit, canvas, Gore-Tex and EVA foam with zero degradation.",
  },
  {
    q: "What does it cost to run?",
    a: "Roughly $0.03 of electricity per cycle. There are no filters, no chemicals, no consumables, and no replacement parts for the first 5 years. The UV-C module is rated for 12,000 hours of operation.",
  },
  {
    q: "How does the auto-reporting work for B2B?",
    a: "Every cycle is logged to your central network in real time — including shoe ID, cycle time, dose delivered, and operator. This generates a fully auditable trail for HSE inspections, ISO audits and worker health records. Optional export to SAP, Oracle and major ERP systems.",
  },
  {
    q: "Can it be installed in hazardous / explosive environments?",
    a: "Yes. The FreshStep Pro industrial cabinet is ATEX-certified for Zone 1 and Zone 2 hazardous areas — including oil platforms, gas processing plants, refineries and chemical factories. All electronics are fully sealed, intrinsically safe and spark-free.",
  },
  {
    q: "How long until my unit ships?",
    a: "B2C pre-orders ship in our November 2025 production run. B2B orders are scheduled on a project basis, typically 60-90 days from contract signing, including on-site installation and operator training.",
  },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const [hovered, setHovered] = useState<number | null>(null);
  const { ref, inView } = useReveal<HTMLDivElement>(0.1);

  return (
    <section id="faq" className="py-20 md:py-32 bg-white">
      <div className="mx-auto max-w-4xl px-6" ref={ref}>
        <div className={`text-center mb-14 transition-all duration-1000 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`} style={{ transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)" }}>
          <div className="text-[11px] uppercase tracking-[0.2em] text-[#0066ff]/70 mb-3">FAQ</div>
          <h2 className="font-display text-4xl md:text-5xl leading-[1.02] text-[#0a1929]">
            Questions,
            <br />
            <span className="font-serif italic font-normal text-[#0066ff]">answered.</span>
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            const isHovered = hovered === i;
            return (
              <div
                key={i}
                onMouseEnter={() => setHovered(i)}
                onMouseLeave={() => setHovered(null)}
                className={`rounded-2xl border transition-all duration-500 ${
                  isOpen
                    ? "bg-white border-[#0066ff]/30 shadow-md shadow-[#0066ff]/8"
                    : isHovered
                    ? "bg-white/80 border-[#0066ff]/20"
                    : "bg-white/40 border-[#0066ff]/8"
                } ${inView ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-4"}`}
                style={{
                  transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
                  transitionDelay: inView ? `${i * 80}ms` : "0ms",
                }}
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full flex items-center justify-between p-5 text-left group"
                >
                  <span className={`font-medium pr-4 text-[15px] transition-colors duration-300 ${
                    isOpen ? "text-[#0066ff]" : "text-[#0a1929] group-hover:text-[#0066ff]"
                  }`}>
                    {f.q}
                  </span>
                  <div className={`h-7 w-7 rounded-full grid place-items-center border shrink-0 transition-all duration-500 ${
                    isOpen
                      ? "border-[#0066ff] bg-[#0066ff] text-white rotate-45 scale-110"
                      : "border-[#0066ff]/20 text-[#0a1929] group-hover:border-[#0066ff]/50"
                  }`} style={{ transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)" }}>
                    <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </div>
                </button>
                <div
                  className="overflow-hidden transition-all duration-500"
                  style={{
                    maxHeight: isOpen ? "200px" : "0px",
                    transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
                  }}
                >
                  <div className="px-5 pb-5 text-[14px] text-[#64748b] leading-relaxed">
                    {f.a}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}