const features = [
  {
    title: "Superior Chemical Resistance",
    body: "High-density polyethylene resists a broad spectrum of acids, alkalis, solvents, and corrosive substances, making it the preferred choice for chemical storage and transport.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
  },
  {
    title: "Long Service Life",
    body: "UV-stabilised formulation and uniform wall thickness ensure structural integrity over extended storage periods and repeated reuse cycles.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 8v4l3 3" />
      </svg>
    ),
  },
  {
    title: "Lightweight & Impact-Resistant",
    body: "Significantly lighter than steel drums, reducing handling and freight costs while maintaining excellent drop-test performance under UN certification protocols.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <polyline points="9 22 9 12 15 12 15 22" />
      </svg>
    ),
  },
  {
    title: "Leak-Proof Sealing",
    body: "Precision-moulded bung openings and lid gasket grooves provide an airtight, leak-proof seal — critical for hazardous liquids and volatile substances.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
      </svg>
    ),
  },
  {
    title: "Stackable Design",
    body: "Reinforced base and rim structure allows safe stacking in warehouses and during transport, maximising storage efficiency without compromising drum integrity.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
      </svg>
    ),
  },
];

export default function Features() {
  return (
    <section id="features" className="py-20 bg-white">
      <div className="max-w-[1160px] mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

          {/* Image */}
          <div className="bg-grey-bg rounded-xl h-[400px] flex flex-col items-center justify-center gap-3 text-grey-text text-[14px] overflow-hidden">
            {/* Replace with: <img src="/images/features.jpg" alt="HDPE Drum Features" className="w-full h-full object-cover rounded-xl" /> */}
            <svg width="48" height="48" viewBox="0 0 48 48" fill="none" className="opacity-35">
              <rect x="8" y="14" width="32" height="28" rx="4" stroke="#9CA3AF" strokeWidth="2" />
              <ellipse cx="24" cy="14" rx="16" ry="5" stroke="#9CA3AF" strokeWidth="2" />
              <line x1="8" y1="24" x2="40" y2="24" stroke="#9CA3AF" strokeWidth="1.5" strokeDasharray="3 2" />
              <circle cx="18" cy="14" r="2" fill="#9CA3AF" />
              <circle cx="30" cy="14" r="2" fill="#9CA3AF" />
            </svg>
            <span className="text-center px-5">Feature detail photo coming soon</span>
          </div>

          {/* Feature list */}
          <div>
            <span className="inline-block text-[12px] font-bold tracking-[2.5px] uppercase text-navy-light mb-3">
              Why Choose Us
            </span>
            <h2 className="text-3xl md:text-[2.2rem] font-bold text-navy leading-[1.25] mb-3">
              Product Features
            </h2>
            <p className="text-[16px] text-grey-text mb-8">
              Built for various industrial applications. With over four decades of experience, we prioritise durability and compliance, making our products the preferred choice for businesses across Southeast Asia.
            </p>

            <div className="flex flex-col gap-6">
              {features.map((f) => (
                <div key={f.title} className="flex gap-4 items-start">
                  <div className="shrink-0 w-[46px] h-[46px] bg-navy-pale rounded flex items-center justify-center text-navy">
                    {f.icon}
                  </div>
                  <div>
                    <h4 className="text-[16px] font-bold text-navy mb-1">{f.title}</h4>
                    <p className="text-[14px] text-grey-text leading-[1.65]">{f.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
