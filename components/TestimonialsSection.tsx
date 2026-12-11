"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import ScrollReveal from "@/components/ScrollReveal";
import { testimonials, testimonialsSectionData, fonts, ui } from "@/data/fashionData";

export default function TestimonialsSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);
  const [repeats, setRepeats] = useState(4);

  // Repeat the list enough to always overfill the screen, however wide it is
  useEffect(() => {
    const updateRepeats = () => {
      const cycleWidth = testimonials.length * (360 + 20);
      setRepeats(Math.ceil(window.innerWidth / cycleWidth) + 2);
    };
    updateRepeats();
    window.addEventListener("resize", updateRepeats);
    return () => window.removeEventListener("resize", updateRepeats);
  }, []);

  const endorsementMarqueeList = Array.from({ length: repeats }, () => testimonials).flat();

  // Move with transform (sub-pixel safe) instead of scrollLeft
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let rafId: number;
    let pos = 0;

    const tick = () => {
      const loopChild = track.children[testimonials.length] as HTMLElement | undefined;
      const cycleWidth = loopChild ? loopChild.offsetLeft - (track.children[0] as HTMLElement).offsetLeft : 0;
      if (!pausedRef.current && cycleWidth > 0) {
        pos += 0.6;
        if (pos >= cycleWidth) pos -= cycleWidth;
        track.style.transform = `translate3d(${-pos}px,0,0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [repeats]);

  return (
    <section className="relative w-full py-8 sm:py-10 md:py-12 px-2 sm:px-3 md:px-5 overflow-hidden select-none">
      <ScrollReveal variant="fade-up" className="mx-auto w-full max-w-[1400px] space-y-3 mb-6">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 pb-3 border-b border-[#1C1C1C]">
          <div>
            <h2 className={`${fonts.heading} text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight`}>
              {testimonialsSectionData.titleStart}
              <em className="italic font-light text-[#E5C583]">
                {testimonialsSectionData.titleHighlight}
              </em>
            </h2>
          </div>
          
        </div>

      </ScrollReveal>

      {/* Marquee Reel */}
      <ScrollReveal variant="fade-up" delay={120} className="w-full overflow-hidden select-none py-2 sm:py-3 min-w-0">
        <div
          ref={trackRef}
          onMouseEnter={() => { pausedRef.current = true; }}
          onMouseLeave={() => { pausedRef.current = false; }}
          className="flex gap-3.5 sm:gap-5 px-2 py-3 w-max will-change-transform"
          title={ui.marqueeTitle}
        >
          {endorsementMarqueeList.map((t, index) => (
            <div
              key={`${t.id}-${index}`}
              className="w-[280px] sm:w-[320px] md:w-[360px] shrink-0 bg-[#0E0E0E]/90 border border-[#222] hover:border-[#C9A96E]/50 p-4 sm:p-5 md:p-6 rounded-2xl flex flex-col justify-between shadow-[0_8px_24px_rgba(0,0,0,0.6)] transition-all duration-500 hover:scale-[1.01] group min-h-[200px]"
            >
              <div className="space-y-3">
                <span className={`${fonts.heading} text-3xl sm:text-4xl text-[#C9A96E]/30 leading-none select-none block`}>
                  &ldquo;
                </span>

                {/* Quote */}
                <p className="text-[14px] sm:text-[15px] md:text-base italic text-[#D8CFBF] leading-relaxed font-light group-hover:text-white transition-colors">
                  {t.quote}
                </p>
              </div>

              {/* Author Info */}
              <div className="flex items-center gap-3 pt-4 border-t border-[#1C1C1C] mt-5">
                <div className="relative w-11 h-11 rounded-full overflow-hidden border border-[#C9A96E]/40 shrink-0 bg-[#161616]">
                  <Image
                    src={t.avatar}
                    alt={t.author}
                    fill
                    sizes="44px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <h4 className={`${fonts.heading} text-[15px] sm:text-base font-bold text-white group-hover:text-[#E5C583] transition-colors leading-tight truncate`}>
                    {t.author}
                  </h4>
                  <p className="text-[11px] uppercase tracking-wider text-[#C9A96E] font-medium leading-tight truncate mt-0.5">
                    {t.role}
                  </p>
                  {t.city && (
                    <p className={`${fonts.mono} text-[10px] font-normal uppercase tracking-widest text-[#777] leading-none mt-1`}>
                      {t.city}
                    </p>
                  )}
                </div>
              </div>

            </div>
          ))}
        </div>
      </ScrollReveal>

    </section>
  );
}
