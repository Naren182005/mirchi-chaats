"use client";

import React from "react";
import { motion } from "framer-motion";
import { Phone, MessageCircle } from "lucide-react";
import { MIRCHI_FRANCHISE, MIRCHI_BRAND } from "@/data/mirchiData";

export const Franchise3D: React.FC = () => {
  const handleWhatsAppFranchise = () => {
    const msg = encodeURIComponent(
      "Hello Mirchi Chaats Franchise Team! I am interested in opening a Mirchi Chaats franchise. Please share location & fee details."
    );
    window.open(`https://wa.me/${MIRCHI_BRAND.primaryWhatsapp}?text=${msg}`, "_blank");
  };

  return (
    <section
      id="franchise"
      className="relative w-full min-h-screen bg-white flex flex-col items-center justify-center overflow-hidden border-y border-neutral-200 scroll-mt-20 py-8 sm:py-12"
    >
      {/* Clean White Background with Centered Franchise Poster */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-5xl mx-auto px-4 flex flex-col items-center"
      >
        <div className="relative w-fit mx-auto overflow-hidden rounded-3xl shadow-2xl border-2 border-neutral-200 bg-white">
          <img
            src="/mirchi-franchise-poster.jpg"
            alt="Own a Proven Mirchi Chaats Franchise — Hot, Tangy & Crunchy"
            className="w-auto max-w-full h-auto max-h-[calc(100vh-9rem)] object-contain mx-auto block"
          />
        </div>

        {/* Interactive Click-to-Call & WhatsApp Bar below poster */}
        <div className="w-full max-w-5xl px-4 pt-5 pb-2 flex flex-wrap items-center justify-center gap-3">
          {MIRCHI_FRANCHISE.contacts.map((num) => (
            <a
              key={num}
              href={`tel:+91${num}`}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-[#1E0B0E] text-[#1E0B0E] hover:text-[#FFDE00] border-2 border-[#1E0B0E] font-black text-xs sm:text-sm shadow-md transition"
            >
              <Phone className="w-4 h-4 text-[#DC2626]" />
              <span>+91 {num}</span>
            </a>
          ))}

          <button
            type="button"
            onClick={handleWhatsAppFranchise}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] text-white border-2 border-[#1E0B0E] font-black text-xs sm:text-sm shadow-md transition cursor-pointer active:scale-95"
          >
            <MessageCircle className="w-4 h-4 text-[#FFDE00]" />
            <span>Enquire on WhatsApp</span>
          </button>
        </div>
      </motion.div>
    </section>
  );
};
