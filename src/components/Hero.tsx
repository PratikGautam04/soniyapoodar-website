
"use client";

import React, { useEffect, useState } from "react";
import {
  ArrowRight,
  Play,
  ChevronUp,
  ChevronDown,
  ArrowUpRight,
} from "lucide-react";

import type { MetadataValues } from "@/types/metadata";
import {
  getCardJsonData,
  getField,
  getFieldValue,
  getSection,
} from "@/utils/metadata";

import { ScrollReveal } from "./ScrollReveal";

interface HeroProps {
  metadata?: MetadataValues | null;
}

const DEFAULT_HERO_SLIDES = [
  {
    image: "/portfolio/p005-0.webp",
    title: "Grand Living Hall & Double-Height Atrium",
    category: "Luxury Living",
    image_alt: "Grand Living Hall & Double-Height Atrium",
  },
  {
    image: "/portfolio/p047-0.webp",
    title: "BS Jirge 40,000 sq.ft. Auditorium",
    category: "Institutional Convention",
    image_alt: "BS Jirge Auditorium",
  },
  {
    image: "/portfolio/p005-0.webp",
    title: "Hotel Celestial Manor Palatial Grandeur",
    category: "Hospitality & Banquet",
    image_alt: "Hotel Celestial Manor",
  },
  {
    image: "/portfolio/p039-0.webp",
    title: "Wellness Resort Organic Curves",
    category: "Hospitality",
    image_alt: "Wellness Resort",
  },
];

const DEFAULT_HERO_STATS = [
  {
    value: "20+",
    label_top: "Years",
    label_bottom: "Legacy",
  },
  {
    value: "40k",
    label_top: "sq.ft.",
    label_bottom: "Flagship",
  },
  {
    value: "IIID",
    label_top: "Committee",
    label_bottom: "Member",
  },
];

export const Hero: React.FC<HeroProps> = ({ metadata }) => {
  const [activeSlide, setActiveSlide] = useState(0);

  const heroSection = getSection(metadata, "hero");

  // Hero content
  const eyebrow =
    getFieldValue(heroSection, "eyebrow") || "Architecture & Interior";

  const heading =
    getFieldValue(heroSection, "heading") || "Modern Architecture Design";

  const description =
    getFieldValue(heroSection, "description") ||
    "We don't just build structures; we curate atmospheres. Organic forms meeting brutalist precision and contemporary Indian luxury.";

  // Button labels and video URL
  const primaryButtonLabel =
    getFieldValue(heroSection, "primary_button") || "View Projects";

  const secondaryButtonLabel =
    getFieldValue(heroSection, "secondary_button") || "Watch Reel";

  const watchReelUrl = getFieldValue(heroSection, "watch_reel_url");

  // Circular stamp text
  const stampText =
    getFieldValue(heroSection, "stamp_text") ||
    "• EXPLORE • ARCHI • PORTFOLIO • STUDIO";

  // Hero statistics
  const metadataStats = getCardJsonData(getField(heroSection, "hero_stats"));

  const heroStats =
    metadataStats.length > 0 ? metadataStats : DEFAULT_HERO_STATS;

  // Hero project carousel
  const metadataProjects = getCardJsonData(
    getField(heroSection, "hero_projects"),
  );

  const heroProjects =
    metadataProjects.length > 0
      ? metadataProjects.map((project) => ({
          image: project.image || "/portfolio/p005-0.webp",
          image_alt:
            project.image_alt || project.title || project.project_name || "",
          title: project.title || project.project_name || "",
          category: project.category || "",
        }))
      : DEFAULT_HERO_SLIDES;

  const safeActiveSlide =
    heroProjects.length > 0 ? activeSlide % heroProjects.length : 0;

  // Automatically change slides every 3 seconds
  useEffect(() => {
    if (heroProjects.length <= 1) return;

    const timer = window.setTimeout(() => {
      setActiveSlide((prev) => (prev + 1) % heroProjects.length);
    }, 3000);

    return () => window.clearTimeout(timer);
  }, [activeSlide, heroProjects.length]);

  const handleNext = () => {
    if (!heroProjects.length) return;

    setActiveSlide((prev) => (prev + 1) % heroProjects.length);
  };

  const handlePrev = () => {
    if (!heroProjects.length) return;

    setActiveSlide(
      (prev) => (prev - 1 + heroProjects.length) % heroProjects.length,
    );
  };

  // Scroll to portfolio
  const scrollToPortfolio = () => {
    document.getElementById("portfolio")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  const currentSlide = heroProjects[safeActiveSlide];

  return (
    <section
      id="home"
      className="
        relative
        min-h-0 lg:min-h-screen
        bg-[#FAF8F5]
        pt-24 sm:pt-32
        pb-12 lg:pb-20
        overflow-hidden
        flex items-center
        bg-topo-contour
      "
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 w-full relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">

          {/* Hero Content */}
          <div className="lg:col-span-6 flex flex-col items-start">
            <ScrollReveal direction="up" distance={30} duration={800}>
              <div className="flex items-center gap-2 text-xs font-semibold tracking-widest text-[#C26647] uppercase mb-6">
                <span className="w-2 h-2 rounded-full bg-[#C26647]" />
                <span>{eyebrow}</span>
              </div>

              <h1 className="font-display text-5xl sm:text-7xl lg:text-[5.4rem] font-bold tracking-tight leading-[1.05] mb-8 text-[#1A1816]">
                {heading}
              </h1>

              <div className="border-l-2 border-[#C26647] pl-4 mb-10 max-w-lg">
                <p className="text-sm sm:text-base text-[#5C564B] leading-relaxed">
                  {description}
                </p>
              </div>

              {/* Hero Buttons */}
              <div className="flex flex-wrap items-center gap-4 sm:gap-6 mb-12">
                {primaryButtonLabel && (
                  <button
                    type="button"
                    onClick={scrollToPortfolio}
                    className="group px-7 py-3.5 bg-[#1C1A17] hover:bg-[#C26647] text-white text-xs font-semibold tracking-wider uppercase rounded-full flex items-center gap-3 transition-all duration-300 shadow-md cursor-pointer"
                  >
                    <span>{primaryButtonLabel}</span>

                    <div className="w-6 h-6 rounded-full bg-white/15 flex items-center justify-center group-hover:translate-x-1 transition-transform">
                      <ArrowRight className="w-3.5 h-3.5 text-white" />
                    </div>
                  </button>
                )}

                {secondaryButtonLabel && (
                  <a
                    href={watchReelUrl || undefined}
                    target={watchReelUrl ? "_blank" : undefined}
                    rel={watchReelUrl ? "noopener noreferrer" : undefined}
                    onClick={(event) => {
                      if (!watchReelUrl) {
                        event.preventDefault();
                      }
                    }}
                    className="group px-5 py-3.5 bg-white border border-[#E2DDD3] hover:border-[#C26647] text-[#1C1A17] hover:text-[#C26647] text-xs font-semibold tracking-wider uppercase rounded-full flex items-center gap-3 transition-all shadow-xs"
                  >
                    <div className="w-7 h-7 rounded-full bg-[#F5F2EB] group-hover:bg-[#C26647] flex items-center justify-center transition-colors">
                      <Play className="w-3 h-3 text-[#1C1A17] group-hover:text-white fill-current ml-0.5" />
                    </div>

                    <span>{secondaryButtonLabel}</span>
                  </a>
                )}
              </div>

              {/* Hero Statistics */}
              <div className="grid grid-cols-3 gap-2 sm:flex sm:items-center sm:gap-5 text-xs text-[#8C867A] pt-4 border-t border-[#EAE5DC] w-full max-w-md">
                {heroStats.map((stat, idx) => (
                  <div
                    key={(stat.value || "") + idx}
                    className={`min-w-0 flex flex-col min-[380px]:flex-row min-[380px]:items-center gap-1 min-[380px]:gap-2 ${
                      idx > 0 ? "border-l border-[#DDD8CF] pl-2 sm:pl-4" : ""
                    }`}
                  >
                    <span className="font-display text-base sm:text-lg font-bold text-[#1C1A17] tabular-nums whitespace-nowrap">
                      {stat.value}
                    </span>

                    <span className="text-[9px] sm:text-xs leading-tight break-words min-w-0">
                      {stat.label_top}
                      <br />
                      {stat.label_bottom}
                    </span>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>

          {/* Hero Project Carousel */}
          <div className="lg:col-span-6 relative w-full">
            <ScrollReveal
              direction="up"
              distance={35}
              duration={850}
              delay={150}
            >
              <div className="relative">

                {/* Project Image */}
                <div
                  className="
                    relative
                    w-full
                    rounded-[2rem] sm:rounded-[2.5rem]
                    overflow-hidden
                    shadow-2xl
                    bg-[#E8E2D8]
                    aspect-[5/4]
                    sm:aspect-[1.15/1]
                  "
                >
                  <div className="absolute inset-0 overflow-hidden">
                    {heroProjects.map((slide, index) => (
                      <img
                        key={index}
                        src={slide.image}
                        alt={slide.image_alt || slide.title}
                        aria-hidden={index !== safeActiveSlide}
                        className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 ease-in-out motion-reduce:transition-none"
                        style={{
                          transform: `translateY(${
                            (index - safeActiveSlide) * 100
                          }%)`,
                        }}
                        referrerPolicy="no-referrer"
                      />
                    ))}
                  </div>

                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10" />

                  {/* Current Slide Content */}
                  {currentSlide && (
                    <div className="absolute bottom-5 left-5 sm:bottom-6 sm:left-8 max-w-[72%] sm:max-w-[65%] text-white z-10 pointer-events-none">
                      {currentSlide.category && (
                        <span className="text-[10px] sm:text-[11px] font-semibold tracking-widest uppercase text-[#E8A58D] block mb-1">
                          {currentSlide.category}
                        </span>
                      )}

                      <h3 className="font-display text-lg sm:text-xl font-medium leading-snug drop-shadow-xs">
                        {currentSlide.title}
                      </h3>
                    </div>
                  )}

                  {/* Carousel Controls */}
                  {heroProjects.length > 1 && (
                    <div className="absolute top-3 right-3 sm:top-6 sm:right-6 z-20 flex flex-col items-center gap-1 sm:gap-3">

                      {/* Previous Button */}
                      <button
                        type="button"
                        onClick={handlePrev}
                        className="w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-white/90 hover:bg-white text-[#1C1A17] flex items-center justify-center backdrop-blur-md shadow-md cursor-pointer transition-transform hover:scale-105 shrink-0"
                        aria-label="Previous image"
                      >
                        <ChevronUp className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      </button>

                      {/* Project Thumbnails */}
                      <div className="flex flex-col gap-1 sm:gap-2">
                        {heroProjects.map((slide, index) => (
                          <button
                            key={index}
                            type="button"
                            onClick={() => setActiveSlide(index)}
                            aria-label={`Select slide ${index + 1}`}
                            aria-pressed={safeActiveSlide === index}
                            className={`w-9 h-9 sm:w-14 sm:h-14 rounded-lg sm:rounded-2xl overflow-hidden border-2 transition-all cursor-pointer shadow-md shrink-0 ${
                              safeActiveSlide === index
                                ? "border-[#C26647] scale-105"
                                : "border-white/60 opacity-70 hover:opacity-100"
                            }`}
                          >
                            <img
                              src={slide.image}
                              alt=""
                              className="w-full h-full object-cover"
                              referrerPolicy="no-referrer"
                            />
                          </button>
                        ))}
                      </div>

                      {/* Next Button */}
                      <button
                        type="button"
                        onClick={handleNext}
                        className="w-7 h-7 sm:w-9 sm:h-9 rounded-full bg-white/90 hover:bg-white text-[#1C1A17] flex items-center justify-center backdrop-blur-md shadow-md cursor-pointer transition-transform hover:scale-105 shrink-0"
                        aria-label="Next image"
                      >
                        <ChevronDown className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                      </button>
                    </div>
                  )}
                </div>

                {/* Circular Portfolio Stamp - Hidden on Mobile */}
                <button
                  type="button"
                  onClick={scrollToPortfolio}
                  title="Explore Portfolio"
                  aria-label="Explore Portfolio"
                  className="
                    hidden sm:flex
                    absolute
                    -bottom-8 right-10
                    lg:right-12
                    z-30
                    items-center justify-center
                    cursor-pointer
                    group
                    hover:scale-105
                    transition-transform duration-300
                  "
                >
                  <div className="relative w-32 h-32 rounded-full bg-[#C26647] text-white flex items-center justify-center shadow-2xl border-2 border-white/20">
                    <svg
                      className="w-full h-full p-2 animate-spin-slow"
                      viewBox="0 0 100 100"
                    >
                      <path
                        id="circlePath"
                        d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0"
                        fill="none"
                      />

                      <text className="text-[9.5px] uppercase font-bold tracking-[0.24em] fill-white">
                        <textPath href="#circlePath" startOffset="0%">
                          {stampText}
                        </textPath>
                      </text>
                    </svg>

                    <div className="absolute inset-0 flex items-center justify-center transition-transform duration-300 group-hover:scale-110">
                      <ArrowUpRight className="w-6 h-6 text-white" />
                    </div>
                  </div>
                </button>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
};
