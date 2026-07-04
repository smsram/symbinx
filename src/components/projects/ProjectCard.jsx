"use client";

import { motion } from "framer-motion";
import { useState } from "react";

export default function ProjectCard({ project }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      className="relative w-[85vw] md:w-[60vw] lg:w-[45vw] h-[60vh] shrink-0 rounded-3xl overflow-hidden group hover-target"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ scale: 0.98 }}
      transition={{ duration: 0.5, ease: [0.33, 1, 0.68, 1] }}
    >
      {/* Background with dynamic color saturation on hover */}
      <div 
        className="absolute inset-0 z-0 transition-colors duration-700 ease-out"
        style={{ 
          backgroundColor: isHovered ? project.dominantColor : '#1A1D27'
        }}
      />
      
      {/* Image container with scale effect */}
      <motion.div 
        className="absolute inset-0 z-10 p-2 md:p-4"
        animate={{ scale: isHovered ? 0.95 : 1 }}
        transition={{ duration: 0.7, ease: [0.33, 1, 0.68, 1] }}
      >
        <div className="w-full h-full rounded-2xl md:rounded-3xl overflow-hidden relative bg-carbon">
          <div className="absolute inset-0 bg-gradient-to-t from-void-black/90 via-void-black/20 to-transparent z-10 mix-blend-multiply" />
          
          {/* Simulated Image if actual image doesn't exist */}
          <div className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 flex items-center justify-center text-silver-mist/20 font-bold text-4xl uppercase tracking-widest">
            {project.title.split(' ')[0]}
          </div>
        </div>
      </motion.div>

      {/* Content Overlay */}
      <div className="absolute inset-0 z-20 p-8 md:p-12 flex flex-col justify-end pointer-events-none">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="flex items-center gap-4 mb-4">
            <span 
              className="px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider text-void-black"
              style={{ backgroundColor: project.dominantColor }}
            >
              {project.category}
            </span>
            <span className="text-polar-white/60 font-mono text-sm">{project.year}</span>
          </div>
          
          <h3 className="text-3xl md:text-4xl lg:text-5xl font-heading font-bold text-polar-white mb-4">
            {project.title}
          </h3>
          
          <p className="text-polar-white/80 max-w-lg mb-6 line-clamp-2 md:line-clamp-none font-body">
            {project.description}
          </p>
          
          <div className="flex flex-wrap gap-2">
            {project.tags.map(tag => (
              <span key={tag} className="text-xs font-mono px-3 py-1 bg-white/10 backdrop-blur-md rounded border border-white/10 text-polar-white/90">
                {tag}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
