"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { navLinks, easings } from "@/lib/constants";
import Logo from "@/components/ui/Logo";
import MagneticElement from "@/components/ui/MagneticElement";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    let ticking = false;
    const sections = navLinks.map(link => link.href.substring(1)).filter(Boolean);

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrolled(window.scrollY > 50);
          
          let current = "";
          if (window.scrollY >= 100) {
            for (const id of sections) {
              const el = document.getElementById(id);
              if (el) {
                const rect = el.getBoundingClientRect();
                // If the top of the section is above the middle of the screen, it becomes active
                if (rect.top <= window.innerHeight * 0.4) {
                  current = id;
                }
              }
            }
          }
          setActiveSection(current);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // Check on mount
    
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 1, ease: easings.smoothOut }}
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          scrolled
            ? "py-4 bg-black/40 backdrop-blur-xl shadow-[0_4px_30px_rgba(0,0,0,0.1)]"
            : "py-6 bg-transparent"
        }`}
      >
        <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
          {/* Logo */}
          <Logo />

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <ul className="flex items-center gap-8">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.substring(1);
                return (
                  <li key={link.label}>
                    <MagneticElement>
                      <a
                        href={link.href}
                        onClick={(e) => {
                          if (link.href.startsWith("#")) {
                            e.preventDefault();
                            document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' });
                          }
                        }}
                        className={`text-sm font-medium tracking-wide hover-target cursor-pointer transition-all duration-300 ${
                          isActive 
                            ? "text-symbinx-mint drop-shadow-[0_0_8px_rgba(91,212,164,0.5)]" 
                            : "text-polar-white/80 hover:text-symbinx-mint"
                        }`}
                      >
                        {link.label}
                      </a>
                    </MagneticElement>
                  </li>
                );
              })}
            </ul>

            <MagneticElement>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector("#contact")?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="relative overflow-hidden group rounded-full bg-white/5 border border-white/10 px-6 py-2.5 hover-target cursor-pointer"
              >
                <span className="relative z-10 text-sm font-medium text-polar-white transition-colors group-hover:text-void-black">
                  Let's Talk
                </span>
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-symbinx-mint to-neon-jade opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ originY: 1 }}
                  initial={{ scaleY: 0 }}
                  whileHover={{ scaleY: 1 }}
                  transition={{ duration: 0.4, ease: easings.smoothOut }}
                />
              </a>
            </MagneticElement>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden relative z-[60] p-2 hover-target focus:outline-none"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <div className="w-6 h-5 flex flex-col justify-between">
              <span
                className={`w-full h-0.5 bg-polar-white transition-transform duration-300 ${
                  mobileMenuOpen ? "rotate-45 translate-y-2.5" : ""
                }`}
              />
              <span
                className={`w-full h-0.5 bg-polar-white transition-opacity duration-300 ${
                  mobileMenuOpen ? "opacity-0" : ""
                }`}
              />
              <span
                className={`w-full h-0.5 bg-polar-white transition-transform duration-300 ${
                  mobileMenuOpen ? "-rotate-45 -translate-y-2" : ""
                }`}
              />
            </div>
          </button>
        </div>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: "-100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-100%" }}
            transition={{ duration: 0.6, ease: easings.smoothInOut }}
            className="fixed inset-0 z-50 bg-void-black/95 backdrop-blur-2xl flex flex-col items-center justify-center"
          >
            <ul className="flex flex-col items-center gap-8">
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 + 0.3, duration: 0.5, ease: easings.smoothOut }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-3xl font-heading font-medium text-polar-white hover:text-symbinx-mint transition-colors"
                  >
                    {link.label}
                  </Link>
                </motion.li>
              ))}
              <motion.li
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navLinks.length * 0.1 + 0.3, duration: 0.5, ease: easings.smoothOut }}
                className="mt-8"
              >
                <Link
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-full bg-symbinx-mint text-void-black px-8 py-4 text-lg font-medium"
                >
                  Let's Talk
                </Link>
              </motion.li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
