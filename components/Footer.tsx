const productLinks = [
  { href: "#products", label: "Bung-Type Drum" },
  { href: "#products", label: "Open-Top Drum" },
  { href: "#products", label: "Food-Grade Drum" },
];

const companyLinks = [
  { href: "#about", label: "About Us" },
  { href: "#evolution", label: "Our Journey" },
  { href: "#certifications", label: "Certifications" },
  { href: "#contact", label: "Contact" },
];


function FooterCol({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <h5 className="text-[13px] font-bold tracking-[1.5px] uppercase text-white/90 mb-3.5">{title}</h5>
      <ul className="space-y-2">
        {links.map(({ href, label }) => (
          <li key={label}>
            <a href={href} className="text-[14px] text-white/55 hover:text-white transition-colors">
              {label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="bg-navy text-white/70 pt-12 pb-6">
      <div className="max-w-[1160px] mx-auto px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr] gap-10 mb-10">
          {/* Brand */}
          <div>
            <a href="#hero" className="flex items-center gap-3 no-underline mb-3.5">
              <div className="w-11 h-11 bg-navy-mid rounded-md flex items-center justify-center shrink-0">
                <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                  <rect x="4" y="7" width="20" height="16" rx="3" stroke="white" strokeWidth="1.8" fill="none" />
                  <ellipse cx="14" cy="7" rx="10" ry="3.5" stroke="white" strokeWidth="1.8" fill="none" />
                  <line x1="4" y1="13" x2="24" y2="13" stroke="white" strokeWidth="1.4" strokeDasharray="2 2" />
                </svg>
              </div>
              <div className="leading-tight">
                <div className="text-[16px] font-bold text-white tracking-[0.3px]">Taiko Drum Industries</div>
                <div className="text-[11px] text-white/50 tracking-[1px] uppercase">Sdn Bhd</div>
              </div>
            </a>
            <p className="text-[14px] text-white/55 leading-[1.75] max-w-[280px]">
              Malaysia&apos;s trusted manufacturer and supplier of high-density polyethylene (HDPE) industrial drums — built to UN &amp; ISO standards.
            </p>
          </div>

          <FooterCol title="Products" links={productLinks} />
          <FooterCol title="Company" links={companyLinks} />
        </div>

        <div className="border-t border-white/10 pt-5 flex flex-col sm:flex-row justify-between items-center gap-2 text-[13px] text-white/40">
          <span>&copy; {new Date().getFullYear()} Taiko Drum Industries Sdn Bhd. All rights reserved.</span>
          <span>Reg. No. XXXXXXXX-X</span>
        </div>
      </div>
    </footer>
  );
}
