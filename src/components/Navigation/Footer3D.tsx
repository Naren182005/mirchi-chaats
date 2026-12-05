"use client";

import React from "react";
import { Phone, MessageCircle } from "lucide-react";
import { MIRCHI_BRAND } from "@/data/mirchiData";

export const Footer3D: React.FC = () => {
  return (
    <footer className="relative w-full overflow-hidden text-white font-sans">
      {/* Smooth Wave Blend from #ffffff into #1E0B0E */}
      <div className="relative w-full bg-white -mb-1">
        <div className="h-12 sm:h-20 w-full bg-gradient-to-b from-white via-white/90 to-[#1E0B0E]/15 pointer-events-none" />

        <div className="relative w-full overflow-hidden leading-none">
          <svg
            className="relative block w-full h-16 sm:h-24 md:h-28 text-[#1E0B0E]"
            viewBox="0 0 1440 180"
            fill="none"
            preserveAspectRatio="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0,64L48,80C96,96,192,128,288,138.7C384,149,480,139,576,117.3C672,96,768,64,864,64C960,64,1056,96,1152,112C1248,128,1344,128,1392,128L1440,128L1440,180L1392,180C1344,180,1248,180,1152,180C1056,180,960,180,864,180C768,180,672,180,576,180C480,180,384,180,288,180C192,180,96,180,48,180L0,180Z"
              fill="#DC2626"
              fillOpacity="0.35"
            />
            <path
              d="M0,96L60,106.7C120,117,240,139,360,133.3C480,128,600,96,720,90.7C840,85,960,107,1080,117.3C1200,128,1320,128,1380,128L1440,128L1440,180L1380,180C1320,180,1200,180,1080,180C960,180,840,180,720,180C600,180,480,180,360,180C240,180,120,180,60,180L0,180Z"
              fill="#FFDE00"
              fillOpacity="0.35"
            />
            <path
              d="M0,128L48,122.7C96,117,192,107,288,112C384,117,480,139,576,144C672,149,768,139,864,128C960,117,1056,107,1152,106.7C1248,107,1344,117,1392,122.7L1440,128L1440,180L1392,180C1344,180,1248,180,1152,180C1056,180,960,180,864,180C768,180,672,180,576,180C480,180,384,180,288,180C192,180,96,180,48,180L0,180Z"
              fill="#1E0B0E"
            />
          </svg>
        </div>
      </div>

      {/* Main Footer Body */}
      <div className="relative bg-[#1E0B0E] pt-6 pb-10 sm:pb-12 px-4 sm:px-6 lg:px-8">
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-[#FFDE00]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-6 -right-32 w-96 h-96 bg-[#DC2626]/20 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto space-y-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div className="lg:col-span-7 space-y-2">
              <div className="text-xs font-black uppercase tracking-widest text-[#FFDE00]">
                {MIRCHI_BRAND.tagline} • Coimbatore
              </div>
              <h3 className="text-xl sm:text-2xl md:text-3xl font-black text-white tracking-tight">
                Craving Fresh Street Chaats or Planning a Franchise?
              </h3>
              <p className="text-xs sm:text-sm text-white/80 max-w-xl leading-relaxed">
                {MIRCHI_BRAND.fullAddress} • Rated {MIRCHI_BRAND.googleRating}/5 across{" "}
                {MIRCHI_BRAND.googleReviewsCount}+ Google Reviews.
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-wrap sm:flex-nowrap gap-3 items-center justify-start lg:justify-end">
              <a
                href={`https://wa.me/${MIRCHI_BRAND.primaryWhatsapp}?text=${encodeURIComponent(
                  "Hi Mirchi Chaats! I want to place a direct chaat order."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-[#DC2626] hover:bg-[#B91C1C] text-white font-black text-xs sm:text-sm shadow-lg transition-all border-2 border-[#FFDE00]"
              >
                <MessageCircle className="w-4 h-4 text-[#FFDE00]" />
                <span>Direct WhatsApp Order</span>
              </a>

              <a
                href={`tel:+91${MIRCHI_BRAND.primaryPhone}`}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-[#FFDE00] hover:bg-[#FACC15] text-[#1E0B0E] font-black text-xs sm:text-sm transition-all"
              >
                <Phone className="w-4 h-4 text-[#DC2626]" />
                <span>+91 {MIRCHI_BRAND.primaryPhone}</span>
              </a>
            </div>
          </div>

          <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-white/80 font-semibold text-center">
            <p>
              © {new Date().getFullYear()}{" "}
              <span className="text-[#FFDE00] font-black">MIRCHI CHAATS</span> — Vysial Street, Town Hall, Coimbatore.
            </p>
            <p className="text-[#FFDE00]/90 font-bold">
              Franchise Desk: 9994367744 • 9994147744 • 9597400881
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
