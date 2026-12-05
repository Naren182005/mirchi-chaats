"use client";

import React from "react";
import { motion, MotionValue, useTransform, useScroll } from "framer-motion";
import { useScrolly } from "./ScrollyCanvas";
import { Star, MapPin, Flame } from "lucide-react";

interface MirchiOverlayProps {
  scrollYProgress?: MotionValue<number>;
}

export const MirchiOverlay: React.FC<MirchiOverlayProps> = ({
  scrollYProgress: propScroll,
}) => {
  const context = useScrolly();
  const { scrollYProgress: fallbackScroll } = useScroll();
  const scrollYProgress = propScroll || context?.scrollYProgress || fallbackScroll;

  // Section 1: Brand Launch (0% - 24%)
  const s1Opacity = useTransform(scrollYProgress, [0, 0.15, 0.24], [1, 0.95, 0]);
  const s1Y = useTransform(scrollYProgress, [0, 0.24], [0, -50]);
  const s1Scale = useTransform(scrollYProgress, [0, 0.24], [1, 0.96]);

  // Section 2: Hot, Tangy & Crunchy Craft (25% - 49%)
  const s2Opacity = useTransform(scrollYProgress, [0.24, 0.30, 0.44, 0.50], [0, 1, 1, 0]);
  const s2Y = useTransform(scrollYProgress, [0.24, 0.32, 0.44, 0.50], [40, 0, 0, -40]);

  // Section 3: Masala-Tossed Bhel & Signature Chaats (50% - 74%)
  const s3Opacity = useTransform(scrollYProgress, [0.50, 0.56, 0.70, 0.76], [0, 1, 1, 0]);
  const s3Y = useTransform(scrollYProgress, [0.50, 0.58, 0.70, 0.76], [40, 0, 0, -40]);

  // Section 4: Town Hall Icon & Franchise Expansion (76% - 98%)
  const s4Opacity = useTransform(scrollYProgress, [0.76, 0.82, 0.92, 0.98], [0, 1, 1, 0]);
  const s4Y = useTransform(scrollYProgress, [0.76, 0.84, 0.92, 0.98], [40, 0, 0, -30]);

  return (
    <div className="relative h-full w-full pointer-events-none select-none">
      {/* ============================================================ */}
      {/* SECTION 1: 0% - 24% | Mirchi Chaats 3D Hero Launch           */}
      {/* ============================================================ */}
      <motion.div
        style={{ opacity: s1Opacity, y: s1Y, scale: s1Scale }}
        className="absolute inset-0 top-16 sm:top-20 pb-6 flex flex-col items-center justify-end sm:justify-center px-4 sm:px-6 text-center"
      >
        <div className="max-w-4xl space-y-3 sm:space-y-4 my-auto pt-36 sm:pt-44">
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1E0B0E]/85 border border-[#FFDE00]/60 text-[#FFDE00] text-xs font-extrabold tracking-wide shadow-lg backdrop-blur-md"
          >
            <Star className="w-3.5 h-3.5 fill-[#FFDE00] text-[#FFDE00]" />
            <span>4.3/5 Google Rating • 502+ Reviews • Coimbatore</span>
          </motion.div>

          <div className="flex flex-col items-center">
            <h1 className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight leading-tight">
              <motion.span
                initial={{ opacity: 0, x: -60 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                className="inline-block text-white [text-shadow:_0_4px_18px_rgba(0,0,0,0.95)]"
              >
                MIRCHI CHAATS
              </motion.span>
              <br />
              <motion.span
                initial={{ opacity: 0, x: 60 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                className="inline-block text-[#FFDE00] [text-shadow:_0_4px_18px_rgba(0,0,0,0.95),_0_0_24px_rgba(220,38,38,0.8)]"
              >
                Hot, Tangy &amp; Crunchy.
              </motion.span>
            </h1>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto max-w-2xl px-3 py-1"
          >
            <p className="text-xs sm:text-base md:text-lg text-white font-bold leading-relaxed [text-shadow:_0_2px_14px_rgba(0,0,0,1),_0_0_25px_rgba(0,0,0,0.95)]">
              Freshly prepared, tasty and affordable street food at 29-525, Vysial Street, Town Hall, Coimbatore.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="flex flex-wrap items-center justify-center gap-3 pt-2 pointer-events-auto"
          >
            <a
              href="#menu"
              className="px-6 py-3 rounded-2xl bg-[#DC2626] hover:bg-[#B91C1C] text-white font-black text-xs sm:text-sm border-2 border-[#FFDE00] shadow-xl transition transform hover:-translate-y-0.5 flex items-center gap-2"
            >
              <Flame className="w-4 h-4 text-[#FFDE00]" />
              <span>Explore 3D Menu &amp; Order</span>
            </a>
            <a
              href="#franchise"
              className="px-6 py-3 rounded-2xl bg-[#FFDE00] hover:bg-[#FACC15] text-[#1E0B0E] font-black text-xs sm:text-sm border-2 border-[#1E0B0E] shadow-xl transition transform hover:-translate-y-0.5"
            >
              Franchise Enquiry
            </a>
          </motion.div>
        </div>
      </motion.div>

      {/* ============================================================ */}
      {/* SECTION 2: 26% - 50% | Pipin' Hot Masala Puri & Ragda        */}
      {/* ============================================================ */}
      <motion.div
        style={{ opacity: s2Opacity, y: s2Y }}
        className="absolute inset-0 top-16 sm:top-20 pb-6 flex items-center justify-start px-5 sm:px-10 md:px-16 lg:px-28 text-left"
      >
        <div className="max-w-xl space-y-3 sm:space-y-4 pointer-events-auto bg-[#1E0B0E]/75 backdrop-blur-md p-5 sm:p-7 rounded-3xl border-2 border-[#FFDE00]/50 shadow-2xl">
          <div className="text-[11px] font-black uppercase tracking-widest text-[#FFDE00]">
            Freshly Prepared • Zero Compromise
          </div>
          <h2 className="text-xl sm:text-3xl md:text-4xl font-black tracking-tight text-white leading-tight">
            STEAMING MASALA PURI &amp; <br />
            <span className="text-[#FFDE00]">CRISPY GOLDEN PURIS.</span>
          </h2>

          <p className="text-xs sm:text-sm md:text-base text-white/90 font-medium leading-relaxed">
            Every plate is made fresh to order with steaming spiced ragda, crunchy nylon sev,
            roasted cumin, and authentic Coimbatore street flavours at pocket-friendly prices.
          </p>
        </div>
      </motion.div>

      {/* ============================================================ */}
      {/* SECTION 3: 50% - 74% | Masala-Style Bhel (No Chutney!)       */}
      {/* ============================================================ */}
      <motion.div
        style={{ opacity: s3Opacity, y: s3Y }}
        className="absolute inset-0 top-16 sm:top-20 pb-6 flex items-center justify-end px-5 sm:px-10 md:px-16 lg:px-28 text-right"
      >
        <div className="max-w-xl space-y-3 sm:space-y-4 flex flex-col items-end pointer-events-auto bg-[#1E0B0E]/75 backdrop-blur-md p-5 sm:p-7 rounded-3xl border-2 border-[#DC2626]/70 shadow-2xl">
          <div className="text-[11px] font-black uppercase tracking-widest text-[#FFDE00]">
            The Mirchi Chaats Difference
          </div>
          <h2 className="text-xl sm:text-3xl md:text-4xl font-black tracking-tight text-white leading-tight">
            MASALA-TOSSED BHEL, <br />
            <span className="text-[#FFDE00]">NOT SOGGY CHUTNEY.</span>
          </h2>

          <p className="text-xs sm:text-sm md:text-base text-white/90 font-medium leading-relaxed text-right">
            Our signature Bhel Puri uses aromatic house spice masala instead of wet chutney — keeping
            every bite crisp, tangy, and crunchy from the first spoon to the last.
          </p>
        </div>
      </motion.div>

      {/* ============================================================ */}
      {/* SECTION 4: 76% - 98% | Town Hall Icon & Franchise            */}
      {/* ============================================================ */}
      <motion.div
        style={{ opacity: s4Opacity, y: s4Y }}
        className="absolute inset-0 top-16 sm:top-20 pb-6 flex items-center justify-center px-5 sm:px-10 text-center"
      >
        <div className="max-w-2xl space-y-3 sm:space-y-4 pointer-events-auto bg-[#1E0B0E]/80 backdrop-blur-md p-6 sm:p-8 rounded-3xl border-2 border-[#FFDE00] shadow-2xl">
          <div className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-widest text-[#FFDE00]">
            <MapPin className="w-3.5 h-3.5 text-[#DC2626]" />
            <span>29-525, Vysial Street, Town Hall • Coimbatore 641001</span>
          </div>
          <h2 className="text-2xl sm:text-4xl font-black tracking-tight text-white leading-tight">
            COIMBATORE&apos;S FAVOURITE <br />
            <span className="text-[#FFDE00]">CHAAT &amp; FRANCHISE BRAND.</span>
          </h2>
          <p className="text-xs sm:text-sm text-white/90 font-medium">
            Order directly for hot doorstep delivery or partner with us to bring Mirchi Chaats to your neighbourhood.
          </p>
        </div>
      </motion.div>
    </div>
  );
};
