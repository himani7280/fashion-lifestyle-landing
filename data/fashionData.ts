import fashionDataJson from "./data.json";

export interface HeroSlide {
  image: string;
  alt: string;
  line1: string;
  line2: string;
  objectPosition: string;
}

export interface PersonalBrand {
  name: string;
  heroImage: string;
  badge: string;
  spotlightTitleStart: string;
  spotlightTitleHighlight: string;
  spotlightQuote: string;
  spotlightParagraphs: string[];
  primaryButtonText: string;
  primaryButtonLink: string;
  secondaryButtonText: string;
  secondaryButtonLink: string;
  spotlightStats: { label: string; value: string }[];
  objectPosition?: string;
}

export interface VariantItem {
  name: string;
  color?: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  image: string;
  objectPosition?: string;
  variants?: VariantItem[];
}

export interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  desc: string;
  image: string;
}

export interface ServiceSection {
  heading: string;
  text: string;
  wideImage?: string;
  images?: string[];
}

export interface ServiceDetailItem {
  id: string;
  suiteNumber: string;
  title: string;
  subtitle: string;
  heroImage: string;
  leadDescription: string;
  taraQuote: string;
  sections: ServiceSection[];
}

export interface PortraitPlate {
  id: string;
  plateNumber: string;
  title: string;
  location: string;
  year: string;
  image: string;
}

export interface Pillar {
  id: string;
  number: string;
  roman: string;
  title: string;
  tagline: string;
  description: string;
  quote: string;
  image: string;
  objectPosition?: string;
}

export interface CuratedSphere {
  title: string;
  tagline: string;
  image: string;
  desc: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  avatar: string;
  city?: string;
}

export interface BlogSection {
  heading: string;
  text: string;
  images?: string[];
  wideImage?: string;
}

export interface BlogPostItem {
  id: string;
  title: string;
  category: string;
  date: string;
  excerpt: string;
  image: string;
  author: string;
  intro?: string;
  quote?: string;
  sections?: BlogSection[];
}

const sections = fashionDataJson.Fashion.sections;

// Layout-only values (not editable by the user), so they live in code, not in data.json.
const DEFAULT_OBJECT_POSITION = "50% 20%";

const HERO_SLIDE_POSITIONS = ["50% 20%", "50% 20%", "50% 20%"];
const ABOUT_HERO_POSITION = "50% 20%";
const PORTFOLIO_HERO_POSITION = "50% 32%";
const SERVICES_HERO_POSITION = "50% 8%";
const ABOUT_SPOTLIGHT_POSITION = "50% 28%";

const PILLAR_POSITIONS: Record<string, string> = {
  tailoring: "50% 8%",
  chromatics: "50% 10%",
};

const PORTFOLIO_POSITIONS: Record<string, string> = {
  "port-4": "50% 8%",
};

const heroVariants = sections.Hero.variants;
const aboutPage = sections.AboutPage.variants.FashionAboutPage1;
const galleryPage = sections.Gallery.variants.FashionGalleryPage1;

export const homeHero = {
  ...heroVariants.FashionHomeHero1,
  slides: heroVariants.FashionHomeHero1.slides.map((slide, index) => ({
    ...slide,
    objectPosition: HERO_SLIDE_POSITIONS[index] ?? DEFAULT_OBJECT_POSITION,
  })),
};
export const aboutHero = { ...heroVariants.FashionAboutHero1, objectPosition: ABOUT_HERO_POSITION };
export const portfolioHero = { ...heroVariants.FashionPortfolioHero1, objectPosition: PORTFOLIO_HERO_POSITION };
export const servicesHero = { ...heroVariants.FashionServicesHero1, objectPosition: SERVICES_HERO_POSITION };
export const blogHero = heroVariants.FashionBlogHero1;
export const contactHero = heroVariants.FashionContactHero1;

export const personalBrand: PersonalBrand = {
  ...sections.About.variants.FashionAbout1,
  objectPosition: ABOUT_SPOTLIGHT_POSITION,
};
export const aboutPageData = {
  ...aboutPage,
  pillarsSection: {
    ...aboutPage.pillarsSection,
    items: aboutPage.pillarsSection.items.map((item): Pillar => ({
      ...item,
      objectPosition: PILLAR_POSITIONS[item.id],
    })),
  },
};
export const homeGalleryData = sections.Gallery.variants.FashionGallery1;
export const portfolioItems: PortfolioItem[] = galleryPage.items.map((item) => ({
  ...item,
  objectPosition: PORTFOLIO_POSITIONS[item.id] ?? DEFAULT_OBJECT_POSITION,
}));
export const portfolioPageData = { ...galleryPage, items: portfolioItems };
export const servicesPageData = sections.Services.variants.FashionServicesPage1;
export const services: ServiceItem[] = sections.Services.variants.FashionServicesPage1.items;
export const serviceDetailsData = sections.Services.variants.FashionServiceDetail1;
export const serviceDetailsList: ServiceDetailItem[] = sections.Services.variants.FashionServiceDetail1.services;
export const testimonialsSectionData = sections.Testimonials.variants.FashionTestimonials1;
export const testimonials: TestimonialItem[] = sections.Testimonials.variants.FashionTestimonials1.items;
export const blogPageData = sections.Blog.variants.FashionBlogPage1;
export const blogPosts: BlogPostItem[] = sections.Blog.variants.FashionBlogPage1.items;
export const blogDetailData = sections.Blog.variants.FashionBlogDetail1;
export const navigation = sections.SiteChrome.variants.FashionHeader1;
export const footerData = sections.SiteChrome.variants.FashionFooter1;
export const contact = sections.Contact.variants.FashionContactForm1;
export const thankYouData = sections.ThankYou.variants.FashionThankYou1;

export const site = fashionDataJson.Fashion.site;
export const ui = fashionDataJson.Fashion.ui;
export const landingSections = fashionDataJson.Fashion.landingSections;
export const homePath = sections.SiteChrome.variants.FashionHeader1.navLinks[0].path;

export const sectionPath = (component: string): string => {
  const section = landingSections.find((item) => item.component === component);
  return section ? `#${section.id}` : homePath;
};

export const fonts = fashionDataJson.Fashion.fonts;
export const fashionTemplateData = fashionDataJson.Fashion;

const OBJECT_POS_CLASSES: Record<string, string> = {
  "50% 0%": "object-[50%_0%]",
  "50% 2%": "object-[50%_2%]",
  "50% 8%": "object-[50%_8%]",
  "50% 12%": "object-[50%_12%]",
  "50% 15%": "object-[50%_15%]",
  "50% 18%": "object-[50%_18%]",
  "50% 20%": "object-[50%_20%]",
  "50% 22%": "object-[50%_22%]",
  "50% 24%": "object-[50%_24%]",
  "50% 25%": "object-[50%_25%]",
  "50% 28%": "object-[50%_28%]",
  "50% 30%": "object-[50%_30%]",
  "50% 32%": "object-[50%_32%]",
  "50% 50%": "object-[50%_50%]",
  "64% 4%": "object-[64%_4%]",
  "64% 10%": "object-[64%_10%]",
  "64% 12%": "object-[64%_12%]",
  "64% 18%": "object-[64%_18%]",
  "64% 20%": "object-[64%_20%]",
  "65% 30%": "object-[65%_30%]",
};

export function getObjectPosClass(pos?: string): string {
  return (pos && OBJECT_POS_CLASSES[pos]) || "object-[50%_20%]";
}

const COLOR_BG_CLASSES: Record<string, string> = {
  "#0A0A0A": "bg-[#0A0A0A]",
  "#0D1B2A": "bg-[#0D1B2A]",
  "#0F0F0F": "bg-[#0F0F0F]",
  "#0F382A": "bg-[#0F382A]",
  "#111111": "bg-[#111111]",
  "#141414": "bg-[#141414]",
  "#162846": "bg-[#162846]",
  "#242526": "bg-[#242526]",
  "#7A1C24": "bg-[#7A1C24]",
  "#8B1E2E": "bg-[#8B1E2E]",
  "#9E6D38": "bg-[#9E6D38]",
  "#9E9E9E": "bg-[#9E9E9E]",
  "#B85D6C": "bg-[#B85D6C]",
  "#BF5700": "bg-[#BF5700]",
  "#C4A482": "bg-[#C4A482]",
  "#C9A96E": "bg-[#C9A96E]",
  "#D4AF37": "bg-[#D4AF37]",
  "#D9C9B4": "bg-[#D9C9B4]",
  "#DFC18A": "bg-[#DFC18A]",
  "#E0DED9": "bg-[#E0DED9]",
  "#E5C583": "bg-[#E5C583]",
  "#EDE6D6": "bg-[#EDE6D6]",
  "#F0EBE1": "bg-[#F0EBE1]",
  "#F7F5F0": "bg-[#F7F5F0]",
};

export function getColorBgClass(color?: string): string {
  return (color && COLOR_BG_CLASSES[color]) || "bg-[#C9A96E]";
}

export function getSectionVariant<T = Record<string, unknown>>(sectionKey: string, variantKey: string): T | undefined {
  const s = (fashionDataJson as unknown as { Fashion: { sections: Record<string, { variants: Record<string, T> }> } })?.Fashion?.sections;
  return s?.[sectionKey]?.variants?.[variantKey];
}

export default fashionDataJson;
