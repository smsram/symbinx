"use client";

import { motion } from "framer-motion";
import GlassCard from "@/components/ui/GlassCard";
import MagneticElement from "@/components/ui/MagneticElement";

export default function PricingCard({ tier, isAnnual, index }) {
  const price = isAnnual ? tier.monthlyPrice : tier.projectPrice;
  const period = isAnnual ? "/mo" : "";

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      className={`relative h-full flex flex-col transition-transform duration-300 ${tier.highlighted ? "z-10 md:scale-105" : "z-0"}`}
    >
      {tier.highlighted && (
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-b from-symbinx-mint to-neon-jade animate-pulse-glow" style={{ padding: '2px', zIndex: -1 }}>
          <div className="absolute inset-0 rounded-2xl bg-carbon" />
        </div>
      )}

      <GlassCard 
        heavy={tier.highlighted}
        className={`flex-1 flex flex-col ${tier.highlighted ? "border-transparent bg-carbon" : ""}`}
      >
        {tier.highlighted && (
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-symbinx-mint to-neon-jade text-void-black text-xs font-bold uppercase tracking-wider px-4 py-1 rounded-full shadow-lg shadow-symbinx-mint/20">
            Most Popular
          </div>
        )}

        <div className="mb-8">
          <h3 className="text-2xl font-heading font-bold text-polar-white mb-2">{tier.name}</h3>
          <p className="text-silver-mist text-sm min-h-[40px]">{tier.description}</p>
        </div>

        <div className="mb-8 flex items-end gap-1">
          <span className="text-4xl md:text-5xl font-heading font-bold text-polar-white">
            ${price.toLocaleString()}
          </span>
          <span className="text-silver-mist text-sm font-medium mb-1.5">{period}</span>
        </div>

        <ul className="flex flex-col gap-4 mb-8 flex-1">
          {tier.features.map((feature, i) => (
            <li key={i} className="flex items-start gap-3">
              <svg className="w-5 h-5 text-symbinx-mint shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
              <span className="text-polar-white/90 text-sm">{feature}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-8">
          <MagneticElement>
            <button 
              className={`w-full py-4 rounded-full font-medium transition-all duration-300 hover-target ${
                tier.highlighted 
                  ? "bg-polar-white text-void-black hover:bg-symbinx-mint" 
                  : "bg-white/5 border border-white/10 text-polar-white hover:bg-white/10"
              }`}
            >
              {tier.cta}
            </button>
          </MagneticElement>
        </div>
      </GlassCard>
    </motion.div>
  );
}
