"use client";

import React, { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { homeHero, HeroSlide, fonts, getObjectPosClass } from "@/data/fashionData";

const HERO_SLIDES: HeroSlide[] = homeHero.slides;

export default function PersonalHero() {
  const [currentIdx, setCurrentIdx] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrentIdx((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  // Auto-advance carousel every 5s
  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 5000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  const activeSlide = HERO_SLIDES[currentIdx];

  return (
    <section className="relative w-full overflow-hidden">
      {/* Hero Container */}
      <div className="relative w-full overflow-hidden bg-black shadow-2xl h-[32svh] min-h-[220px] sm:h-[65svh] sm:min-h-[440px] md:h-[72svh] lg:h-[82svh] lg:min-h-[540px] max-h-[900px] flex items-end">
        
        {/* Carousel Slides */}
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = currentIdx === idx;
          return (
            <div
              key={slide.image}
              className={`absolute inset-0 z-0 w-full h-full transition-opacity duration-1000 ease-in-out ${
                isActive ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
              }`}
            >
              <Image
                src={slide.image}
                alt={slide.alt}
                fill
                priority={idx === 0}
                quality={90}
                sizes="100vw"
                style={{ objectPosition: slide.objectPosition }}
                className={`object-cover ${getObjectPosClass(slide.objectPosition)} w-full h-full`}
              />

              {/* Vignette */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/30 via-transparent to-transparent pointer-events-none" />
            </div>
          );
        })}

        {/* Bottom Shadow */}
        <div className="absolute inset-x-0 bottom-0 h-10 sm:h-12 md:h-16 lg:h-20 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/40 to-transparent pointer-events-none z-20" />

        {/* Slide Indicators */}
        <div className="absolute inset-0 z-30 mx-auto w-full max-w-[1400px] pointer-events-none">
        <div className="absolute bottom-3 right-2.5 sm:bottom-4 sm:right-3 md:bottom-6 md:right-4 lg:bottom-8 lg:right-6 flex items-center gap-1.5 sm:gap-2 pointer-events-auto">
          {HERO_SLIDES.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setCurrentIdx(i)}
              aria-label={`Switch to slide ${i + 1}`}
              className={`h-1.5 sm:h-2 rounded-full transition-all duration-500 cursor-pointer ${
                currentIdx === i
                  ? "w-6 sm:w-8 bg-gradient-to-r from-[#C9A96E] via-[#DFC18A] to-[#E5C583] shadow-[0_0_12px_rgba(201,169,110,0.8)]"
                  : "w-1.5 sm:w-2 bg-white/40 hover:bg-white/70"
              }`}
            />
          ))}
        </div>
        </div>

        {/* Slide Title */}
        <div className="relative z-30 mx-auto w-full max-w-[1400px] px-2 sm:px-3 md:px-5 pb-3 sm:pb-5 md:pb-8 lg:pb-10 flex items-end justify-start pointer-events-none">
          <h1
            key={currentIdx}
            className={`${fonts.heading} text-2xl min-[420px]:text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black tracking-tight leading-[1.1] pb-1.5 sm:pb-2 text-left select-none pointer-events-auto bg-gradient-to-r from-[#C9A96E] via-[#DFC18A] to-[#E5C583] bg-clip-text text-transparent drop-shadow-[0_4px_30px_rgba(0,0,0,0.9)] animate-fade-in transition-all duration-700 max-w-full break-words`}
          >
            {activeSlide.line1}<br />
            {activeSlide.line2}
          </h1>
        </div>

      </div>
    </section>
  );
}
