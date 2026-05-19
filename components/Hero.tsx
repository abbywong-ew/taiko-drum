export default function Hero() {
  return (
    <section
      id="hero"
      className="pt-[68px] min-h-screen flex items-center relative overflow-hidden"
      style={{ background: "linear-gradient(135deg, #0b2d5e 0%, #1a4280 55%, #1e5396 100%)" }}
    >
      {/* subtle dot pattern */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Ccircle cx='30' cy='30' r='28' fill='%23FFFFFF' fill-opacity='0.03'/%3E%3C/svg%3E\")",
        }}
      />
      {/* decorative circle */}
      <div className="absolute right-[-80px] bottom-[-80px] w-[480px] h-[480px] rounded-full bg-white/[0.04]" />

      <div className="max-w-[1160px] mx-auto px-6 w-full relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

          {/* Content */}
          <div>
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 rounded-full px-4 py-1.5 text-xs font-semibold text-white/90 tracking-wide mb-6">
              <span className="bg-white text-navy rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-widest">
                UN Certified
              </span>
              ISO Compliant &amp; Internationally Approved
            </div>

            <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-[1.15] mb-5">
              Industrial{" "}
              <em className="not-italic text-[#89b8ff]">HDPE Drums</em>
              <br />Built to Last
            </h1>

            <p className="text-base text-white/75 mb-9 leading-[1.75]">
              Taiko Drum Industries Sdn Bhd supplies high-quality high-density polyethylene
              drums for chemical, food, and industrial applications — engineered for safety,
              durability, and compliance.
            </p>

            <div className="flex gap-3.5 flex-wrap">
              <a
                href="#products"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-white text-navy font-semibold rounded text-sm hover:bg-navy-pale transition-colors"
              >
                View Products
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-7 py-3.5 border border-white/50 text-white font-semibold rounded text-sm hover:border-white hover:bg-white/10 transition-colors"
              >
                Request a Quote
              </a>
            </div>
          </div>

          {/* Visual */}
          <div className="hidden md:flex flex-col gap-3.5">
            <div className="bg-white/10 border border-white/15 rounded-xl h-[320px] flex flex-col items-center justify-center gap-3 text-white/50 text-[14px] overflow-hidden">
              {/* Placeholder — replace outer div with <img> when photos are ready */}
              <svg width="64" height="64" viewBox="0 0 64 64" fill="none" className="opacity-30">
                <rect x="10" y="16" width="44" height="36" rx="6" stroke="white" strokeWidth="2.5" />
                <ellipse cx="32" cy="16" rx="22" ry="8" stroke="white" strokeWidth="2.5" />
                <line x1="10" y1="30" x2="54" y2="30" stroke="white" strokeWidth="2" strokeDasharray="4 3" />
                <line x1="20" y1="13" x2="20" y2="52" stroke="white" strokeWidth="1.8" opacity="0.4" />
                <line x1="44" y1="13" x2="44" y2="52" stroke="white" strokeWidth="1.8" opacity="0.4" />
              </svg>
              <span>Product photo coming soon</span>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {[
                { value: "200L", label: "Max Capacity" },
                { value: "UN", label: "Certified" },
                { value: "ISO", label: "Compliant" },
              ].map(({ value, label }) => (
                <div
                  key={label}
                  className="bg-white/10 border border-white/12 rounded p-4 text-center"
                >
                  <strong className="block text-[23px] font-extrabold text-white leading-none mb-1">
                    {value}
                  </strong>
                  <small className="text-[12px] text-white/60 tracking-wide">{label}</small>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
