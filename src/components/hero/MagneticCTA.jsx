"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import MagneticElement from "@/components/ui/MagneticElement";
import { easings } from "@/lib/constants";

export default function MagneticCTA({ label = "Explore Our Work", href = "#work" }) {
  return (
    <div className="mt-16 z-10 relative">
      <MagneticElement>
        <Link href={href} className="group relative inline-flex items-center justify-center hover-target">
          <motion.div
            className="absolute inset-0 rounded-full bg-gradient-to-r from-symbinx-mint to-neon-jade opacity-70 blur-md group-hover:opacity-100 transition-opacity duration-500"
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
          />
          <div className="relative bg-void-black/80 backdrop-blur-md border border-white/10 rounded-full px-8 py-4 overflow-hidden">
            <span className="relative z-10 text-polar-white font-medium text-lg group-hover:text-void-black transition-colors duration-300">
              {label}
            </span>
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-symbinx-mint to-neon-jade opacity-0 group-hover:opacity-100"
              initial={{ y: "100%" }}
              whileHover={{ y: 0 }}
              transition={{ duration: 0.4, ease: easings.smoothOut }}
            />
          </div>
        </Link>
      </MagneticElement>
    </div>
  );
}
