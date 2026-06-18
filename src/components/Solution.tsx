import { useReveal } from "../hooks/useReveal";

export default function Solution() {
  const { ref, inView } = useReveal<HTMLDivElement>(0.1);

  return (
    <section id="solution" className="py-20 md:py-32 relative overflow-hidden bg-white">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] rounded-full bg-[#dbeafe]/40 blur-[120px] transition-all duration-1000" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6" ref={ref}>
        <div className={`mx-auto max-w-2xl text-center mb-16 transition-all duration-1000 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`} style={{ transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)" }}>
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.3em] text-[#0066ff]/70">
            <span className="h-px w-8 bg-[#0066ff]/30 transition-all duration-700 group-hover:w-12" />
            Our solution
            <span className="h-px w-8 bg-[#0066ff]/30" />
          </div>
          <h2 className="mt-5 font-display text-4xl md:text-5xl lg:text-6xl leading-[1.02] tracking-tight text-[#0a1929]">
            Fully automatic.
            <br />
            <span className="font-serif italic font-normal text-[#0066ff]">Zero chemicals.</span>
          </h2>
          <p className="mt-6 text-[15px] md:text-base text-[#64748b] leading-relaxed">
            By staying as far away from chemical agents as possible, FreshStep kills 99.9% of
            microbes inside shoes using medical-grade UV-C light — guided by a precision robotic
            arm into the deepest, hardest-to-reach spots.
          </p>
        </div>

        <div className="grid md:grid-cols-12 gap-5">
          {/* Big feature card */}
          <div className={`md:col-span-7 soft-card rounded-3xl p-8 md:p-12 relative overflow-hidden group transition-all duration-1000 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`} style={{ transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)", transitionDelay: inView ? "100ms" : "0ms" }}>
            <div className="absolute -top-20 -right-20 h-60 w-60 rounded-full bg-[#dbeafe]/60 blur-2xl transition-all duration-700 group-hover:bg-[#dbeafe]/90 group-hover:scale-110" />
            <div className="relative">
              <div className="flex items-center justify-between">
                <div className="text-[10px] font-mono uppercase tracking-widest text-[#0066ff]/70">99.9% sterilization</div>
                <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-[#0066ff] to-[#003d99] grid place-items-center shadow-lg shadow-[#0066ff]/20 transition-all duration-500 group-hover:scale-110 group-hover:rotate-12 group-hover:shadow-[#0066ff]/40">
                  <svg className="h-4 w-4 text-white transition-transform duration-700 group-hover:rotate-180" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                    <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
                    <circle cx="12" cy="12" r="4" />
                  </svg>
                </div>
              </div>
              <h3 className="mt-6 font-display text-3xl md:text-4xl leading-tight text-[#0a1929]">
                UV-C light at 254nm.
                <br />
                <span className="font-serif italic font-normal text-[#0066ff]">No chemicals, ever.</span>
              </h3>
              <p className="mt-5 text-[14px] text-[#64748b] leading-relaxed max-w-md">
                The same wavelength used in hospitals and laboratories. Destroys the DNA of
                bacteria, fungi and viruses — without leaving any residue, ozone, or chemical
                by-products.
              </p>
              <div className="mt-8 grid grid-cols-3 gap-3">
                {[
                  { v: "99.9%", l: "Pathogen kill" },
                  { v: "0", l: "Chemicals" },
                  { v: "0", l: "Residue" },
                ].map((m, i) => (
                  <div key={m.l} className="rounded-xl border border-[#0066ff]/8 bg-[#f5f8fc] p-4 transition-all duration-500 hover:bg-white hover:border-[#0066ff]/30 hover:shadow-md hover:shadow-[#0066ff]/10 hover:-translate-y-1 cursor-default" style={{ transitionDelay: `${i * 50}ms` }}>
                    <div className="font-display text-2xl md:text-3xl text-[#0a1929] num-tabular">{m.v}</div>
                    <div className="text-[10px] uppercase tracking-widest text-[#0066ff]/60 mt-1">{m.l}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Robotic arm card */}
          <div className={`md:col-span-5 industrial-card rounded-3xl p-8 md:p-12 relative overflow-hidden group transition-all duration-1000 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"}`} style={{ transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)", transitionDelay: inView ? "250ms" : "0ms" }}>
            <div className="absolute inset-0 opacity-30">
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-60 w-60 rounded-full bg-[#0066ff]/30 blur-3xl transition-all duration-1000 group-hover:scale-125" />
            </div>
            <div className="relative">
              <div className="text-[10px] font-mono uppercase tracking-widest text-[#4d94ff]">Robotic precision</div>
              <h3 className="mt-5 font-display text-2xl md:text-3xl leading-tight text-white">
                A robotic arm that
                <br />
                <span className="font-serif italic font-normal text-[#4d94ff]">reaches the unreachable.</span>
              </h3>
              <p className="mt-5 text-[13px] text-white/65 leading-relaxed">
                Guided by 3D scan data, the arm navigates the unique interior shape of every shoe
                — delivering UV-C to toe-box, heel and arch with sub-millimeter accuracy.
              </p>
              <div className="mt-8 flex items-center gap-6">
                <div className="transition-transform duration-500 hover:scale-105 cursor-default">
                  <div className="font-display text-3xl md:text-4xl text-white num-tabular">0.1<span className="text-[#4d94ff] text-xl ml-0.5">mm</span></div>
                  <div className="text-[10px] uppercase tracking-widest text-white/40 mt-1">Precision</div>
                </div>
                <div className="h-10 w-px bg-white/10" />
                <div className="transition-transform duration-500 hover:scale-105 cursor-default">
                  <div className="font-display text-3xl md:text-4xl text-white num-tabular">2<span className="text-[#4d94ff] text-xl ml-0.5">s</span></div>
                  <div className="text-[10px] uppercase tracking-widest text-white/40 mt-1">3D scan time</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}