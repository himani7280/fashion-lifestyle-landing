

import Image from "next/image";
import Link from "next/link";
import { blogHero, blogPageData, blogPosts, fonts, sectionPath } from "@/data/fashionData";
import ScrollReveal from "@/components/ScrollReveal";

export default function BlogContent() {
  const posts = blogPosts;

  return (
    <div className={`${fonts.body} bg-[#0A0A0A] text-[#F5F0E8] font-normal overflow-x-hidden`}>

      {/* Section Heading */}
      <section className="w-full py-6 sm:py-8 md:py-10 px-3 sm:px-5 md:px-7 bg-[#0A0A0A]">
        <h1 className={`${fonts.heading} text-center text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight`}>
              {blogHero.titleStart}
              {blogHero.titleHighlight && (
                <>
                  {" "}
                  <em className="font-normal italic bg-gradient-to-r from-[#C9A96E] via-[#DFC18A] to-[#E5C583] bg-clip-text text-transparent">
                    {blogHero.titleHighlight}
                  </em>
                </>
              )}
            </h1>
      </section>

      {/* Editorial Timeline */}
      <section className="pt-0 w-full overflow-hidden pb-8 sm:pb-10 md:pb-12 lg:pb-14 px-2 sm:px-3 md:px-5 border-b border-[#1A1A1A] bg-[#0A0A0A] relative">
        <div className="w-full relative">

          {/* Center Axis Line */}
          <div className="hidden md:block absolute top-8 bottom-8 left-1/2 -translate-x-1/2 w-[1px] bg-gradient-to-b from-[#C9A96E]/10 via-[#C9A96E]/40 to-[#C9A96E]/10 z-0 pointer-events-none" />

          <div className="space-y-12 sm:space-y-16 md:space-y-20 relative z-10">
            {posts.map((post, idx) => {
              const isEven = idx % 2 === 0;

              const imageCard = (
                <Link
                  href={sectionPath("blog")}
                  className="group block relative aspect-[16/11] sm:aspect-[16/10] md:aspect-auto md:h-full flex-1 min-h-[200px] sm:min-h-[260px] md:min-h-0 w-full rounded-3xl overflow-hidden bg-[#141414] border border-[#262626] hover:border-[#C9A96E] transition-all duration-700 shadow-2xl hover:shadow-[0_20px_50px_rgba(201,169,110,0.25)] cursor-pointer"
                >
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-[50%_15%] filter brightness-[0.94] contrast-[1.03] group-hover:scale-106 group-hover:brightness-105 transition-all duration-700 ease-out"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/85 via-transparent to-transparent pointer-events-none" />

                  {/* Post Date Badge */}
                  <div className="absolute bottom-4 left-4 z-10 flex items-center">
                    <span className={`${fonts.mono} bg-[#0A0A0A]/90 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/10 text-[14px] font-normal text-[#C4BCB3] whitespace-nowrap`}>
                      {post.date}
                    </span>
                  </div>
                </Link>
              );

              const contentCard = (
                <div className="flex flex-col justify-between h-full space-y-4">
                  {/* Category & Date */}
                  <div className="flex items-center flex-wrap gap-2.5 sm:gap-3">
                    <span className={`${fonts.mono} text-[14px] uppercase tracking-[0.14em] text-[#C9A96E] font-bold bg-[#141414] px-3.5 py-1 rounded-full border border-[#C9A96E]/30 whitespace-nowrap inline-block`}>
                      {post.category}
                    </span>
                    <span className={`${fonts.mono} text-[14px] font-normal text-[#A69C8E] whitespace-nowrap`}>
                      {post.date}
                    </span>
                  </div>

                  <Link href={sectionPath("blog")} className="group block">
                    <h2 className={`${fonts.heading} text-3xl sm:text-4xl md:text-5xl font-bold text-white group-hover:text-[#E5C583] transition-colors leading-tight`}>
                      {post.title}
                    </h2>
                  </Link>

                  <p className="text-[15px] sm:text-base italic text-[#D8CCA8] font-light leading-relaxed border-l-2 border-[#C9A96E] pl-3.5">
                    &ldquo;{post.excerpt}&rdquo;
                  </p>

                  {/* Action Button & Author */}
                  <div className="pt-2 flex flex-wrap items-center gap-3.5 sm:gap-4">
                    <Link
                      href={sectionPath("contact")}
                      className="inline-flex items-center justify-center gap-2 bg-gradient-to-r from-[#C9A96E] via-[#DFC18A] to-[#E5C583] hover:from-[#DFC18A] hover:to-[#E5C583] text-[#0A0A0A] font-semibold text-[14px] uppercase tracking-[0.1em] px-5 sm:px-6 py-2.5 sm:py-3 rounded-full transition-all duration-300 shadow-[0_4px_20px_rgba(201,169,110,0.3)] hover:shadow-[0_6px_30px_rgba(201,169,110,0.5)] hover:scale-[1.03] active:scale-[0.98] cursor-pointer whitespace-nowrap max-w-full"
                    >
                      <span>{blogPageData.readMoreText}</span>
                      <span>→</span>
                    </Link>

                    <div className={`${fonts.mono} flex items-center gap-2 text-[14px] font-normal text-[#888] whitespace-nowrap`}>
                      <span>{blogPageData.byPrefix} {post.author}</span>
                    </div>
                  </div>
                </div>
              );

              return (
                <div
                  key={post.id}
                  className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12 lg:gap-16 items-stretch relative"
                >
                  {/* Timeline Node */}
                  <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 z-20 w-3.5 h-3.5 rounded-full bg-[#E5C583] border-2 border-[#0A0A0A] shadow-[0_0_15px_rgba(201,169,110,0.8)]" />

                  {/* Alternating Columns */}
                  {isEven ? (
                    <>
                      <ScrollReveal variant="fade-left" className="order-1 md:order-1 flex flex-col">{imageCard}</ScrollReveal>
                      <ScrollReveal variant="fade-right" delay={120} className="order-2 md:order-2 flex flex-col">{contentCard}</ScrollReveal>
                    </>
                  ) : (
                    <>
                      <ScrollReveal variant="fade-left" delay={120} className="order-2 md:order-1 flex flex-col">{contentCard}</ScrollReveal>
                      <ScrollReveal variant="fade-right" className="order-1 md:order-2 flex flex-col">{imageCard}</ScrollReveal>
                    </>
                  )}
                </div>
              );
            })}
          </div>

        </div>
      </section>


    </div>
  );
}
