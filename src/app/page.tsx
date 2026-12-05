"use client";

import React, { useMemo } from "react";
import { ScrollyCanvas } from "@/components/CanvasScroller/ScrollyCanvas";
import { ProductShowcase3D } from "@/components/3D/ProductShowcase3D";
import { Franchise3D } from "@/components/3D/Franchise3D";
import { Contact3D } from "@/components/3D/Contact3D";
import StackSpread from "@/components/UI/stack-spread";
import ScrollVelocity from "@/components/UI/ScrollVelocity";
import { CinematicScroll } from "@/components/lightswind/cinematic-scroll";

export default function HomePage() {
  const heroFramePaths = useMemo(() => {
    const intro = Array.from({ length: 31 }, (_, i) => {
      const padded = String(i + 1).padStart(4, "0");
      return `/intro_sequence/frame_${padded}.jpg`;
    });
    const food = Array.from({ length: 68 }, (_, i) => {
      const padded = String(i + 22).padStart(4, "0");
      return `/sequence/frame_${padded}.png`;
    });
    return [...intro, ...food];
  }, []);

  return (
    <>
      <CinematicScroll accentColor="#DC2626" blurMax={20} blurSize={80}>
        <div className="w-full pt-20 bg-white">
          {/* Section 1: 3D Scrollytelling Hero Canvas (36 Intro Frames + 68 Food Frames = 104 Frames) */}
          <section id="home" className="relative w-full">
            <ScrollyCanvas framePaths={heroFramePaths} />
          </section>

          {/* Dynamic Velocity Marquee Ribbon 1 (Clean White) */}
          <div className="py-5 bg-white overflow-hidden border-y border-neutral-200">
            <ScrollVelocity
              texts={[
                "MIRCHI CHAATS • HOT, TANGY & CRUNCHY • 29-525 VYSIAL STREET, TOWN HALL, COIMBATORE •",
                "MASALA PURI • BHEL PURI (MASALA STYLE, NO CHUTNEY) • DAHI PURI • CHEESE PAV BHAJI •",
              ]}
              velocity={60}
              className="text-[#1E0B0E]/15 font-black uppercase text-2xl sm:text-4xl lg:text-5xl tracking-wider font-sans"
            />
          </div>

          {/* Section 2: Interactive 3D Card Stack Spread */}
          <section id="story" className="relative w-full scroll-mt-24 bg-white">
            <StackSpread bgColor="#ffffff" />
          </section>

          {/* Dynamic Velocity Marquee Ribbon 2 (Clean White) */}
          <div className="py-5 bg-white overflow-hidden border-y border-neutral-200">
            <ScrollVelocity
              texts={[
                "4.3/5 GOOGLE RATING • 502+ REVIEWS • FRESHLY PREPARED & AFFORDABLE STREET FOOD •",
                "WE SERVE AT YOUR PLACE • YOU ARE THE BOSS • BRAND NAME IS OURS • FRANCHISE ENQUIRY: 9994367744 •",
              ]}
              velocity={50}
              className="text-[#DC2626]/20 font-black uppercase text-2xl sm:text-4xl lg:text-5xl tracking-wider font-sans"
            />
          </div>

          {/* Section 3: 3D Interactive Menu & Direct Ordering */}
          <section id="menu" className="relative w-full scroll-mt-24">
            <ProductShowcase3D />
          </section>

          {/* Section 4: Yellow-Themed Franchise 3D Poster (No Carts / No Kiosks) */}
          <Franchise3D />

          {/* Section 5: Store Location, Google Reviews & Direct Contact */}
          <section id="contact" className="relative w-full scroll-mt-24">
            <Contact3D />
          </section>
        </div>
      </CinematicScroll>
    </>
  );
}
