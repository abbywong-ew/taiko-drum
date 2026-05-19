const tests = [
  {
    title: "Drop Test",
    body: "This test assesses the drum's impact resistance and structural strength. Filled drums are dropped from a specified height in various orientations — bottom, side, and corner — to simulate real-world handling and transport conditions.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-navy">
        <path d="M12 2v20M2 12l10 10 10-10" />
      </svg>
    ),
  },
  {
    title: "Internal Pressure Test",
    body: "Drums are subjected to controlled internal air pressure to verify their resistance against expansion and leakage, ensuring the integrity of the container under pressurised conditions during storage and transport.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-navy">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 8v4M12 16h.01" />
      </svg>
    ),
  },
  {
    title: "Leak Proof Test",
    body: "A precision air leak test is performed using submersion or pressure decay methods to detect micro-leaks. This guarantees a fully sealed container that prevents spillage of hazardous or sensitive contents.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-navy">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" />
        <path d="M12 8v4l3 3" />
      </svg>
    ),
  },
  {
    title: "Stacking Test",
    body: "Drums are stacked under controlled load conditions to test compression strength and suitability for long-term storage. This ensures the drums can withstand the weight of multiple stacked units in warehouse environments.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-navy">
        <rect x="3" y="14" width="18" height="6" rx="1" />
        <rect x="3" y="8" width="18" height="6" rx="1" />
        <rect x="3" y="2" width="18" height="6" rx="1" />
      </svg>
    ),
  },
];

export default function QualityAssessment() {
  return (
    <section id="quality" className="py-20 bg-grey-bg">
      <div className="max-w-[1160px] mx-auto px-6">
        {/* Header */}
        <div className="mb-14">
          <span className="inline-block text-[12px] font-bold tracking-[2.5px] uppercase text-navy-light mb-3">
            Quality Assurance
          </span>
          <h2 className="text-3xl md:text-[2.2rem] font-bold text-navy leading-[1.25] mb-4">
            Quality Assessment
          </h2>
          <p className="text-[16px] text-grey-text">
            Each HDPE drum is subjected to comprehensive quality assessments to guarantee adherence to international standards before leaving our facility.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {tests.map((t) => (
            <div
              key={t.title}
              className="bg-white border border-grey-line rounded-xl p-6 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
            >
              <div className="w-12 h-12 bg-navy-pale rounded flex items-center justify-center mb-4">
                {t.icon}
              </div>
              <h4 className="text-[16px] font-bold text-navy mb-2">{t.title}</h4>
              <p className="text-[14px] text-grey-text leading-[1.65]">{t.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
