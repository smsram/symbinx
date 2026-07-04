"use client";

import { motion } from "framer-motion";
import { easings } from "@/lib/constants";

export default function SectionHeading({ title, subtitle, align = "left" }) {
  const isCenter = align === "center";

  return (
    <div className={`flex flex-col gap-4 mb-16 ${isCenter ? "items-center text-center" : "items-start text-left"}`}>
      <motion.div
        initial={{ opacity: 0, width: 0 }}
        whileInView={{ opacity: 1, width: "3rem" }}
        viewport={{ once: true, margin: "-10%" }}
        transition={{ duration: 0.8, ease: easings.smoothOut }}
        className="h-1 bg-symbinx-mint rounded-full"
      />
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-10%" }}
        transition={{ duration: 0.8, delay: 0.1, ease: easings.smoothOut }}
        className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-polar-white"
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.8, delay: 0.2, ease: easings.smoothOut }}
          className="text-lg md:text-xl text-silver-mist max-w-2xl font-body"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  );
}
