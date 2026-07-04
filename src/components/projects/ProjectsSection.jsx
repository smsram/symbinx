"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects } from "@/data/projects";
import ProjectCard from "./ProjectCard";
import SectionHeading from "@/components/ui/SectionHeading";

export default function ProjectsSection() {
  const sectionRef = useRef(null);
  const scrollWrapperRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    const wrapper = scrollWrapperRef.current;

    if (!section || !wrapper) return;

    // Calculate how far to scroll horizontally
    const scrollAmount = wrapper.scrollWidth - window.innerWidth;

    const tl = gsap.to(wrapper, {
      x: -scrollAmount,
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: `+=${scrollAmount}`,
        pin: true,
        scrub: 1, // Smooth scrubbing
        invalidateOnRefresh: true,
      },
    });

    return () => {
      tl.kill();
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <section ref={sectionRef} id="work" className="relative h-screen bg-carbon overflow-hidden z-20">
      <div className="absolute top-0 left-0 w-full pt-24 px-6 md:px-12 z-10 pointer-events-none">
        <SectionHeading 
          title="Selected Work" 
          subtitle="A curated archive of our most impactful digital experiences."
        />
      </div>

      {/* Horizontal Scroll Wrapper */}
      <div className="h-full flex items-center pt-20">
        <div 
          ref={scrollWrapperRef}
          className="flex gap-8 px-6 md:px-12 lg:px-24 h-max w-max"
        >
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
