import type { ReactNode } from "react";
import PersonalHero from "@/components/PersonalHero";
import AboutContent from "@/components/AboutContent";
import PortfolioContent from "@/components/PortfolioContent";
import ServicesContent from "@/components/ServicesContent";
import TestimonialsSection from "@/components/TestimonialsSection";
import ContactContent from "@/components/ContactContent";
import { landingSections, site } from "@/data/fashionData";

export const metadata = {
  title: site.pageTitle,
  description: site.pageDescription,
};

const COMPONENTS: Record<string, ReactNode> = {
  hero: <PersonalHero />,
  about: <AboutContent />,
  portfolio: <PortfolioContent />,
  services: <ServicesContent />,
  testimonials: <TestimonialsSection />,
  contact: <ContactContent />,
};

export default function HomePage() {
  return (
    <div className="bg-[#0A0A0A] text-[#F5F0E8] overflow-x-hidden">
      {landingSections.map((section) => (
        <section
          key={section.id}
          id={section.id}
          className={`scroll-mt-16 w-full ${
            section.component === "hero"
              ? ""
              : section.component === "testimonials"
                ? "border-b border-[#1C1C1C] bg-[#070707]"
                : "border-b border-[#1C1C1C]"
          }`}
        >
          {["hero", "testimonials"].includes(section.component) ? (
            COMPONENTS[section.component]
          ) : (
            <div className="mx-auto w-full max-w-[1400px]">{COMPONENTS[section.component]}</div>
          )}
        </section>
      ))}
    </div>
  );
}
