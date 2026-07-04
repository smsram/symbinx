"use client";

import RevealText from "@/components/ui/RevealText";

export default function HeroTypography() {
  return (
    <div className="flex flex-col items-center justify-center text-center z-10 relative pointer-events-none mt-20">
      <RevealText
        text="WE DESIGN THE FUTURE"
        className="font-heading text-5xl sm:text-7xl md:text-8xl lg:text-[8rem] font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-polar-white to-symbinx-mint/80 mb-6"
      />
      <RevealText
        text="Digital Marketing & Web Solutions"
        delay={0.5}
        className="text-lg md:text-2xl font-body text-silver-mist max-w-2xl mx-auto tracking-wide"
      />
    </div>
  );
}
