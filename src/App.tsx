import { useEffect, useMemo, useState } from "react";
import ScrollProgress from "./components/ScrollProgress";

type Lang = "en" | "az";

const copy = {
  en: {
    nav: ["Solution", "Process", "Products", "FAQ"],
    cta: "Request demo",
    heroTag: "B2B and B2C chemical-free UV-C disinfection",
    heroTitle1: "A new, cleaner",
    heroTitle2: "step for everyone.",
    heroText:
      "FreshStep disinfects the inside of shoes from bacteria, fungus and unpleasant odors using medical-grade UV-C light and robotic arm precision. Built for industrial sites, gyms and modern homes.",
    heroPrimary: "Request pilot",
    heroSecondary: "View products",
    badges: ["99.9% microbe reduction", "90-second cycle", "No chemicals", "Auto reports"],
    solutionKicker: "The solution",
    solutionTitle: "Fully automatic. Zero chemicals.",
    solutionText:
      "FreshStep uses 254nm UV-C light to reach the deepest points inside each shoe. A 3D scan maps the interior, then the robotic arm delivers controlled UV-C dosage exactly where sprays and washing cannot reach.",
    solutionCards: [
      ["Industrial safety", "Certified cabinet systems for factories, petrochemical sites and high-risk working environments."],
      ["Personal hygiene", "Compact devices for homes, gyms, clinics and boutique fitness studios."],
      ["Proof after every cycle", "Each disinfection cycle can be logged with shoe ID, time and UV-C dose for HSE reporting."],
    ],
    processKicker: "How it works",
    processTitle: "Seven steps. Ninety seconds.",
    processText:
      "The user only places the shoe inside. FreshStep handles scanning, dosage, disinfection and reporting automatically.",
    steps: [
      ["Insert", "Place the shoe into the protected device tray."],
      ["3D scan", "Internal sensors map the shoe interior in 2 seconds."],
      ["Smart path", "The software calculates the robotic arm trajectory."],
      ["UV-C delivery", "The arm delivers light to deep and difficult areas."],
      ["Dose control", "Sensors confirm every point receives the right dosage."],
      ["Report", "The cleaning result is sent to the central network."],
      ["Ready", "A green signal confirms the shoe is sterile and ready."],
    ],
    productsKicker: "Product line",
    productsTitle: "One technology. Three formats.",
    products: [
      ["FreshStep Lite", "Home", "Compact device for everyday homes and individual users.", "$649"],
      ["FreshStep Pro", "Premium", "Designed for premium homes and boutique fitness studios.", "$1,490"],
      ["FreshStep Station", "Commercial", "Multi-pair station for gyms, hospitals and high-traffic spaces.", "From $4,900"],
    ],
    faqKicker: "FAQ",
    faqTitle: "Questions, answered.",
    faqs: [
      ["Is UV-C safe?", "Yes. UV-C activates only when the device is closed and protected by safety interlocks."],
      ["Does it damage shoes?", "No. The system adjusts the UV-C dose and trajectory according to shoe shape and material."],
      ["Why not sprays?", "Sprays mainly mask odor. FreshStep targets microorganisms inside the shoe."],
      ["Who is it for?", "Industrial plants, oil and gas facilities, gyms, hospitals, homes and fitness studios."],
    ],
    finalTitle: "Take a cleaner step with FreshStep.",
    finalText: "Book a B2B pilot or pre-order a compact device for home and gym use.",
    email: "Email address",
    submit: "Send request",
    sent: "Request sent",
    footer: "A smart UV-C shoe disinfection system for industry and everyday life.",
  },
  az: {
    nav: ["Həll", "Proses", "Məhsullar", "FAQ"],
    cta: "Demo istə",
    heroTag: "B2B və B2C üçün kimyəvisiz UV-C dezinfeksiya",
    heroTitle1: "Hər kəs üçün",
    heroTitle2: "daha təmiz addım.",
    heroText:
      "FreshStep ayaqqabının içini bakteriya, göbələk və xoşagəlməz qoxulardan tibbi səviyyəli UV-C işıq və robot qol dəqiqliyi ilə təmizləyir. Sənaye, idman zalları və müasir evlər üçün hazırlanıb.",
    heroPrimary: "Pilot sifariş et",
    heroSecondary: "Məhsullara bax",
    badges: ["99.9% mikrob azalması", "90 saniyəlik dövr", "Kimyəvi maddə yoxdur", "Avtomatik hesabat"],
    solutionKicker: "Həll",
    solutionTitle: "Tam avtomatik. Kimyəvisiz.",
    solutionText:
      "FreshStep 254nm UV-C işıqdan istifadə edərək ayaqqabının ən dərin hissələrinə çatır. 3D skan daxili formanı xəritələyir, sonra robot qol spreylərin və yumanın çata bilmədiyi nöqtələrə nəzarətli UV-C dozası verir.",
    solutionCards: [
      ["Sənaye təhlükəsizliyi", "Zavodlar, neft-kimya obyektləri və yüksək riskli iş mühitləri üçün sertifikatlı kabinet sistemləri."],
      ["Şəxsi gigiyena", "Ev, idman zalı, klinika və premium fitness studiyaları üçün kompakt cihazlar."],
      ["Hər dövrdən sonra sübut", "Hər təmizləmə dövrü ayaqqabı ID-si, vaxt və UV-C dozası ilə HSE hesabatına yazıla bilər."],
    ],
    processKicker: "Necə işləyir",
    processTitle: "Yeddi addım. Doxsan saniyə.",
    processText:
      "İstifadəçi yalnız ayaqqabını cihazın içinə yerləşdirir. Skan, doza, dezinfeksiya və hesabatı FreshStep avtomatik icra edir.",
    steps: [
      ["Yerləşdir", "Ayaqqabını qorunan cihaz qabına qoyun."],
      ["3D skan", "Daxili sensorlar ayaqqabının içini 2 saniyəyə xəritələyir."],
      ["Ağıllı marşrut", "Proqram robot qolun hərəkət trayektoriyasını hesablayır."],
      ["UV-C ötürmə", "Robot qol işığı dərin və çətin nöqtələrə çatdırır."],
      ["Doza nəzarəti", "Sensorlar hər nöqtənin düzgün doza aldığını təsdiqləyir."],
      ["Hesabat", "Təmizləmə nəticəsi mərkəzi şəbəkəyə göndərilir."],
      ["Hazır", "Yaşıl siqnal ayaqqabının steril və istifadəyə hazır olduğunu göstərir."],
    ],
    productsKicker: "Məhsul xətti",
    productsTitle: "Bir texnologiya. Üç format.",
    products: [
      ["FreshStep Lite", "Ev", "Gündəlik ev və fərdi istifadə üçün kompakt cihaz.", "$649"],
      ["FreshStep Pro", "Premium", "Premium evlər və butik fitness studiyaları üçün hazırlanıb.", "$1,490"],
      ["FreshStep Station", "Kommersiya", "İdman zalları, xəstəxanalar və çox istifadə olunan məkanlar üçün çoxlu ayaqqabı stansiyası.", "$4,900-dan"],
    ],
    faqKicker: "FAQ",
    faqTitle: "Suallar, cavablandı.",
    faqs: [
      ["UV-C təhlükəsizdirmi?", "Bəli. UV-C yalnız cihaz bağlı olduqda və təhlükəsizlik kilidləri aktiv olduqda işləyir."],
      ["Ayaqqabıya zərər verir?", "Xeyr. Sistem UV-C dozasını və hərəkəti ayaqqabının formasına və materialına görə tənzimləyir."],
      ["Niyə sprey yox?", "Spreylər əsasən qoxunu gizlədir. FreshStep ayaqqabının içindəki mikroorqanizmləri hədəfləyir."],
      ["Kimlər üçündür?", "Sənaye obyektləri, neft-qaz müəssisələri, idman zalları, xəstəxanalar, evlər və fitness studiyaları üçün."],
    ],
    finalTitle: "FreshStep ilə daha təmiz addım atın.",
    finalText: "B2B pilot sifariş edin və ya ev/idman zalı üçün kompakt cihazı öncədən sifariş edin.",
    email: "Email ünvanı",
    submit: "Sorğu göndər",
    sent: "Sorğu göndərildi",
    footer: "Sənaye və gündəlik həyat üçün ağıllı UV-C ayaqqabı dezinfeksiya sistemi.",
  },
} as const;

function getLangFromPath(): Lang {
  return window.location.pathname.startsWith("/az") ? "az" : "en";
}

export default function App() {
  const [lang, setLang] = useState<Lang>(getLangFromPath);
  const [openFaq, setOpenFaq] = useState(0);
  const [sent, setSent] = useState(false);
  const t = copy[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = lang === "az" ? "FreshStep — UV-C Ayaqqabı Dezinfeksiyası" : "FreshStep — UV-C Shoe Disinfection";
  }, [lang]);

  const switchLang = (next: Lang) => {
    setLang(next);
    window.history.pushState({}, "", `/${next}`);
  };

  const nav = useMemo(
    () => [
      [t.nav[0], "#solution"],
      [t.nav[1], "#process"],
      [t.nav[2], "#products"],
      [t.nav[3], "#faq"],
    ],
    [t.nav]
  );

  return (
    <div className="min-h-screen bg-white text-[#0a1929] grain">
      <ScrollProgress />
      <header className="fixed inset-x-0 top-0 z-50 border-b border-[#0066ff]/10 bg-white/85 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <a href={`/${lang}`} className="group flex items-center gap-2.5">
            <div className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-[#0066ff] to-[#003d99] shadow-md shadow-[#0066ff]/25 transition-all duration-500 group-hover:scale-105 group-hover:shadow-[#0066ff]/40">
              <svg viewBox="0 0 24 24" className="h-4 w-4 text-white transition-transform duration-500 group-hover:rotate-12" fill="none" stroke="currentColor" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 17h18" />
                <path d="M5 17l1-5a2 2 0 0 1 2-1.5h2.5a2 2 0 0 0 1.5-.7L14 8h2a3 3 0 0 1 3 3v3" />
                <path d="M8 17v2" />
                <path d="M16 17v2" />
              </svg>
            </div>
            <div className="leading-none">
              <div className="font-display text-[18px] font-semibold tracking-tight">FreshStep</div>
              <div className="mt-0.5 text-[9px] uppercase tracking-[0.22em] text-[#0066ff]">UV-C</div>
            </div>
          </a>

          <div className="hidden items-center gap-1 md:flex">
            {nav.map(([label, href]) => (
              <a key={href} href={href} className="relative px-4 py-2 text-[14px] text-[#1e3a5f] transition-colors duration-300 hover:text-[#0066ff]">
                {label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <div className="flex rounded-full border border-[#0066ff]/15 bg-[#f5f8fc] p-1">
              {(["en", "az"] as Lang[]).map((item) => (
                <button
                  key={item}
                  onClick={() => switchLang(item)}
                  className={`rounded-full px-3 py-1.5 text-[12px] font-semibold uppercase transition-all duration-300 ${lang === item ? "bg-[#0066ff] text-white shadow-sm" : "text-[#64748b] hover:text-[#0066ff]"}`}
                >
                  {item}
                </button>
              ))}
            </div>
            <a href="#contact" className="btn-primary hidden sm:inline-flex">{t.cta}</a>
          </div>
        </nav>
      </header>

      <main>
        <section className="relative overflow-hidden bg-white pt-32 md:pt-40">
          <div className="hero-glow" />
          <div className="grid-bg-blue absolute inset-0 opacity-50" />
          <div className="relative mx-auto max-w-7xl px-6 pb-20 md:pb-28">
            <div className="mx-auto max-w-4xl text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#0066ff]/15 bg-[#dbeafe] px-3 py-1.5 text-[11px] text-[#003d99] transition-all duration-500 hover:bg-[#c7defc]">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-[#0066ff] opacity-60 animate-ping-soft" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#0066ff]" />
                </span>
                {t.heroTag}
              </div>
              <h1 className="mt-7 font-display text-5xl leading-[0.96] tracking-tight text-[#0a1929] md:text-7xl lg:text-[6.25rem]">
                {t.heroTitle1}
                <br />
                <span className="font-serif italic font-normal text-[#0066ff]">{t.heroTitle2}</span>
              </h1>
              <p className="mx-auto mt-7 max-w-2xl text-[16px] leading-relaxed text-[#64748b]">{t.heroText}</p>
              <div className="mt-9 flex flex-wrap justify-center gap-3">
                <a href="#contact" className="btn-primary">{t.heroPrimary}</a>
                <a href="#products" className="btn-ghost">{t.heroSecondary}</a>
              </div>
              <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                {t.badges.map((badge) => (
                  <div key={badge} className="soft-card rounded-2xl px-5 py-4 text-left text-[13px] font-medium text-[#1e3a5f]">
                    <span className="mb-3 block h-1.5 w-1.5 rounded-full bg-[#0066ff]" />
                    {badge}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="solution" className="py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid gap-10 md:grid-cols-12 md:items-end">
              <div className="md:col-span-5">
                <div className="mb-3 text-[11px] uppercase tracking-[0.2em] text-[#0066ff]/70">{t.solutionKicker}</div>
                <h2 className="font-display text-4xl leading-[1.02] text-[#0a1929] md:text-6xl">{t.solutionTitle}</h2>
              </div>
              <p className="text-[15px] leading-relaxed text-[#64748b] md:col-span-6 md:col-start-7">{t.solutionText}</p>
            </div>
            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {t.solutionCards.map(([title, text], i) => (
                <article key={title} className={`${i === 0 ? "industrial-card" : "soft-card"} rounded-3xl p-7 transition-all duration-700 hover:-translate-y-1`}>
                  <div className={`mb-8 font-mono text-[11px] ${i === 0 ? "text-[#4d94ff]" : "text-[#0066ff]"}`}>0{i + 1}</div>
                  <h3 className={`font-display text-2xl ${i === 0 ? "text-white" : "text-[#0a1929]"}`}>{title}</h3>
                  <p className={`mt-4 text-[14px] leading-relaxed ${i === 0 ? "text-white/65" : "text-[#64748b]"}`}>{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="process" className="bg-[#f5f8fc] py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-6">
            <div className="mx-auto max-w-2xl text-center">
              <div className="mb-3 text-[11px] uppercase tracking-[0.2em] text-[#0066ff]/70">{t.processKicker}</div>
              <h2 className="font-display text-4xl leading-[1.02] md:text-6xl">{t.processTitle}</h2>
              <p className="mt-5 text-[15px] leading-relaxed text-[#64748b]">{t.processText}</p>
            </div>
            <div className="mt-12 grid gap-3 md:grid-cols-7">
              {t.steps.map(([title, text], i) => (
                <div key={title} className="rounded-2xl border border-[#0066ff]/10 bg-white p-5 transition-all duration-500 hover:-translate-y-1 hover:border-[#0066ff]/30 hover:shadow-xl hover:shadow-[#0066ff]/10">
                  <div className="mb-5 font-mono text-[11px] text-[#0066ff]">{String(i + 1).padStart(2, "0")}</div>
                  <h3 className="font-display text-[16px] text-[#0a1929]">{title}</h3>
                  <p className="mt-3 text-[12px] leading-relaxed text-[#64748b]">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="products" className="py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-6">
            <div className="mb-12 max-w-2xl">
              <div className="mb-3 text-[11px] uppercase tracking-[0.2em] text-[#0066ff]/70">{t.productsKicker}</div>
              <h2 className="font-display text-4xl leading-[1.02] md:text-6xl">{t.productsTitle}</h2>
            </div>
            <div className="grid gap-5 md:grid-cols-3">
              {t.products.map(([name, tag, desc, price], i) => (
                <article key={name} className={`${i === 1 ? "dark-card" : "soft-card"} rounded-3xl p-8 transition-all duration-700 hover:-translate-y-1`}>
                  <div className={`mb-3 font-mono text-[11px] uppercase tracking-widest ${i === 1 ? "text-[#4d94ff]" : "text-[#0066ff]"}`}>{tag}</div>
                  <h3 className={`font-display text-3xl ${i === 1 ? "text-white" : "text-[#0a1929]"}`}>{name}</h3>
                  <p className={`mt-4 min-h-16 text-[14px] leading-relaxed ${i === 1 ? "text-white/65" : "text-[#64748b]"}`}>{desc}</p>
                  <div className={`mt-8 font-display text-4xl ${i === 1 ? "text-white" : "text-[#0a1929]"}`}>{price}</div>
                  <a href="#contact" className={`mt-7 ${i === 1 ? "btn-primary" : "btn-dark"}`}>{t.cta}</a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="faq" className="bg-[#f5f8fc] py-20 md:py-28">
          <div className="mx-auto max-w-4xl px-6">
            <div className="mb-12 text-center">
              <div className="mb-3 text-[11px] uppercase tracking-[0.2em] text-[#0066ff]/70">{t.faqKicker}</div>
              <h2 className="font-display text-4xl leading-[1.02] md:text-6xl">{t.faqTitle}</h2>
            </div>
            <div className="space-y-3">
              {t.faqs.map(([q, a], i) => (
                <div key={q} className="rounded-2xl border border-[#0066ff]/10 bg-white transition-all duration-500 hover:border-[#0066ff]/30">
                  <button onClick={() => setOpenFaq(openFaq === i ? -1 : i)} className="flex w-full items-center justify-between p-5 text-left">
                    <span className="font-display text-[16px]">{q}</span>
                    <span className={`grid h-8 w-8 place-items-center rounded-full border border-[#0066ff]/20 transition-all duration-500 ${openFaq === i ? "rotate-45 bg-[#0066ff] text-white" : "text-[#0a1929]"}`}>+</span>
                  </button>
                  <div className="overflow-hidden transition-all duration-500" style={{ maxHeight: openFaq === i ? 180 : 0 }}>
                    <p className="px-5 pb-5 text-[14px] leading-relaxed text-[#64748b]">{a}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="px-6 py-20 md:py-28">
          <div className="mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#0a1929] via-[#1e3a5f] to-[#003d99] px-8 py-20 text-center text-white md:px-16">
            <h2 className="font-display text-4xl leading-[1.02] md:text-6xl">{t.finalTitle}</h2>
            <p className="mx-auto mt-5 max-w-xl text-[15px] leading-relaxed text-white/70">{t.finalText}</p>
            <form
              className="mx-auto mt-9 flex max-w-md gap-2 rounded-full border border-white/20 bg-white/10 p-1.5 backdrop-blur"
              onSubmit={(e) => {
                e.preventDefault();
                setSent(true);
                setTimeout(() => setSent(false), 2500);
              }}
            >
              <input className="min-w-0 flex-1 bg-transparent px-4 text-[14px] text-white placeholder:text-white/50" placeholder={t.email} type="email" required />
              <button className="rounded-full bg-white px-5 py-2.5 text-[14px] font-semibold text-[#0a1929] transition-all duration-300 hover:bg-[#4d94ff] hover:text-white">{sent ? t.sent : t.submit}</button>
            </form>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#0066ff]/10 py-10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-6 text-[13px] text-[#64748b] md:flex-row">
          <p>FreshStep. {t.footer}</p>
          <p>© 2025 FreshStep Labs</p>
        </div>
      </footer>
    </div>
  );
}