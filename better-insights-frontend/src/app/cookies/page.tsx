import React from "react";
import type { Metadata } from "next";
import { InnerPageHero } from "@/components/hero/InnerPageHero";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: "Cookie usage and preferences for Better Insights CX.",
};

export default function CookiesPage() {
  return (
    <div className="bg-[#FAF5F0] text-[#1B1411]">
      <InnerPageHero
        eyebrow="Legal · Cookies"
        title="Cookie Policy"
        description="How Better Insights CX uses essential cookies and analytics to deliver a reliable website experience."
        variant="dark"
        breadcrumb={[{ label: "Home", href: "/" }, { label: "Cookies" }]}
      />
      <section className="py-16 sm:py-24">
        <div className="max-w-4xl mx-auto space-y-6 text-sm sm:text-base text-[#66574F] leading-relaxed">
          <div className="rounded-3xl bg-white p-7 sm:p-9 border border-black/8 space-y-4">
            <h2 className="text-xl font-bold text-[#1B1411]">1. Essential Cookies</h2>
            <p>
              Essential cookies enable core site navigation, form submission protection, and accessibility preferences on Better Insights CX.
            </p>
            <h2 className="text-xl font-bold text-[#1B1411] pt-2">2. Managing Preferences</h2>
            <p>
              You can control or clear cookies anytime through your browser settings. For privacy enquiries, contact{" "}
              <a href="mailto:contact@betterinsights.in" className="text-[#1B1411] font-semibold underline">
                contact@betterinsights.in
              </a>.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

