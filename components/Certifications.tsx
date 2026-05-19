const certs = [
  {
    title: "UN Certification",
    body: "Approved for transport of dangerous goods under United Nations packaging regulations (Class P-Group II & III).",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7 text-accent">
        <circle cx="12" cy="8" r="6" />
        <path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11" />
      </svg>
    ),
  },
  {
    title: "ISO 9001:2015",
    body: "Quality management system certification ensuring consistent manufacturing standards and customer satisfaction.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7 text-accent">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M3 9h18M9 21V9" />
      </svg>
    ),
  },
  {
    title: "ISO 14001:2015",
    body: "Environmental management system certification demonstrating our commitment to reducing environmental impact and sustainable manufacturing practices.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-7 h-7 text-accent">
        <path d="M12 2a10 10 0 1 0 0 20A10 10 0 0 0 12 2z" />
        <path d="M12 8c-2.5 0-4.5 2-4 4.5.4 2 2 3.5 4 3.5s3.6-1.5 4-3.5c.5-2.5-1.5-4.5-4-4.5z" />
        <path d="M8.5 8.5c-1 1-1.5 2.5-1 4" />
      </svg>
    ),
  },
];

export default function Certifications() {
  return (
    <section id="certifications" className="py-20 bg-navy relative overflow-hidden">
      {/* Decorative circle */}
      <div className="absolute right-[-120px] top-[-120px] w-[500px] h-[500px] rounded-full bg-white/[0.04]" />

      <div className="max-w-[1160px] mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="mb-14">
          <span className="inline-block text-[12px] font-bold tracking-[2.5px] uppercase text-accent mb-3">
            Trusted Quality
          </span>
          <h2 className="text-3xl md:text-[2.2rem] font-bold text-white leading-[1.25] mb-4">
            Our Certifications
          </h2>
          <p className="text-[16px] text-white/65">
            Recognised certifications that reflect our commitment to quality, safety, and international compliance.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {certs.map((c) => (
            <div
              key={c.title}
              className="bg-white/[0.08] border border-white/[0.14] rounded-xl p-7 text-center hover:bg-white/[0.13] transition-colors"
            >
              <div className="w-14 h-14 bg-white/10 rounded-full mx-auto mb-4 flex items-center justify-center">
                {c.icon}
              </div>
              <h4 className="text-sm font-bold text-white mb-1.5">{c.title}</h4>
              <p className="text-[13px] text-white/65 leading-[1.55]">{c.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
