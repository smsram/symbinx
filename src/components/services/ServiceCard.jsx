"use client";

import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";
import GlassCard from "@/components/ui/GlassCard";

export default function ServiceCard({ service, index, isLarge = false }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 150, damping: 15 });
  const mouseYSpring = useSpring(y, { stiffness: 150, damping: 15 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const iconX = useTransform(mouseXSpring, [-0.5, 0.5], [-20, 20]);
  const iconY = useTransform(mouseYSpring, [-0.5, 0.5], [-20, 20]);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      className={`relative group hover-target w-full h-full col-span-1 ${isLarge ? "md:col-span-2" : ""}`}
      style={{ perspective: 1000 }}
    >
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        className="w-full h-full cursor-none"
      >
        <GlassCard className="h-full relative overflow-hidden flex flex-col justify-between group-hover:border-white/20 transition-colors duration-500 min-h-[400px]">
          {/* Dynamic background glow */}
          <div 
            className="absolute -inset-[100%] opacity-0 group-hover:opacity-10 transition-opacity duration-1000 blur-3xl pointer-events-none"
            style={{ 
              background: `radial-gradient(circle at center, ${service.color}, transparent 60%)` 
            }}
          />

          <div style={{ transform: "translateZ(30px)" }}>
            <motion.div 
              style={{ x: iconX, y: iconY }}
              className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6"
            >
              {/* Simple generic icon based on ID */}
              <div 
                className="w-6 h-6 rounded-full" 
                style={{ backgroundColor: service.color, opacity: 0.8 }} 
              />
            </motion.div>
            
            <h3 className="text-2xl md:text-3xl font-heading font-bold text-polar-white mb-2">
              {service.title}
            </h3>
            <p className="text-sm font-medium mb-4" style={{ color: service.color }}>
              {service.tagline}
            </p>
            <p className="text-silver-mist font-body line-clamp-3 md:line-clamp-none">
              {service.description}
            </p>
          </div>

          <div style={{ transform: "translateZ(40px)" }} className="mt-8">
            <div className="flex flex-wrap gap-2">
              {service.features.map((feature, i) => (
                <span 
                  key={i}
                  className="text-xs font-medium px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-polar-white/80"
                >
                  {feature}
                </span>
              ))}
            </div>
          </div>
        </GlassCard>
      </motion.div>
    </motion.div>
  );
}
