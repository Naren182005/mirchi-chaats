"use client";

import React, { useState } from "react";
import { Phone, MapPin, Star, ArrowRight } from "lucide-react";
import { FlowingMenu } from "@/components/UI/FlowingMenu";
import PixelCard from "@/components/UI/PixelCard";
import BorderGlow from "@/components/UI/BorderGlow";
import { MIRCHI_BRAND } from "@/data/mirchiData";

export const Contact3D: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    enquiryType: "Direct Food Order / Party Bulk",
    message: "",
  });
  const [submitted, setSubmitted] = useState<boolean>(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);

    const text = `🌶️ New Enquiry for MIRCHI CHAATS (Coimbatore):\n- Name: ${formData.name}\n- Phone: ${formData.phone}\n- Type: ${formData.enquiryType}\n- Message: ${formData.message}`;
    const encoded = encodeURIComponent(text);
    window.open(`https://wa.me/${MIRCHI_BRAND.primaryWhatsapp}?text=${encoded}`, "_blank");
  };

  const flowingMenuItems = [
    {
      link: `tel:+91${MIRCHI_BRAND.primaryPhone}`,
      text: "Call Town Hall Store",
      image: "/sequence/frame_0001.jpg",
    },
    {
      link: `https://wa.me/${MIRCHI_BRAND.primaryWhatsapp}`,
      text: "WhatsApp Direct Order",
      image: "/sequence/frame_0200.jpg",
    },
    {
      link: "#menu",
      text: "Hot, Tangy & Crunchy Menu",
      image:
        "https://images.openai.com/static-rsc-4/zbgHEt20lOJNdwZV1GZo6i26Bs4q-WzDeO2OLrHfeu4rWzBWJ651X2MPbPgrdQOi5Pj7sb4fJGTNU_qKjPk1bddmf9peCt7I3JFeCsmbqRYVqQVk-a9zcmgU7A-7hDoXR3aYRMniE4LbWLw3vk6TZ_SDhtrIqHaaZ0Mg6QvXb7I?purpose=inline",
    },
    {
      link: "#franchise",
      text: "Franchise Partnerships",
      image: "/sequence/frame_0100.jpg",
    },
  ];

  return (
    <section
      id="contact"
      style={{ backgroundColor: "#ffffff" }}
      className="relative w-full py-20 sm:py-28 px-4 sm:px-6 lg:px-8 text-[#1E0B0E]"
    >
      <div className="max-w-5xl mx-auto space-y-16">
        {/* Header */}
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FFDE00] border border-[#DC2626] text-xs font-black text-[#1E0B0E]">
            <Star className="w-3.5 h-3.5 fill-[#DC2626] text-[#DC2626]" />
            <span>4.3/5 Rating • 502 Google Reviews</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-[#DC2626] font-sans">
            Visit &amp; Contact Us
          </h2>
          <p className="text-xs sm:text-sm text-[#4A2C30] font-semibold leading-relaxed">
            Craving fresh chaats in Coimbatore or looking to start a Mirchi Chaats franchise?
            Reach our Town Hall store directly.
          </p>
        </div>

        {/* Split Card Container with BorderGlow */}
        <BorderGlow
          edgeSensitivity={35}
          glowColor="45 100 50"
          backgroundColor="#ffffff"
          borderRadius={24}
          glowRadius={40}
          glowIntensity={1.2}
          coneSpread={28}
          animated={true}
          colors={["#FFDE00", "#DC2626", "#F59E0B"]}
          className="max-w-4xl mx-auto shadow-xl"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 w-full bg-white rounded-3xl overflow-hidden border-2 border-[#FFDE00]">
            {/* Left Column: Dark Chilli Info Box with Interactive Pixel Shimmer */}
            <div className="lg:col-span-5 relative">
              <PixelCard
                variant="default"
                colors="#FFDE00,#DC2626,#FACC15,#ffffff,#EF4444"
                speed={45}
                gap={7}
                className="w-full h-full bg-[#1E0B0E] text-white p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden rounded-none"
              >
                <div className="space-y-7 relative z-10">
                  <div>
                    <div className="text-[11px] font-black uppercase tracking-widest text-[#FFDE00] mb-1">
                      Coimbatore Flagship Store
                    </div>
                    <h3 className="text-2xl font-black font-sans tracking-tight text-white">
                      MIRCHI CHAATS
                    </h3>
                    <p className="text-xs text-[#FFDE00] font-bold mt-0.5">
                      Hot, Tangy &amp; Crunchy
                    </p>
                  </div>

                  {/* Store Location */}
                  <div className="flex items-start gap-3.5">
                    <div className="p-2.5 rounded-xl bg-[#DC2626] text-[#FFDE00] flex-shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-white leading-snug">
                        {MIRCHI_BRAND.address}
                      </div>
                      <div className="text-xs text-white/80 mt-0.5">
                        {MIRCHI_BRAND.city} - {MIRCHI_BRAND.pincode}, {MIRCHI_BRAND.state}, {MIRCHI_BRAND.country}
                      </div>
                    </div>
                  </div>

                  {/* Direct Hotlines */}
                  <div className="flex items-start gap-3.5">
                    <div className="p-2.5 rounded-xl bg-[#FFDE00] text-[#1E0B0E] flex-shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div className="space-y-1">
                      <div className="text-xs font-black uppercase tracking-wider text-[#FFDE00]">
                        Order &amp; Franchise Hotlines
                      </div>
                      {MIRCHI_BRAND.phones.map((num) => (
                        <a
                          key={num}
                          href={`tel:+91${num}`}
                          className="text-sm font-bold text-white hover:text-[#FFDE00] transition-colors block"
                        >
                          +91 {num}
                        </a>
                      ))}
                    </div>
                  </div>

                  {/* Google Rating Badge */}
                  <div className="flex items-center gap-3 bg-white/10 border border-[#FFDE00]/40 rounded-2xl p-3.5">
                    <Star className="w-6 h-6 text-[#FFDE00] fill-[#FFDE00] shrink-0" />
                    <div>
                      <div className="text-sm font-black text-white">
                        {MIRCHI_BRAND.googleRating} / 5.0 on Google
                      </div>
                      <div className="text-[11px] text-white/75 font-semibold">
                        Based on {MIRCHI_BRAND.googleReviewsCount} verified customer reviews
                      </div>
                    </div>
                  </div>
                </div>
              </PixelCard>
            </div>

            {/* Right Column: Direct Order & Franchise Enquiry Form */}
            <div className="lg:col-span-7 bg-white p-8 sm:p-10 flex flex-col justify-center">
              <h3 className="text-xl sm:text-2xl font-black text-[#1E0B0E] font-sans mb-6">
                Send Direct Order or Franchise Enquiry
              </h3>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-[11px] font-black uppercase tracking-wider text-[#4A2C30] mb-1.5">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Karthik Raja"
                    className="w-full rounded-xl bg-[#FFFDF5] border-2 border-[#FFDE00] px-4 py-2.5 text-xs font-bold text-[#1E0B0E] placeholder-[#4A2C30]/50 focus:outline-none focus:border-[#DC2626] transition-all"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-black uppercase tracking-wider text-[#4A2C30] mb-1.5">
                    Phone / WhatsApp Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91 9xxxxxxxxx"
                    className="w-full rounded-xl bg-[#FFFDF5] border-2 border-[#FFDE00] px-4 py-2.5 text-xs font-bold text-[#1E0B0E] placeholder-[#4A2C30]/50 focus:outline-none focus:border-[#DC2626] transition-all"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-black uppercase tracking-wider text-[#4A2C30] mb-1.5">
                    Enquiry Type
                  </label>
                  <select
                    value={formData.enquiryType}
                    onChange={(e) => setFormData({ ...formData, enquiryType: e.target.value })}
                    className="w-full rounded-xl bg-[#FFFDF5] border-2 border-[#FFDE00] px-4 py-2.5 text-xs font-bold text-[#1E0B0E] focus:outline-none focus:border-[#DC2626] transition-all"
                  >
                    <option value="Direct Food Order / Party Bulk">Direct Food Order / Party Bulk</option>
                    <option value="Franchise Partnership">Franchise Partnership</option>
                    <option value="Store Feedback">Store Feedback</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-black uppercase tracking-wider text-[#4A2C30] mb-1.5">
                    Message / Location Details *
                  </label>
                  <textarea
                    rows={3}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Share your chaat order or preferred franchise location..."
                    className="w-full rounded-xl bg-[#FFFDF5] border-2 border-[#FFDE00] p-3 text-xs font-bold text-[#1E0B0E] placeholder-[#4A2C30]/50 focus:outline-none focus:border-[#DC2626] transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 rounded-xl bg-[#DC2626] hover:bg-[#B91C1C] text-white font-black text-xs sm:text-sm border-2 border-[#FFDE00] transition-all shadow-md hover:shadow-lg cursor-pointer mt-2"
                >
                  <span>Connect on WhatsApp</span>
                  <ArrowRight className="w-4 h-4 text-[#FFDE00]" />
                </button>

                {submitted && (
                  <p className="text-center text-xs font-bold text-[#DC2626] pt-2">
                    ✓ Opening direct WhatsApp chat with Mirchi Chaats...
                  </p>
                )}
              </form>
            </div>
          </div>
        </BorderGlow>

        {/* Interactive 3D Flowing Menu */}
        <div className="space-y-4 max-w-4xl mx-auto pt-4">
          <div className="flex items-center justify-center text-xs font-black uppercase tracking-wider text-[#DC2626]">
            <span>Quick Chaat &amp; Franchise Channels</span>
          </div>

          <div className="h-[360px] sm:h-[400px] w-full rounded-3xl shadow-lg border-2 border-[#FFDE00] overflow-hidden bg-white">
            <FlowingMenu
              items={flowingMenuItems}
              speed={14}
              textColor="#1E0B0E"
              bgColor="#FFFDF5"
              marqueeBgColor="#DC2626"
              marqueeTextColor="#FFDE00"
              borderColor="rgba(220, 38, 38, 0.15)"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
