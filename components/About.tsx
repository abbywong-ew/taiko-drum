const points = [
  "Locally manufactured with globally compliant standards",
  "UN-certified drums suitable for hazardous goods transport",
  "Wide capacity range: 30 L to 220 L",
  "Competitive pricing for SMEs and bulk orders",
];

function CheckIcon() {
  return (
    <div className="shrink-0 w-5 h-5 rounded-full bg-navy-pale flex items-center justify-center mt-0.5">
      <svg width="11" height="11" viewBox="0 0 12 12" fill="none">
        <path d="M2 6l3 3 5-5" stroke="#0b2d5e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

export default function About() {
  return (
    <section id="about" className="flex flex-col md:flex-row min-h-[560px]">

      {/* Left — fixed background image, 50% width */}
      <div
        className="w-full md:w-1/2 min-h-[320px] md:min-h-screen"
        style={{
          backgroundImage: "url('/images/trusted solution.png')",
          backgroundAttachment: "fixed",
          backgroundSize: "60%",
          backgroundRepeat: "no-repeat",
        }}
      />

      {/* Right — content, 50% width */}
      <div className="w-full md:w-1/2 bg-grey-bg flex items-center">
        <div className="px-10 py-16 max-w-[580px]">
          <span className="inline-block text-[12px] font-bold tracking-[2.5px] uppercase text-navy-light mb-3">
            Who We Are
          </span>
          <h2 className="text-3xl md:text-[2.2rem] font-bold text-navy leading-[1.25] mb-4">
            Trusted Supplier of Industrial HDPE Drums in Malaysia
          </h2>
          <p className="text-sm text-grey-text leading-[1.75] mb-3">
            Taiko Drum Industries Sdn Bhd is a Malaysian manufacturer and supplier of premium
            high-density polyethylene (HDPE) industrial drums. We serve small and medium enterprises
            as well as large-scale industries across chemical processing, food and beverage,
            pharmaceuticals, and logistics sectors.
          </p>
          <p className="text-sm text-grey-text leading-[1.75] mb-6">
            Our drums are manufactured to meet stringent international quality benchmarks, ensuring
            your goods are stored and transported safely — whether across town or across borders.
          </p>

          <ul className="flex flex-col gap-3">
            {points.map((p) => (
              <li key={p} className="flex items-start gap-3 text-sm text-foreground">
                <CheckIcon />
                {p}
              </li>
            ))}
          </ul>
        </div>
      </div>

    </section>
  );
}
