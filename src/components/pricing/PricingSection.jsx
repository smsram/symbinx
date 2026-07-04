"use client";

import { useState } from "react";
import SectionHeading from "@/components/ui/SectionHeading";
import { pricingTiers } from "@/data/pricing";
import PricingToggle from "./PricingToggle";
import PricingCard from "./PricingCard";

export default function PricingSection() {
  const [isAnnual, setIsAnnual] = useState(false);

  return (
    <section id="investment" className="relative py-24 md:py-32 bg-void-black">
      <div className="container mx-auto px-6 relative z-10">
        <SectionHeading 
          title="Investment" 
          subtitle="Transparent pricing for premium digital solutions. Choose the model that fits your growth stage."
          align="center"
        />

        <PricingToggle isAnnual={isAnnual} setIsAnnual={setIsAnnual} />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8 max-w-6xl mx-auto mt-8 md:mt-0">
          {pricingTiers.map((tier, index) => (
            <PricingCard 
              key={tier.id} 
              tier={tier} 
              isAnnual={isAnnual} 
              index={index} 
            />
          ))}
        </div>
      </div>
    </section>
  );
}
