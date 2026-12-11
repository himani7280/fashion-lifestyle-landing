"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { portfolioHero, portfolioPageData, portfolioItems, PortfolioItem, fonts, getObjectPosClass, getColorBgClass, ui } from "@/data/fashionData";
import ScrollReveal from "@/components/ScrollReveal";

export default function PortfolioContent() {
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);
  const portfolio = portfolioItems;
  const [mobileIdx, setMobileIdx] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const swiped = useRef(false);

  const goMobile = (dir: number) => {
    setMobileIdx((i) => (i + dir + portfolio.length) % portfolio.length);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    swiped.current = false;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) > 40) {
      swiped.current = true;
      goMobile(dx < 0 ? 1 : -1);
    }
  };

  const currentIndex = selectedItem
    ? portfolio.findIndex((p) => p.id === selectedItem.id)
    : -1;

  const handlePrev = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (currentIndex > -1) {
      const prevIdx = (currentIndex - 1 + portfolio.length) % portfolio.length;
      setSelectedItem(portfolio[prevIdx]);
    }
  };

  const handleNext = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    if (currentIndex > -1) {
      const nextIdx = (currentIndex + 1) % portfolio.length;
      setSelectedItem(portfolio[nextIdx]);
    }
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedItem(null);
      } else if (e.key === "ArrowLeft") {
        if (currentIndex > -1) {
          const prevIdx = (currentIndex - 1 + portfolio.length) % portfolio.length;
          setSelectedItem(portfolio[prevIdx]);
        }
      } else if (e.key === "ArrowRight") {
        if (currentIndex > -1) {
          const nextIdx = (currentIndex + 1) % portfolio.length;
          setSelectedItem(portfolio[nextIdx]);
        }
      }
    };
    if (selectedItem) {
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [selectedItem, currentIndex, portfolio]);

  const getCardLayout = (index: number) => {
    const pattern12 = [
      { colSpan: "md:col-span-2", height: "h-[180px] min-[420px]:h-[220px] sm:h-[260px] md:h-[240px] lg:h-[300px] xl:h-[360px]" },
      { colSpan: "md:col-span-1", height: "h-[180px] min-[420px]:h-[220px] sm:h-[260px] md:h-[240px] lg:h-[300px] xl:h-[360px]" },
      { colSpan: "md:col-span-1", height: "h-[180px] min-[420px]:h-[220px] sm:h-[260px] md:h-[240px] lg:h-[300px] xl:h-[360px]" },
      { colSpan: "md:col-span-2", height: "h-[180px] min-[420px]:h-[220px] sm:h-[260px] md:h-[240px] lg:h-[300px] xl:h-[360px]" },
      { colSpan: "md:col-span-1", height: "h-[180px] min-[420px]:h-[220px] sm:h-[260px] md:h-[240px] lg:h-[300px] xl:h-[360px]" },
      { colSpan: "md:col-span-1", height: "h-[180px] min-[420px]:h-[220px] sm:h-[260px] md:h-[240px] lg:h-[300px] xl:h-[360px]" },
      { colSpan: "md:col-span-1", height: "h-[180px] min-[420px]:h-[220px] sm:h-[260px] md:h-[240px] lg:h-[300px] xl:h-[360px]" },
      { colSpan: "md:col-span-2", height: "h-[180px] min-[420px]:h-[220px] sm:h-[260px] md:h-[240px] lg:h-[300px] xl:h-[360px]" },
      { colSpan: "md:col-span-1", height: "h-[180px] min-[420px]:h-[220px] sm:h-[260px] md:h-[240px] lg:h-[300px] xl:h-[360px]" },
      { colSpan: "md:col-span-1", height: "h-[180px] min-[420px]:h-[220px] sm:h-[260px] md:h-[240px] lg:h-[300px] xl:h-[360px]" },
      { colSpan: "md:col-span-1", height: "h-[180px] min-[420px]:h-[220px] sm:h-[260px] md:h-[240px] lg:h-[300px] xl:h-[360px]" },
      { colSpan: "md:col-span-1", height: "h-[180px] min-[420px]:h-[220px] sm:h-[260px] md:h-[240px] lg:h-[300px] xl:h-[360px]" },
    ];
    return pattern12[index % 12];
  };

  return (
    <div className={`${fonts.body} bg-[#0A0A0A] text-[#F5F0E8] font-normal overflow-x-hidden`}>
      
      {/* Section Heading */}
      <section className="w-full py-6 sm:py-8 md:py-10 px-3 sm:px-5 md:px-7 bg-[#0A0A0A]">
        <h1 className={`${fonts.heading} text-center text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight`}>
              {portfolioHero.titleStart}
              {portfolioHero.titleHighlight && (
                <>
                  {" "}
                  <em className="font-normal italic bg-gradient-to-r from-[#C9A96E] via-[#DFC18A] to-[#E5C583] bg-clip-text text-transparent">
                    {portfolioHero.titleHighlight}
                  </em>
                </>
              )}
            </h1>
      </section>

      {/* Bento Gallery Grid */}
      <div className="w-full pt-0 pb-8 sm:pb-10 md:pb-12 px-2 sm:px-3 md:px-5">
        

        {/* Mobile: one image at a time */}
        <div className="md:hidden">
          <div
            className="relative w-full aspect-[4/5] max-h-[65svh] rounded-2xl overflow-hidden bg-[#121212] border border-[#C9A96E]/30 shadow-xl"
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <Image
              key={portfolio[mobileIdx].id}
              src={portfolio[mobileIdx].image}
              alt={portfolio[mobileIdx].title}
              fill
              sizes="100vw"
              quality={90}
              onClick={() => { if (!swiped.current) setSelectedItem(portfolio[mobileIdx]); }}
              style={{ objectPosition: portfolio[mobileIdx].objectPosition }}
              className="object-cover cursor-pointer"
            />
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/80 to-transparent pointer-events-none" />
            <h3 className={`${fonts.heading} absolute bottom-4 inset-x-4 text-center text-lg font-bold text-white drop-shadow-md pointer-events-none`}>
              {portfolio[mobileIdx].title}
            </h3>
          </div>

          <div className="mt-4 flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => goMobile(-1)}
              aria-label={ui.prevArtwork}
              className="w-11 h-11 rounded-full bg-[#0A0A0A] border border-[#C9A96E]/60 text-[#E5C583] flex items-center justify-center text-2xl active:scale-95 transition-transform cursor-pointer"
            >
              ‹
            </button>
            <span className={`${fonts.mono} text-[12px] tracking-wider text-[#E5C583]`}>
              {mobileIdx + 1} / {portfolio.length}
            </span>
            <button
              type="button"
              onClick={() => goMobile(1)}
              aria-label={ui.nextArtwork}
              className="w-11 h-11 rounded-full bg-[#0A0A0A] border border-[#C9A96E]/60 text-[#E5C583] flex items-center justify-center text-2xl active:scale-95 transition-transform cursor-pointer"
            >
              ›
            </button>
          </div>
        </div>

        <div className="hidden md:grid md:grid-cols-3 gap-3.5 sm:gap-4">
          {portfolio.map((item, idx) => {
            const layout = getCardLayout(idx);
              return (
                <ScrollReveal
                  key={item.id}
                  variant="zoom-in"
                  delay={(idx % 3) * 100}
                  className={`${layout.colSpan} ${layout.height}`}
                >
                  <article
                    onClick={() => setSelectedItem(item)}
                    className="w-full h-full group relative cursor-pointer rounded-2xl overflow-hidden bg-[#121212] border border-[#1E1E1E] hover:border-[#C9A96E] transition-all duration-500 shadow-xl hover:shadow-[0_12px_40px_rgba(0,0,0,0.85)] flex flex-col"
                  >
                    <div className="relative w-full h-full overflow-hidden bg-[#161616]">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        sizes={layout.colSpan.includes("col-span-2") ? "(max-width: 768px) 100vw, 66vw" : "(max-width: 768px) 100vw, 33vw"}
                        style={{ objectPosition: item.objectPosition }}
                        className={`object-cover ${getObjectPosClass(item.objectPosition)} filter brightness-[0.92] contrast-[1.03] group-hover:brightness-105 group-hover:scale-106 transition-all duration-700 ease-out`}
                      />
                      
                      {/* Hover vignette */}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/40 to-transparent opacity-0 group-hover:opacity-90 transition-opacity duration-300 pointer-events-none" />

                      {/* Expand indicator */}
                      <div className="absolute top-3.5 right-3.5 z-10 w-7 h-7 rounded-full bg-[#0A0A0A]/80 border border-[#333] text-[#C9A96E] flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition-opacity">
                        ↗
                      </div>

                      {/* Hover title */}
                      <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6 text-center z-10 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-1 group-hover:translate-y-0">
                        <h3 className={`${fonts.heading} text-base sm:text-lg md:text-xl font-bold text-white group-hover:text-[#E5C583] transition-colors leading-snug drop-shadow-md`}>
                          {item.title}
                        </h3>
                      </div>

                    </div>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>

      </div>

      {/* Lightbox Modal */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-2xl flex items-center justify-center p-3 sm:p-6 lg:p-8 animate-fade-in select-none"
          onClick={() => setSelectedItem(null)}
        >
          {/* Main Photo Container */}
          <div
            className="relative max-w-5xl w-full h-[82svh] sm:h-[88svh] rounded-3xl overflow-hidden border border-[#C9A96E]/40 bg-[#0E0E0E] shadow-[0_25px_70px_rgba(0,0,0,0.98)] flex items-center justify-center group"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Active Image */}
            <div className="relative w-full h-full">
              <Image
                src={selectedItem.image}
                alt={selectedItem.title}
                fill
                priority
                sizes="(max-width: 1280px) 100vw, 1200px"
                style={{ objectPosition: selectedItem.objectPosition }}
                className={`object-cover ${getObjectPosClass(selectedItem.objectPosition)}`}
              />
            </div>

            {/* Gradient Vignette */}
            <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/80 via-black/40 to-transparent pointer-events-none" />
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/80 via-black/40 to-transparent pointer-events-none" />

            {/* Top Bar */}
            <div className="absolute top-4 left-4 right-4 z-30 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className={`${fonts.mono} bg-[#0A0A0A]/90 backdrop-blur-md px-3.5 py-1 rounded-full border border-[#C9A96E]/50 text-[10px] font-normal uppercase tracking-widest text-[#E5C583]`}>
                  {currentIndex + 1} / {portfolio.length}
                </span>
                <span className={`${fonts.mono} text-xs font-normal text-white/90 hidden sm:inline-block bg-[#0A0A0A]/70 px-3 py-1 rounded-full border border-white/10`}>
                  {selectedItem.title}
                </span>
              </div>

              {/* Close Button */}
              <button
                onClick={() => setSelectedItem(null)}
                className="w-10 h-10 rounded-full bg-[#0A0A0A]/90 border border-[#333] text-white hover:text-[#C9A96E] hover:border-[#C9A96E] flex items-center justify-center transition-all duration-300 shadow-xl text-lg cursor-pointer"
                aria-label={ui.closeLightbox}
              >
                ✕
              </button>
            </div>

            {/* Previous Arrow */}
            <button
              onClick={handlePrev}
              className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 sm:w-14 sm:h-14 rounded-full bg-[#0A0A0A]/80 backdrop-blur-md border border-[#C9A96E]/60 text-[#E5C583] hover:text-[#0A0A0A] hover:bg-[#C9A96E] hover:border-[#C9A96E] flex items-center justify-center transition-all duration-300 shadow-2xl text-2xl font-bold cursor-pointer hover:scale-110"
              aria-label={ui.prevArtwork}
            >
              ‹
            </button>

            {/* Next Arrow */}
            <button
              onClick={handleNext}
              className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 sm:w-14 sm:h-14 rounded-full bg-[#0A0A0A]/80 backdrop-blur-md border border-[#C9A96E]/60 text-[#E5C583] hover:text-[#0A0A0A] hover:bg-[#C9A96E] hover:border-[#C9A96E] flex items-center justify-center transition-all duration-300 shadow-2xl text-2xl font-bold cursor-pointer hover:scale-110"
              aria-label={ui.nextArtwork}
            >
              ›
            </button>

            {/* Bottom Info Bar */}
            <div className={`${fonts.mono} absolute bottom-4 inset-x-4 z-30 flex items-center justify-between pointer-events-none text-[10px] font-normal text-[#888]`}>
              <span className="bg-[#0A0A0A]/80 px-3 py-1 rounded-full border border-white/10 pointer-events-auto">
                {portfolioPageData.lightboxNavigateHint}
              </span>
              {selectedItem.variants && selectedItem.variants.length > 0 && (
                <div className="hidden sm:flex items-center gap-2 bg-[#0A0A0A]/90 backdrop-blur-md px-3.5 py-1 rounded-full border border-[#C9A96E]/40 pointer-events-auto">
                  <span className="text-[#C9A96E]">{portfolioPageData.lightboxPaletteLabel}</span>
                  <div className="flex items-center gap-1.5">
                    {selectedItem.variants.map((v, i) => (
                      <span
                        key={i}
                        title={v.name}
                        className={`w-3 h-3 rounded-full border border-white/30 ${getColorBgClass(v.color)}`}
                      />
                    ))}
                  </div>
                </div>
              )}
              <span className="bg-[#0A0A0A]/80 px-3 py-1 rounded-full border border-white/10 pointer-events-auto">
                {portfolioPageData.lightboxCloseHint}
              </span>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

