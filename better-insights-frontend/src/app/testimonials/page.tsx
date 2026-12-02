import React from "react";
import type { Metadata } from "next";
import { InnerPageHero } from "@/components/hero/InnerPageHero";
import { TestimonialMarquee } from "@/components/sections/TestimonialMarquee";

export const metadata: Metadata = {
  title: "Client Testimonials",
  description: "Verified client feedback and outcomes from Better Insights CX implementations.",
};

export default function TestimonialsPage() {
  return (
    <div className="bg-[#FAF5F0] text-[#1B1411]">
      <InnerPageHero
        eyebrow="Case Studies · Testimonials"
        title="What Leaders Say About Working With Us"
        description="Verified endorsements from founders, directors, and operational leaders across our client engagements."
        variant="dark"
        breadcrumb={[
          { label: "Home", href: "/" },
          { label: "Case Studies", href: "/case-studies" },
          { label: "Testimonials" },
        ]}
      />
      <TestimonialMarquee />
    </div>
  );
}

