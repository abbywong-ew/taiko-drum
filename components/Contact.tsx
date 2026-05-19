"use client";

import { useState } from "react";
import { useCart } from "./CartContext";

const productImages: Record<string, string> = {
  "IBC": "/images/product_IBC.png",
  "Tight Head": "/images/product_tight head.png",
  "Open Top": "/images/product_open top.png",
};

const contactDetails = [
  {
    label: "Address",
    value: "No. XX, Jalan Industri XX,\nKawasan Perindustrian XX,\nXXXXX, Selangor, Malaysia",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-[18px] h-[18px] text-navy">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
  },
  {
    label: "Phone",
    value: "+60 X XXXX XXXX",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-[18px] h-[18px] text-navy">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.41 2 2 0 0 1 3.6 1.21h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.76a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21.73 16a2 2 0 0 1 .27.92z" />
      </svg>
    ),
  },
  {
    label: "Email",
    value: "enquiry@taikodrum.com.my",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-[18px] h-[18px] text-navy">
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    ),
  },
  {
    label: "Business Hours",
    value: "Monday – Friday: 8:30am – 5:30pm\nSaturday: 8:30am – 1:00pm",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-[18px] h-[18px] text-navy">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
  },
];

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const { items, removeItem, clearCart } = useCart();

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
    clearCart();
    setTimeout(() => {
      setSubmitted(false);
      (e.target as HTMLFormElement).reset();
    }, 3000);
  }

  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-[1160px] mx-auto px-6">
        {/* Header */}
        <div className="mb-14">
          <span className="inline-block text-[12px] font-bold tracking-[2.5px] uppercase text-navy-light mb-3">
            Get in Touch
          </span>
          <h2 className="text-3xl md:text-[2.2rem] font-bold text-navy leading-[1.25] mb-4">
            Contact Us
          </h2>
          <p className="text-[16px] text-grey-text">
            Have a question or ready to place an order? Our team is happy to help with product selection, pricing, and delivery.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[1fr_1.1fr] gap-16 items-start">
          {/* Contact info */}
          <div>
            <h3 className="text-xl font-bold text-navy mb-3">Taiko Drum Industries Sdn Bhd</h3>
            <p className="text-sm text-grey-text leading-[1.75] mb-8">
              We welcome enquiries from businesses of all sizes — from small workshops to large industrial operations. Reach out and our team will respond within one business day.
            </p>

            <div className="flex flex-col gap-5">
              {contactDetails.map((d) => (
                <div key={d.label} className="flex gap-3.5 items-start">
                  <div className="shrink-0 w-10 h-10 bg-navy-pale rounded flex items-center justify-center">
                    {d.icon}
                  </div>
                  <div>
                    <strong className="block text-[14px] font-bold text-navy mb-0.5">{d.label}</strong>
                    <span className="text-[14px] text-grey-text whitespace-pre-line">{d.value}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="bg-grey-bg border border-grey-line rounded-xl p-8">
            <h3 className="text-[19px] font-bold text-navy mb-6">Send Us an Enquiry</h3>
            <form onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-0">
                <Field label="Full Name *" type="text" placeholder="Your name" required />
                <Field label="Company Name" type="text" placeholder="Your company" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <Field label="Email Address *" type="email" placeholder="you@company.com" required />
                <Field label="Phone Number" type="tel" placeholder="+60 X XXXX XXXX" />
              </div>

              {/* Enquiry Cart */}
              <div className="mb-4">
                <label className="block text-[13.5px] font-semibold text-foreground mb-1.5">
                  Enquiry Cart
                </label>
                {items.length === 0 ? (
                  <div className="w-full px-3.5 py-3 border-[1.5px] border-dashed border-grey-line rounded bg-white text-sm text-grey-text text-center">
                    No products added yet — use <span className="font-semibold text-navy">Add to Cart</span> on the product cards above.
                  </div>
                ) : (
                  <div className="border-[1.5px] border-navy-pale rounded bg-white overflow-hidden">
                    {items.map((item, idx) => (
                      <div
                        key={item.id}
                        className={`flex items-center gap-3 px-3.5 py-2.5 text-sm ${idx !== items.length - 1 ? "border-b border-grey-line" : ""}`}
                      >
                        <div className="shrink-0 w-10 h-10 bg-grey-bg border border-grey-line rounded overflow-hidden flex items-center justify-center">
                          {productImages[item.id] ? (
                            <img src={productImages[item.id]} alt={item.name} className="w-full h-full object-contain p-0.5" />
                          ) : (
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-5 h-5 text-grey-text">
                              <rect x="3" y="7" width="18" height="14" rx="2" />
                              <ellipse cx="12" cy="7" rx="9" ry="3" />
                            </svg>
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <span className="font-semibold text-navy truncate block">{item.name}</span>
                          <span className="text-grey-text text-[12px]">Qty: {item.quantity}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeItem(item.id)}
                          className="ml-3 shrink-0 w-6 h-6 flex items-center justify-center rounded-full hover:bg-red-50 text-grey-text hover:text-red-500 transition-colors text-[16px] leading-none"
                          aria-label="Remove item"
                        >
                          ×
                        </button>
                      </div>
                    ))}
                    <div className="px-3.5 py-2 bg-navy-pale/40 text-[12px] text-navy font-semibold">
                      {items.length} product type{items.length > 1 ? "s" : ""} in enquiry
                    </div>
                  </div>
                )}
              </div>

              <div className="mb-5">
                <label className="block text-[13.5px] font-semibold text-foreground mb-1.5">
                  Message / Requirements
                </label>
                <textarea
                  placeholder="Please describe your requirements, quantity, and any other details…"
                  rows={4}
                  className="w-full px-3.5 py-2.5 border-[1.5px] border-grey-line rounded bg-white text-sm text-foreground outline-none focus:border-navy-light transition-colors resize-y min-h-[100px]"
                />
              </div>

              <button
                type="submit"
                disabled={submitted}
                className="w-full py-3.5 bg-navy text-white text-sm font-bold rounded hover:bg-navy-mid disabled:bg-navy-mid transition-colors"
              >
                {submitted ? "Message Sent!" : "Send Enquiry"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  type,
  placeholder,
  required,
}: {
  label: string;
  type: string;
  placeholder: string;
  required?: boolean;
}) {
  return (
    <div className="mb-4">
      <label className="block text-[13.5px] font-semibold text-foreground mb-1.5">{label}</label>
      <input
        type={type}
        placeholder={placeholder}
        required={required}
        className="w-full px-3.5 py-2.5 border-[1.5px] border-grey-line rounded bg-white text-sm text-foreground outline-none focus:border-navy-light transition-colors"
      />
    </div>
  );
}
