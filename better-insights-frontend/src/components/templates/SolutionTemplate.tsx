"use client";

import React from "react";
import { SolutionsLayout } from "@/components/solutions/SolutionsLayout";
import { ALL_SOLUTIONS, type SolutionPageData } from "@/lib/data/solutions-catalog";

export function SolutionTemplate({ data }: { data: SolutionPageData }) {
  return <SolutionsLayout data={data} allSolutions={ALL_SOLUTIONS} />;
}
