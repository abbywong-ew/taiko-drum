"use client";

import { useState, useEffect } from "react";

const links = [
  { href: "#about", label: "About" },
  { href: "#evolution", label: "Evolution" },
  { href: "#products", label: "Products" },
  { href: "#features", label: "Features" },
  { href: "#quality", label: "Quality" },
  { href: "#certifications", label: "Certifications" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const ids = ["about", "evolution", "products", "features", "standards", "certifications", "contact"];
    const onScroll = () => {
      let cur = "";
      ids.forEach((id) => {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 100) cur = id;
      });
      setActive(cur);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-grey-line shadow-sm">
        <div className="max-w-[1160px] mx-auto px-6 flex items-center justify-between h-[68px]">
          {/* Logo */}
          <a href="#hero" className="flex items-center gap-3 no-underline">
            <div className="w-11 h-11 bg-navy rounded-md flex items-center justify-center shrink-0">
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                <rect x="4" y="7" width="20" height="16" rx="3" stroke="white" strokeWidth="1.8" fill="none" />
                <ellipse cx="14" cy="7" rx="10" ry="3.5" stroke="white" strokeWidth="1.8" fill="none" />
                <line x1="4" y1="13" x2="24" y2="13" stroke="white" strokeWidth="1.4" strokeDasharray="2 2" />
                <line x1="9" y1="5.5" x2="9" y2="23" stroke="white" strokeWidth="1.2" opacity="0.5" />
                <line x1="19" y1="5.5" x2="19" y2="23" stroke="white" strokeWidth="1.2" opacity="0.5" />
              </svg>
            </div>
            <div className="leading-tight">
              <div className="text-[16px] font-bold text-navy tracking-[0.3px]">Taiko Drum Industries</div>
              <div className="text-[11px] text-grey-text tracking-[1px] uppercase">Sdn Bhd &nbsp;|&nbsp; HDPE Industrial Drums</div>
            </div>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {links.map(({ href, label }) => (
              <a
                key={href}
                href={href}
                className={`px-3.5 py-1.5 text-[14px] font-medium rounded transition-colors ${
                  active === href.slice(1)
                    ? "text-navy bg-navy-pale"
                    : "text-foreground hover:text-navy hover:bg-navy-pale"
                }`}
              >
                {label}
              </a>
            ))}
            <a
              href="#contact"
              className="ml-2 px-4 py-2 text-[14px] font-semibold bg-navy text-white rounded hover:bg-navy-mid transition-colors"
            >
              Contact Us
            </a>
          </nav>

          {/* Hamburger */}
          <button
            className="md:hidden flex flex-col gap-[5px] p-1 cursor-pointer"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <span className="block w-6 h-0.5 bg-navy rounded" />
            <span className="block w-6 h-0.5 bg-navy rounded" />
            <span className="block w-6 h-0.5 bg-navy rounded" />
          </button>
        </div>
      </header>

      {/* Mobile menu overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-[999] bg-navy/95 flex flex-col items-center justify-center gap-6">
          <button
            className="absolute top-5 right-6 text-white text-3xl bg-transparent border-none cursor-pointer"
            onClick={() => setMobileOpen(false)}
          >
            ✕
          </button>
          {links.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              className="text-xl font-semibold text-white"
              onClick={() => setMobileOpen(false)}
            >
              {label}
            </a>
          ))}
          <a
            href="#contact"
            className="text-xl font-semibold text-white"
            onClick={() => setMobileOpen(false)}
          >
            Contact Us
          </a>
        </div>
      )}
    </>
  );
}
