"use client";

import { motion } from "framer-motion";

export default function PricingToggle({ isAnnual, setIsAnnual }) {
  return (
    <div className="flex items-center justify-center gap-4 mb-16">
      <span className={`text-sm font-medium transition-colors ${!isAnnual ? "text-polar-white" : "text-silver-mist"}`}>
        Project Based
      </span>
      
      <button 
        className="relative w-16 h-8 rounded-full bg-carbon border border-white/10 flex items-center px-1 hover-target"
        onClick={() => setIsAnnual(!isAnnual)}
      >
        <motion.div 
          className="w-6 h-6 rounded-full bg-symbinx-mint"
          layout
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
          style={{ marginLeft: isAnnual ? "auto" : "0" }}
        />
      </button>
      
      <div className="flex items-center gap-2">
        <span className={`text-sm font-medium transition-colors ${isAnnual ? "text-polar-white" : "text-silver-mist"}`}>
          Monthly Retainer
        </span>
        <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-symbinx-mint/20 text-symbinx-mint">
          Save 20%
        </span>
      </div>
    </div>
  );
}
