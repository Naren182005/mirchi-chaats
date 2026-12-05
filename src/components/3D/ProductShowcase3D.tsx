"use client";

import React from "react";
import { motion } from "framer-motion";
import { MessageCircle, Phone, ShoppingBag } from "lucide-react";
import { MIRCHI_BRAND } from "@/data/mirchiData";

export const ProductShowcase3D: React.FC = () => {
  const handleDirectWhatsAppOrder = () => {
    const msg = encodeURIComponent(
      `🌶️ *DIRECT ORDER — MIRCHI CHAATS*\n\nHi Mirchi Chaats! I checked your menu and would like to place a direct order:\n• Items: \n• Delivery / Pickup: \n\n📍 29-525, Vysial Street, Town Hall, Coimbatore`
    );
    window.open(`https://wa.me/${MIRCHI_BRAND.primaryWhatsapp}?text=${msg}`, "_blank");
  };

  return (
    <section
      id="menu"
      className="relative w-full py-12 sm:py-16 px-4 sm:px-6 lg:px-8 bg-white text-[#1E0B0E] overflow-hidden scroll-mt-20"
    >
      <div className="max-w-5xl mx-auto flex flex-col items-center space-y-8 relative z-10">
        {/* Official Mirchi Chaats Menu Card Poster */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative w-fit mx-auto overflow-hidden rounded-3xl shadow-2xl border-2 border-neutral-200 bg-white"
        >
          <img
            src="/mirchi-menu-poster.jpg"
            alt="Mirchi Chaats Official Menu — Chaat & Puri, Bhel, Dahi Items, Cheese Items, Snacks, Beverages & Sweets"
            className="w-auto max-w-full h-auto max-h-[calc(100vh-9rem)] object-contain mx-auto block"
          />
        </motion.div>

        {/* Direct Customer Order Bar */}
        <div className="w-full max-w-2xl bg-[#1E0B0E] text-white rounded-3xl p-5 sm:p-6 border-2 border-[#FFDE00] shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-center sm:text-left">
            <div className="w-11 h-11 rounded-2xl bg-[#FFDE00] text-[#1E0B0E] flex items-center justify-center shrink-0">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <div>
              <div className="text-sm sm:text-base font-black text-[#FFDE00]">
                Direct Customer Order
              </div>
              <div className="text-xs text-white/80 font-semibold">
                Order directly from our Town Hall kitchen — zero commissions!
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handleDirectWhatsAppOrder}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#DC2626] hover:bg-[#B91C1C] text-white font-black text-xs sm:text-sm border-2 border-[#FFDE00] shadow-md transition cursor-pointer active:scale-95"
            >
              <MessageCircle className="w-4 h-4 text-[#FFDE00]" />
              <span>Order on WhatsApp</span>
            </button>

            <a
              href={`tel:+91${MIRCHI_BRAND.primaryPhone}`}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-2xl bg-[#FFDE00] hover:bg-[#FACC15] text-[#1E0B0E] font-black text-xs sm:text-sm border-2 border-[#1E0B0E] transition"
            >
              <Phone className="w-4 h-4 text-[#DC2626]" />
              <span>Call</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
