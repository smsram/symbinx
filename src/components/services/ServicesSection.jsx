"use client";

import SectionHeading from "@/components/ui/SectionHeading";
import ServiceCard from "./ServiceCard";
import { services } from "@/data/services";

export default function ServicesSection() {
  return (
    <section id="services" className="relative py-24 md:py-32 bg-void-black z-10">
      <div className="container mx-auto px-6">
        <SectionHeading 
          title="Our Ecosystem" 
          subtitle="Comprehensive digital solutions engineered for scale and impact. We blend creative excellence with technical superiority."
        />
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 auto-rows-fr">
          {services.map((service, index) => {
            // Create a Bento-style layout (large, small, small, large)
            const isLarge = index === 0 || index === 3;
            
            return (
              <ServiceCard 
                key={service.id}
                service={service}
                index={index}
                isLarge={isLarge}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
