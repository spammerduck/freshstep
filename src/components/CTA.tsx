import { useState } from "react";
import { useReveal } from "../hooks/useReveal";

export default function CTA() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const { ref, inView } = useReveal<HTMLDivElement>(0.1);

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
    <section id="contact" className="py-20 md:py-32 px-6 bg-white">
      <div
        ref={ref}
        className={`relative mx-auto max-w-6xl rounded-[2rem] overflow-hidden transition-all duration-1000 ${
          inView ? "opacity-100 translate-y-0 scale-100" : "opacity-0 translate-y-12 scale-95"
        }`}
        style={{ transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)" }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a1929] via-[#1e3a5f] to-[#003d99] transition-all duration-700 hover:scale-105" />
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-[#0066ff]/40 blur-3xl animate-float" />
          <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-[#4d94ff]/20 blur-3xl animate-float" style={{ animationDelay: "2s" }} />
        </div>
        <div className="absolute inset-0 grid-bg-blue opacity-30" />

        <div className="relative px-8 py-20 md:px-16 md:py-28 text-center">
          <div className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur border border-white/20 px-3.5 py-1.5 text-[12px] text-white transition-all duration-500 hover:bg-white/15 hover:border-white/30">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60 animate-ping-soft" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
            </span>
            Now booking B2B pilots · Consumer pre-orders open
          </div>

          <h2 className="mt-7 font-display text-4xl md:text-6xl leading-[1.02] text-white max-w-3xl mx-auto">
            A new, cleaner
            <br />
            <span className="font-serif italic font-normal text-[#4d94ff]">step for everyone.</span>
          </h2>

          <p className="mt-6 text-white/70 max-w-xl mx-auto text-[15px] leading-relaxed">
            For industrial procurement, gym operators, or your own home — let's talk about how
            FreshStep can fit.
          </p>

          <form onSubmit={onSubmit} className="mt-10 max-w-md mx-auto">
            <div className={`flex items-center gap-2 rounded-full bg-white/10 backdrop-blur border p-1.5 transition-all duration-500 ${
              submitted ? "border-emerald-400/60 bg-emerald-400/10" : "border-white/20 focus-within:border-white/40 focus-within:bg-white/15"
            }`}>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="flex-1 bg-transparent px-4 py-2 text-[14px] text-white placeholder:text-white/50 focus:outline-none"
                required
              />
              <button
                type="submit"
                className="h-10 px-5 rounded-full bg-white text-[#0a1929] text-sm font-medium hover:bg-[#4d94ff] hover:text-white transition-all duration-400 active:scale-95"
                style={{ transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)" }}
              >
                {submitted ? (
                  <span className="flex items-center gap-1.5">
                    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                    Sent
                  </span>
                ) : (
                  "Notify me"
                )}
              </button>
            </div>
            <p className="mt-4 text-[11px] text-white/50">
              We'll only email you about production milestones. No spam, ever.
            </p>
          </form>

          <div className="mt-10 grid sm:grid-cols-2 gap-3 max-w-2xl mx-auto">
            <div className="rounded-2xl bg-white/5 backdrop-blur border border-white/10 p-5 text-left transition-all duration-500 hover:bg-white/10 hover:border-white/20 hover:-translate-y-1 cursor-pointer">
              <div className="text-[10px] font-mono uppercase tracking-widest text-[#4d94ff]">For business</div>
              <div className="mt-1 font-display text-lg text-white">Request a B2B pilot</div>
              <p className="mt-1 text-[12px] text-white/55">ATEX-certified, on-site survey, ROI modeling.</p>
              <button className="mt-4 w-full h-10 rounded-full bg-white text-[#0a1929] text-sm font-medium hover:bg-[#4d94ff] hover:text-white transition-all duration-400 active:scale-95">
                Talk to sales →
              </button>
            </div>
            <div className="rounded-2xl bg-white/5 backdrop-blur border border-white/10 p-5 text-left transition-all duration-500 hover:bg-white/10 hover:border-white/20 hover:-translate-y-1 cursor-pointer">
              <div className="text-[10px] font-mono uppercase tracking-widest text-[#4d94ff]">For home</div>
              <div className="mt-1 font-display text-lg text-white">Pre-order Lite / Pro</div>
              <p className="mt-1 text-[12px] text-white/55">$50 refundable deposit. Ships November 2025.</p>
              <button className="mt-4 w-full h-10 rounded-full bg-[#0066ff] text-white text-sm font-medium hover:bg-[#4d94ff] transition-all duration-400 active:scale-95">
                Reserve yours →
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}