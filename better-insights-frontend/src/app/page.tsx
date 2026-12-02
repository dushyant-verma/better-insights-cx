import React from "react";
import type { Metadata } from "next";
import { CxHomepage } from "@/components/home/CxHomepage";

export const metadata: Metadata = {
  title: "Better Insights CX — Connected CRM, Automation & Analytics Systems",
  description:
    "We design, implement, integrate, and automate the system your business runs on. Sales, service, operations, HR, and finance connected in one place.",
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return <CxHomepage />;
}


