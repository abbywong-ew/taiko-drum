const standards = [
  {
    code: "UN 1H1/Y/∞/YY",
    title: "UN 1H1 — Closed-Head Plastic Drum",
    body: "United Nations specification for solid-top (tight-head) plastic drums intended for the transport of dangerous goods in liquid form. Drums must pass drop, stacking, leakproofness, and hydraulic pressure tests.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-accent">
        <circle cx="12" cy="12" r="10" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
  },
  {
    code: "UN 1H2/Y/∞/YY",
    title: "UN 1H2 — Open-Head Plastic Drum",
    body: "United Nations specification for removable-head plastic drums used to transport solid and semi-solid dangerous goods. Requires lid, gasket, and closure ring to perform under vibration and drop testing.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-accent">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
  },
  {
    code: "ISO 9001:2015",
    title: "ISO 9001 — Quality Management",
    body: "Our manufacturing facility operates under an ISO 9001-certified quality management system, ensuring consistent production quality, documented processes, and continuous improvement across all product lines.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-accent">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M3 9h18M9 21V9" />
      </svg>
    ),
  },
  {
    code: "IATA DGR · IMDG Code",
    title: "IATA / IMDG Compliance",
    body: "UN-rated drums comply with International Air Transport Association (IATA) and International Maritime Dangerous Goods (IMDG) codes, enabling safe multimodal shipment of hazardous materials.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-accent">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
      </svg>
    ),
  },
  {
    code: "FDA 21 CFR · EU 10/2011",
    title: "FDA Compliance (Food Grade)",
    body: "Food-grade drums are produced using virgin HDPE resin approved under FDA 21 CFR regulations and EU Regulation 10/2011 for plastic materials in contact with food and beverages.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-accent">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    ),
  },
  {
    code: "ADR · OHSAS · MS",
    title: "Performance Testing Protocols",
    body: "Every batch undergoes rigorous testing including drop tests (1.2m–1.8m), hydrostatic pressure, stacking load, vibration, and permeation tests to verify structural integrity before dispatch.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-accent">
        <polyline points="9 11 12 14 22 4" />
        <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
      </svg>
    ),
  },
];

export default function Standards() {
  return (
    <section id="standards" className="py-20 bg-navy relative overflow-hidden">
      {/* Decorative circle */}
      <div className="absolute right-[-120px] top-[-120px] w-[500px] h-[500px] rounded-full bg-white/[0.04]" />

      <div className="max-w-[1160px] mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="mb-14">
          <span className="inline-block text-[12px] font-bold tracking-[2.5px] uppercase text-accent mb-3">
            Compliance
          </span>
          <h2 className="text-3xl md:text-[2.2rem] font-bold text-white leading-[1.25] mb-4">
            UN &amp; ISO Standards
          </h2>
          <p className="text-[16px] text-white/65 max-w-[560px]">
            Our drums are designed and tested to meet the most stringent international packaging standards for safety and performance.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {standards.map((s) => (
            <div
              key={s.title}
              className="bg-white/[0.08] border border-white/[0.14] rounded-xl p-7 hover:bg-white/[0.13] transition-colors"
            >
              <div className="w-12 h-12 bg-white/10 rounded flex items-center justify-center mb-4">
                {s.icon}
              </div>
              <h3 className="text-[16px] font-bold text-white mb-1.5">{s.title}</h3>
              <p className="text-[14px] text-white/65 leading-[1.65] mb-3">{s.body}</p>
              <span className="inline-block bg-accent/20 text-accent text-[11px] font-bold tracking-wide px-2.5 py-1 rounded-full">
                {s.code}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
