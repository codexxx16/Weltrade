import type { Metadata } from "next";
import { Hero } from "@/components/marketing/hero";
import { FeatureGrid } from "@/components/marketing/feature-grid";
import { CtaBand } from "@/components/marketing/cta-band";

export const metadata: Metadata = { title: "Trade global markets with confidence" };

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeatureGrid />
      <CtaBand />
    </>
  );
}
