"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { services, servicesHero, servicesPageData, PortraitPlate, fonts, ui, sectionPath } from "@/data/fashionData";
import ScrollReveal from "@/components/ScrollReveal";

const PORTRAIT_PLATES: PortraitPlate[] = servicesPageData.portraitArchives.items;

export default function ServicesContent() {
  const [selectedPlate, setSelectedPlate] = useState<PortraitPlate | null>(null);
  const portraitReelRef = useRef<HTMLDivElement>(null);
  const portraitPausedRef = useRef(false);
  const [repeats, setRepeats] = useState(4);

  // Repeat the plates enough to always overfill the screen, however wide it is
  useEffect(() => {
    const updateRepeats = () => {
      const cycleWidth = PORTRAIT_PLATES.length * (240 + 12);
      setRepeats(Math.ceil(window.innerWidth / cycleWidth) + 2);
    };
    updateRepeats();
    window.addEventListener("resize", updateRepeats);
    return () => window.removeEventListener("resize", updateRepeats);
  }, []);

  const marqueeList = Array.from({ length: repeats }, () => PORTRAIT_PLATES).flat();

  useEffect(() => {
    const track = portraitReelRef.current;
    if (!track) return;
    let rafId: number;
    let pos = 0;

    const tick = () => {
      const loopChild = track.children[PORTRAIT_PLATES.length] as HTMLElement | undefined;
      const cycleWidth = loopChild ? loopChild.offsetLeft - (track.children[0] as HTMLElement).offsetLeft : 0;
      if (!portraitPausedRef.current && cycleWidth > 0) {
        pos += 0.5;
        if (pos >= cycleWidth) pos -= cycleWidth;
        track.style.transform = `translate3d(${-pos}px,0,0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [repeats]);

  const currentPlateIndex = selectedPlate
    ? PORTRAIT_PLATES.findIndex((p) => p.id === selectedPlate.id)
    : -1;

  const handlePrevPlate = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (currentPlateIndex > -1) {
      const prevIdx = (currentPlateIndex - 1 + PORTRAIT_PLATES.length) % PORTRAIT_PLATES.length;
      setSelectedPlate(PORTRAIT_PLATES[prevIdx]);
    }
  };

  const handleNextPlate = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (currentPlateIndex > -1) {
      const nextIdx = (currentPlateIndex + 1) % PORTRAIT_PLATES.length;
      setSelectedPlate(PORTRAIT_PLATES[nextIdx]);
    }
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedPlate(null);
      } else if (e.key === "ArrowLeft") {
        if (currentPlateIndex > -1) {
          const prevIdx = (currentPlateIndex - 1 + PORTRAIT_PLATES.length) % PORTRAIT_PLATES.length;
          setSelectedPlate(PORTRAIT_PLATES[prevIdx]);
        }
      } else if (e.key === "ArrowRight") {
        if (currentPlateIndex > -1) {
          const nextIdx = (currentPlateIndex + 1) % PORTRAIT_PLATES.length;
          setSelectedPlate(PORTRAIT_PLATES[nextIdx]);
        }
      }
    };
    if (selectedPlate) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedPlate, currentPlateIndex]);

  const { portraitArchives } = servicesPageData;

  return (
    <div className={`${fonts.body} bg-[#0A0A0A] text-[#F5F0E8] font-normal`}>
      
      {/* Section Heading */}
      <section className="w-full py-6 sm:py-8 md:py-10 px-3 sm:px-5 md:px-7 bg-[#0A0A0A]">
        <h1 className={`${fonts.heading} text-center text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight`}>
              {servicesHero.titleStart}
              {servicesHero.titleHighlight && (
                <>
                  {" "}
                  <em className="font-normal italic bg-gradient-to-r from-[#C9A96E] via-[#DFC18A] to-[#E5C583] bg-clip-text text-transparent">
                    {servicesHero.titleHighlight}
                  </em>
                </>
              )}
            </h1>
      </section>

      {/* Atelier Services */}
      <section className="relative w-full overflow-hidden pt-0 pb-8 sm:pb-10 md:pb-12 px-2 sm:px-3 md:px-5 bg-[#0A0A0A]">
        <div className="w-full space-y-10 sm:space-y-14">
          
          {/* Alternating Service Spreads */}
          <div className="space-y-8 sm:space-y-10 md:space-y-12">
            {services.map((srv, idx) => {
              const isEven = idx % 2 === 1;
              const romanNums = ["I", "II", "III", "IV"];
              const roman = romanNums[idx] || "I";

              return (
                <ScrollReveal
                  key={srv.id}
                  variant="fade-up"
                  className="p-6 sm:p-8 lg:p-10 rounded-3xl bg-[#0D0D0D] border border-[#222] hover:border-[#C9A96E]/60 transition-all duration-700 shadow-2xl"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
                    
                    {/* Image Column */}
                    <div className={`lg:col-span-5 relative flex flex-col ${isEven ? "lg:order-2" : "lg:order-1"}`}>
                      <div className="relative w-full h-[200px] min-[420px]:h-[240px] sm:h-[320px] lg:h-full min-h-[200px] sm:min-h-[280px] lg:min-h-0 rounded-2xl overflow-hidden shadow-[0_12px_40px_rgba(0,0,0,0.85)] border border-[#C9A96E]/30 group bg-[#161616] flex-1">
                        {/* Corner Accents */}
                        <div className="absolute top-2.5 left-2.5 w-4 h-4 border-t-2 border-l-2 border-[#C9A96E] z-20 pointer-events-none" />
                        <div className="absolute bottom-2.5 right-2.5 w-4 h-4 border-b-2 border-r-2 border-[#C9A96E] z-20 pointer-events-none" />

                        <Image
                          src={srv.image}
                          alt={srv.title}
                          fill
                          sizes="(max-width: 1024px) 100vw, 45vw"
                          className="object-cover object-[50%_20%] filter brightness-[0.92] contrast-[1.03] group-hover:scale-106 transition-transform duration-700 ease-out"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/85 via-transparent to-transparent pointer-events-none" />

                        {/* Suite Badge */}
                        <div className={`${fonts.mono} absolute top-3 right-3 z-10 bg-[#0A0A0A]/90 backdrop-blur-md px-3.5 py-1 rounded-full border border-[#C9A96E]/50 text-[11px] sm:text-[12px] font-normal uppercase tracking-wider text-[#E5C583] whitespace-nowrap`}>
                          {servicesPageData.suitePrefix}{idx + 1}
                        </div>

                        {/* Bottom Tag */}
                        <div className="absolute bottom-3.5 inset-x-6 z-10 flex justify-center">
                          <span className={`${fonts.mono} text-[10px] sm:text-[11px] font-normal uppercase tracking-wider text-[#C9A96E] bg-[#0A0A0A]/90 backdrop-blur-md px-3.5 py-1 rounded-full border border-[#333] whitespace-nowrap max-w-[85%] truncate shadow-lg`}>
                            {srv.subtitle}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Content Column */}
                    <div className={`lg:col-span-7 flex flex-col justify-between space-y-4 relative ${isEven ? "lg:order-1" : "lg:order-2"}`}>
                      
                      {/* Roman Numeral & Subtitle */}
                      <div className="flex items-center gap-3 flex-wrap">
                        <span className="text-3xl sm:text-4xl italic text-[#C9A96E] font-light">
                          {roman}.
                        </span>
                        <span className={`${fonts.mono} text-[11px] sm:text-[12px] uppercase tracking-[0.12em] text-[#C9A96E] font-bold bg-[#141414] px-4 py-1.5 rounded-full border border-[#C9A96E]/30 whitespace-nowrap`}>
                          {srv.subtitle}
                        </span>
                      </div>

                      <h3 className={`${fonts.heading} text-2xl sm:text-3xl md:text-4xl font-bold text-white leading-tight`}>
                        {srv.title}
                      </h3>

                      <p className="text-base sm:text-lg italic text-[#DFC18A] leading-relaxed font-light border-l-2 border-[#C9A96E] pl-4">
                        &ldquo;{srv.desc}&rdquo;
                      </p>

                      {/* Action Buttons */}
                      <div className="pt-3 flex flex-wrap items-center gap-3">
                        <Link
                          href={sectionPath("contact")}
                          className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#C9A96E] via-[#DFC18A] to-[#E5C583] hover:from-[#DFC18A] hover:to-[#E5C583] text-[#0A0A0A] font-semibold text-[13px] sm:text-[14px] uppercase tracking-[0.1em] px-5 sm:px-6 py-2.5 sm:py-3 rounded-full transition-all duration-300 shadow-[0_4px_20px_rgba(201,169,110,0.3)] hover:shadow-[0_6px_30px_rgba(201,169,110,0.5)] hover:scale-[1.03] active:scale-[0.98] cursor-pointer whitespace-nowrap"
                        >
                          <span>{servicesPageData.exploreSuitePrefix}{idx + 1}</span>
                          <span>→</span>
                        </Link>
                      </div>

                    </div>

                  </div>
                </ScrollReveal>
              );
            })}
          </div>

        </div>
      </section>


      {/* Portrait Archives Reel */}
      <section className="relative w-screen left-1/2 -translate-x-1/2 py-[12px] overflow-hidden">
        <ScrollReveal variant="fade-up" className="mx-auto w-full max-w-[1400px] px-2 sm:px-3 md:px-5 my-[12px] py-[12px] space-y-4">
          
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 pb-3 border-b border-[#1C1C1C]">
            <div>
              <h2 className={`${fonts.heading} text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight`}>
                {portraitArchives.titleStart}
                <em className="italic font-light text-[#E5C583]">
                  {portraitArchives.titleHighlight}
                </em>
              </h2>
            </div>
            
          </div>

        </ScrollReveal>

        {/* Marquee Reel */}
        <ScrollReveal variant="fade-up" delay={120} className="w-full overflow-hidden select-none py-3">
          <div
            ref={portraitReelRef}
            onMouseEnter={() => { portraitPausedRef.current = true; }}
            onMouseLeave={() => { portraitPausedRef.current = false; }}
            className="flex gap-2.5 sm:gap-3 px-3 py-3 w-max will-change-transform"
          >
            {marqueeList.map((plate, index) => (
              <div
                key={`${plate.id}-${index}`}
                onClick={() => setSelectedPlate(plate)}
                className="w-[180px] sm:w-[210px] md:w-[240px] shrink-0 group relative cursor-pointer flex flex-col space-y-2 transition-transform duration-500 hover:scale-[1.03]"
                title={`Click to view ${plate.title}`}
              >
                {/* Portrait Frame */}
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-[#141414] border border-[#2B2B2B] group-hover:border-[#C9A96E] transition-all duration-500 shadow-xl">
                  <Image
                    src={plate.image}
                    alt={plate.title}
                    fill
                    sizes="(max-width: 768px) 210px, 240px"
                    className="object-cover object-[50%_18%] filter grayscale contrast-[1.08] group-hover:grayscale-0 group-hover:scale-106 transition-all duration-700 ease-out"
                  />

                  {/* Plate Number */}
                  <div className={`${fonts.mono} absolute top-2.5 left-2.5 z-10 bg-[#0A0A0A]/90 backdrop-blur-md text-[#C9A96E] text-[11px] sm:text-[12px] font-normal tracking-wider px-2.5 py-0.5 rounded border border-[#C9A96E]/40 shadow-md`}>
                    {plate.plateNumber}
                  </div>

                  {/* Expand Icon */}
                  <div className="absolute top-2.5 right-2.5 z-10 w-7 h-7 rounded-full bg-[#0A0A0A]/80 border border-[#333] text-[#C9A96E] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity text-[13px]">
                    ↗
                  </div>

                  <div className="absolute inset-0 bg-black/25 group-hover:opacity-0 transition-opacity" />
                </div>

                {/* Caption */}
                <div className="px-1 space-y-1">
                  <div className={`${fonts.mono} flex items-center justify-between text-[11px] sm:text-[12px] font-normal uppercase tracking-wider text-[#999]`}>
                    <span>{plate.location}</span>
                    <span>{plate.year}</span>
                  </div>
                  <h4 className={`${fonts.heading} text-[14px] sm:text-[15px] font-bold text-white group-hover:text-[#E5C583] transition-colors line-clamp-1`}>
                    {plate.title}
                  </h4>
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>

      </section>

      {/* Lightbox Modal */}
      {selectedPlate && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-2xl flex items-center justify-center p-3 sm:p-6 lg:p-8 animate-fade-in select-none"
          onClick={() => setSelectedPlate(null)}
        >
          {/* Main Photo Container */}
          <div
            className="relative max-w-5xl w-full h-[82vh] sm:h-[88vh] rounded-3xl overflow-hidden border border-[#C9A96E]/40 bg-[#0E0E0E] shadow-[0_25px_70px_rgba(0,0,0,0.98)] flex items-center justify-center group"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Active Image */}
            <div className="relative w-full h-full">
              <Image
                src={selectedPlate.image}
                alt={selectedPlate.title}
                fill
                priority
                sizes="(max-width: 1280px) 100vw, 1200px"
                className="object-contain sm:object-cover object-[50%_20%]"
              />
            </div>

            {/* Gradient Vignette */}
            <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/80 via-black/40 to-transparent pointer-events-none" />
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/80 via-black/40 to-transparent pointer-events-none" />

            {/* Top Bar */}
            <div className="absolute top-4 left-4 right-4 z-30 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className={`${fonts.mono} bg-[#0A0A0A]/90 backdrop-blur-md px-3.5 py-1 rounded-full border border-[#C9A96E]/50 text-[11px] sm:text-[12px] font-normal uppercase tracking-wider text-[#E5C583]`}>
                  {currentPlateIndex + 1} / {PORTRAIT_PLATES.length}
                </span>
                <span className={`${fonts.mono} text-[13px] sm:text-[14px] font-normal text-white/90 hidden sm:inline-block bg-[#0A0A0A]/70 px-3 py-1 rounded-full border border-white/10`}>
                  {selectedPlate.title}
                </span>
              </div>

              {/* Close Button */}
              <button
                onClick={() => setSelectedPlate(null)}
                className="w-10 h-10 rounded-full bg-[#0A0A0A]/90 border border-[#333] text-white hover:text-[#C9A96E] hover:border-[#C9A96E] flex items-center justify-center transition-all duration-300 shadow-xl text-lg cursor-pointer"
                aria-label={ui.closeLightbox}
              >
                ✕
              </button>
            </div>

            {/* Previous Arrow */}
            <button
              onClick={handlePrevPlate}
              className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 sm:w-14 sm:h-14 rounded-full bg-[#0A0A0A]/80 backdrop-blur-md border border-[#C9A96E]/60 text-[#E5C583] hover:text-[#0A0A0A] hover:bg-[#C9A96E] hover:border-[#C9A96E] flex items-center justify-center transition-all duration-300 shadow-2xl text-2xl font-bold cursor-pointer hover:scale-110"
              aria-label={ui.prevArtwork}
            >
              ‹
            </button>

            {/* Next Arrow */}
            <button
              onClick={handleNextPlate}
              className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 sm:w-14 sm:h-14 rounded-full bg-[#0A0A0A]/80 backdrop-blur-md border border-[#C9A96E]/60 text-[#E5C583] hover:text-[#0A0A0A] hover:bg-[#C9A96E] hover:border-[#C9A96E] flex items-center justify-center transition-all duration-300 shadow-2xl text-2xl font-bold cursor-pointer hover:scale-110"
              aria-label={ui.nextArtwork}
            >
              ›
            </button>

            {/* Bottom Info Bar */}
            <div className={`${fonts.mono} absolute bottom-4 inset-x-4 z-30 flex items-center justify-between pointer-events-none text-[13px] sm:text-[14px] font-normal text-[#999]`}>
              <span className="bg-[#0A0A0A]/80 px-3 py-1 rounded-full border border-white/10 pointer-events-auto">
                {portraitArchives.lightboxNavigateHint}
              </span>
              <span className="bg-[#0A0A0A]/80 px-3 py-1 rounded-full border border-white/10 pointer-events-auto">
                {portraitArchives.lightboxCloseHint}
              </span>
            </div>
          </div>
        </div>
      )}


    </div>
  );
}
