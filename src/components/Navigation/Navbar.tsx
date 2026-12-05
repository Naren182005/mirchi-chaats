"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Image from "next/image";

import { PillNav } from "./PillNav";

export const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const navItems = [
    { label: "Home", id: "home" },
    { label: "Story", id: "story" },
    { label: "Menu", id: "menu" },
    { label: "Franchise", id: "franchise" },
    { label: "Contact", id: "contact" },
  ];

  // ScrollSpy to track active section in view
  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 140;

      for (const item of [...navItems].reverse()) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.offsetTop;
          if (scrollPosition >= top) {
            setActiveSection(item.id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    setMobileMenuOpen(false);

    const lenis = typeof window !== "undefined" ? (window as any).__lenis : null;

    if (id === "home") {
      if (lenis) {
        lenis.scrollTo(0, { duration: 1.2 });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      return;
    }

    const el = document.getElementById(id);
    if (el) {
      const headerOffset = 85;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      if (lenis) {
        lenis.scrollTo(offsetPosition, { duration: 1.2 });
      } else {
        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        });
      }
    }
  };

  return (
    <>
      {/* Full-Width Solid White Top Header */}
      <header
        style={{ backgroundColor: "#ffffff" }}
        className="fixed top-0 left-0 right-0 z-[100] w-full bg-white border-b border-neutral-200 shadow-sm transition-all"
      >
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 h-20 flex items-center justify-between">
          {/* Left Brand: Mirchi Chaats Logo Only */}
          <button
            onClick={() => scrollToSection("home")}
            className="flex items-center justify-start group cursor-pointer bg-transparent border-none p-0 focus:outline-none"
            aria-label="Mirchi Chaats Home"
          >
            <div className="relative h-14 w-auto flex items-center justify-start overflow-hidden rounded-xl shadow-sm border border-neutral-200/80">
              <Image
                src="/mirchi-logo.png"
                alt="Mirchi Chaats Logo"
                width={370}
                height={228}
                className="object-contain h-full w-auto transition-transform group-hover:scale-[1.03]"
                priority
              />
            </div>
          </button>

          {/* Right Navigation Links with PillNav Effect */}
          <div className="hidden md:block">
            <PillNav
              items={navItems.map((item) => ({
                label: item.label,
                id: item.id,
                onClick: () => scrollToSection(item.id),
              }))}
              activeId={activeSection}
              baseColor="#DC2626"
              pillColor="transparent"
              pillTextColor="#1E0B0E"
              hoveredPillTextColor="#ffffff"
            />
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-[#1E0B0E] hover:text-[#DC2626] rounded-lg hover:bg-black/5 transition-colors bg-transparent border-none cursor-pointer"
            aria-label="Toggle Navigation"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Drawer Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              style={{ backgroundColor: "#FFFDF5" }}
              className="md:hidden border-t-2 border-[#DC2626] bg-[#FFFDF5] px-6 py-4 shadow-lg flex flex-col gap-2"
            >
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`py-3 px-4 rounded-xl text-left font-sans text-base transition-colors border-none cursor-pointer font-bold ${
                    activeSection === item.id
                      ? "bg-[#DC2626] text-[#FFDE00]"
                      : "text-[#1E0B0E] hover:bg-[#FFDE00]/30 hover:text-[#DC2626] bg-transparent"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
};
