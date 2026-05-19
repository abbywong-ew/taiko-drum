"use client";
import { useState } from "react";

const certs = [
  {
    title: "UN Certification",
    body: "Approved for transport of dangerous goods under United Nations packaging regulations (Class P-Group II & III).",
    image: "/images/cert_UN.png",
  },
  {
    title: "ISO 9001:2015",
    body: "Quality management system certification ensuring consistent manufacturing standards and customer satisfaction.",
    image: "/images/cert_ISO_9001.png",
  },
  {
    title: "ISO 14001:2015",
    body: "Environmental management system certification demonstrating our commitment to reducing environmental impact and sustainable manufacturing practices.",
    image: "/images/cert_ISO_14001.png",
  },
];

export default function Certifications() {
  const [lightbox, setLightbox] = useState<string | null>(null);

  return (
    <>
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
                <button
                  onClick={() => setLightbox(c.image)}
                  className="w-40 h-40 mx-auto mb-5 flex items-center justify-center cursor-zoom-in group relative"
                  aria-label={`View ${c.title} certificate`}
                >
                  <img
                    src={c.image}
                    alt={c.title}
                    className="w-full h-full object-contain drop-shadow-lg group-hover:scale-105 transition-transform duration-200"
                  />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="bg-black/40 rounded-full p-1.5">
                      <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" className="w-5 h-5">
                        <circle cx="11" cy="11" r="8" />
                        <path d="M21 21l-4.35-4.35M11 8v6M8 11h6" />
                      </svg>
                    </span>
                  </div>
                </button>
                <h4 className="text-sm font-bold text-white mb-1.5">{c.title}</h4>
                <p className="text-[13px] text-white/65 leading-[1.55]">{c.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightbox && (
        <div
          className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/10 hover:bg-white/25 flex items-center justify-center transition-colors"
            onClick={() => setLightbox(null)}
            aria-label="Close"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" className="w-5 h-5">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
          <img
            src={lightbox}
            alt="Certificate"
            className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  );
}
