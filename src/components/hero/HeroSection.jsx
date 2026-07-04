"use client";

import HeroTypography from "./HeroTypography";
import MagneticCTA from "./MagneticCTA";
import HeroCanvas from "./HeroCanvas";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-void-black pt-24">
      {/* Dynamic 3D Background */}
      <HeroCanvas />

      {/* Foreground Content */}
      <div className="container mx-auto px-6 relative z-10 flex flex-col items-center">
        <HeroTypography />
        <MagneticCTA />
      </div>

      {/* Fade out to next section */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-void-black to-transparent z-10 pointer-events-none" />
    </section>
  );
}
