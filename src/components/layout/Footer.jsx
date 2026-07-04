"use client";

import Link from "next/link";
import { navLinks } from "@/lib/constants";
import Logo from "@/components/ui/Logo";

export default function Footer() {
  return (
    <footer className="relative bg-void-black pt-20 pb-10 border-t border-white/10 z-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <div className="mb-6">
              <Logo />
            </div>
            <p className="text-silver-mist max-w-sm font-body">
              Elite digital agency crafting high-performance, visually stunning websites and applications. We design the future.
            </p>
          </div>
          
          <div>
            <h4 className="text-polar-white font-bold mb-6 font-heading tracking-wider text-sm uppercase">Navigation</h4>
            <ul className="flex flex-col gap-4">
              {navLinks.map(link => (
                <li key={link.label}>
                  <Link href={link.href} className="text-silver-mist hover:text-symbinx-mint transition-colors text-sm hover-target">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="text-polar-white font-bold mb-6 font-heading tracking-wider text-sm uppercase">Connect</h4>
            <ul className="flex flex-col gap-4">
              <li>
                <a href="#" className="text-silver-mist hover:text-symbinx-mint transition-colors text-sm hover-target">Instagram</a>
              </li>
              <li>
                <a href="#" className="text-silver-mist hover:text-symbinx-mint transition-colors text-sm hover-target">LinkedIn</a>
              </li>
              <li>
                <a href="#" className="text-silver-mist hover:text-symbinx-mint transition-colors text-sm hover-target">Twitter / X</a>
              </li>
              <li>
                <a href="mailto:hello@symbinx.com" className="text-symbinx-mint hover:text-neon-jade transition-colors text-sm hover-target mt-2 inline-block font-medium">
                  hello@symbinx.com
                </a>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-silver-mist text-xs">
            © {new Date().getFullYear()} Symbinx Digital. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="#" className="text-silver-mist hover:text-polar-white transition-colors text-xs hover-target">Privacy Policy</Link>
            <Link href="#" className="text-silver-mist hover:text-polar-white transition-colors text-xs hover-target">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
