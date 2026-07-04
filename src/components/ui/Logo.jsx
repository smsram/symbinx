"use client";

import Link from "next/link";

export default function Logo({ showIcon = true, showText = true, className = "" }) {
  return (
    <Link href="/" className={`hover-target relative z-[60] flex items-center gap-3 ${className}`}>
      {showIcon && (
        <div className="h-8 w-8 rounded overflow-hidden flex items-center justify-center shrink-0">
          <img 
            src="/symbinx.jpeg" 
            alt="Symbinx Logo" 
            className="h-full w-full object-cover"
          />
        </div>
      )}
      {showText && (
        <span className="text-2xl font-logo font-medium tracking-wide text-polar-white lowercase flex items-center mt-0.5">
          symbin
          <span 
            className="relative inline-block"
            style={{
              background: "conic-gradient(from 0deg at 50% 50%, #5BD4A4 0deg 90deg, #F0F2F5 90deg 360deg)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              color: "transparent"
            }}
          >
            x
          </span>
        </span>
      )}
    </Link>
  );
}
