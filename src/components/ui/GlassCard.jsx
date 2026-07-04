"use client";

import { motion } from "framer-motion";

export default function GlassCard({ children, className = "", heavy = false, ...props }) {
  const glassClass = heavy ? "glass-heavy" : "glass";
  return (
    <motion.div
      className={`rounded-2xl p-6 md:p-8 ${glassClass} ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
}
