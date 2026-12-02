"use client";

import React from "react";

const APPROVED_CLIENT_LOGOS = [
  { name: "Pooja Hospital", src: "/images/Pooja-Hospital.webp" },
  { name: "GT Diagnostics", src: "/images/gt-diagnostics-logo-e1747472463202.png.webp" },
  { name: "JP Hospital Solan", src: "/images/JP-Hospital-Solan-logo.png" },
  { name: "Course Proxy", src: "/images/courseproxy-logo.png.webp" },
  { name: "The Ly International", src: "/images/thely-logo.png" },
  { name: "Dr. Pet", src: "/images/Dr.-Pet.webp" },
];

export function TrustStrip() {
  return (
    <section
      id="trust-strip"
      className="bg-[#1B1411] text-[#FAF5F0] py-14 sm:py-16 lg:py-20 border-t border-white/5 overflow-hidden"
      aria-labelledby="trust-strip-heading"
    >
      <div className="max-w-7xl mx-auto" data-cx-reveal>
        {/* Centered Heading (Acxiom logobar-block pattern) */}
        <h2
          id="trust-strip-heading"
          className="text-center text-xl sm:text-2xl lg:text-[1.75rem] font-normal tracking-[-0.02em] text-[#FAF5F0]/90"
        >
          Trusted by leading brands
        </h2>

        {/* Verified Partnership Badges */}
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          <span className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/[0.06] border border-white/12 text-[#FAF5F0] text-xs font-semibold tracking-wide">
            <span className="w-2 h-2 rounded-full bg-[#CBFC6B]" aria-hidden="true" />
            Zoho Authorised Partner
          </span>
          <span className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/[0.06] border border-white/12 text-[#FAF5F0] text-xs font-semibold tracking-wide">
            <span className="w-2 h-2 rounded-full bg-[#CBFC6B]" aria-hidden="true" />
            Salesforce Consulting Partner
          </span>
        </div>

        {/* Continuous Right-to-Left Seamless Logo Slider */}
        <div
          className="cx-logo-marquee mt-10 sm:mt-12 relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]"
          aria-label="Client logos"
        >
          <div className="cx-logo-track flex w-max items-center">
            {[0, 1].map((dupIndex) => (
              <div
                key={dupIndex}
                aria-hidden={dupIndex === 1}
                className="flex shrink-0 items-center gap-12 sm:gap-16 lg:gap-20 pr-12 sm:pr-16 lg:pr-20"
              >
                {APPROVED_CLIENT_LOGOS.map((client) => (
                  <div
                    key={`${dupIndex}-${client.name}`}
                    className="h-7 sm:h-8 lg:h-9 flex items-center justify-center shrink-0 opacity-65 hover:opacity-100 transition-opacity duration-300"
                  >
                    <img
                      src={client.src}
                      alt={dupIndex === 0 ? client.name : ""}
                      className="h-full w-auto max-w-[120px] sm:max-w-[135px] object-contain brightness-0 invert"
                      loading="lazy"
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
