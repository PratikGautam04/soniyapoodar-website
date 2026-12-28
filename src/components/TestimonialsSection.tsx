"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";

import type { MetadataValues } from "@/types/metadata";
import {
  getCardJsonData,
  getField,
  getFieldValue,
  getSection,
} from "@/utils/metadata";

import { ScrollReveal } from "./ScrollReveal";

interface TestimonialsSectionProps {
  metadata?: MetadataValues | null;
}

interface Testimonial {
  rating?: string;
  quote?: string;
  customer_name?: string;
  designation?: string;
  organization?: string;
  customer_image?: string;
  image_alt?: string;
}

const DEFAULT_TESTIMONIALS: Testimonial[] = [
  {
    rating: "5.0",
    quote:
      "Soniya Potdarr Design Studio transformed our 40-year-old 40,000 sq.ft. auditorium into a national benchmark. The acoustic fluted ThermoAsh panels and water-ripple ceiling are praised by every visiting dignitary.",
    customer_name: "Dr. Prabhakar Kore",
    designation: "Chancellor & Chairman",
    organization:
      "KLE Academy of Higher Education & Research (BS Jirge Auditorium)",
    customer_image: "/portfolio/p047-0.webp",
    image_alt: "BS Jirge Auditorium",
  },
  {
    rating: "5.0",
    quote:
      "Professionalism meets pure palatial artistry. Soniya balanced classical European Corinthian grandeur with flawless contemporary hospitality flow. Hotel Celestial Manor has become Lucknow's premier banquet destination.",
    customer_name: "Vikramaditya Verma",
    designation: "Managing Director",
    organization: "Hotel Celestial Manor, Lucknow",
    customer_image: "/portfolio/p005-0.webp",
    image_alt: "Hotel Celestial Manor",
  },
  {
    rating: "5.0",
    quote:
      "The transition from 3D concept to physical handover in our Mumbai duplex was flawless. Every vein in the bookmatched Italian Statuario and every millimeter of brass inlay exceeded our expectations.",
    customer_name: "Rajesh & Sunita Singhal",
    designation: "Private Estate Owners",
    organization: "Super-Luxury Residence, Mumbai",
    customer_image: "/portfolio/p005-0.webp",
    image_alt: "Luxury residence in Mumbai",
  },
];

export const TestimonialsSection = ({ metadata }: TestimonialsSectionProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [itemsPerView, setItemsPerView] = useState(2);

  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  // Responsive carousel items.
  useEffect(() => {
    const updateItemsPerView = () => {
      if (window.innerWidth < 640) {
        setItemsPerView(1);
      } else {
        setItemsPerView(2);
      }
    };

    updateItemsPerView();

    window.addEventListener("resize", updateItemsPerView);

    return () => {
      window.removeEventListener("resize", updateItemsPerView);
    };
  }, []);

  // Read Testimonials metadata.
  const section = getSection(metadata, "testimonials");

  const eyebrow = getFieldValue(section, "eyebrow") || "Testimonials";

  const heading = getFieldValue(section, "heading") || "Voices From";

  const headingSub = getFieldValue(section, "heading_sub") || "Our Partners";

  const description =
    getFieldValue(section, "description") ||
    "Relationships are the foundation of our practice. We pride ourselves on the collaborative, uncompromising nature of our work.";

  // Read testimonial cards from metadata.
  const metadataItems = getCardJsonData(getField(section, "testimonial_cards"));

  // Use metadata testimonials when available.
  const testimonials: Testimonial[] = metadataItems.length
    ? metadataItems.map((item, index) => ({
        rating: item.rating || "5.0",
        quote: item.quote || DEFAULT_TESTIMONIALS[index]?.quote || "",
        customer_name:
          item.customer_name ||
          item.author ||
          DEFAULT_TESTIMONIALS[index]?.customer_name ||
          "",
        designation:
          item.designation ||
          item.title ||
          DEFAULT_TESTIMONIALS[index]?.designation ||
          "",
        organization:
          item.organization || DEFAULT_TESTIMONIALS[index]?.organization || "",
        customer_image:
          item.customer_image ||
          item.image ||
          DEFAULT_TESTIMONIALS[index]?.customer_image ||
          "",
        image_alt:
          item.image_alt || DEFAULT_TESTIMONIALS[index]?.image_alt || "",
      }))
    : DEFAULT_TESTIMONIALS;

  const totalItems = testimonials.length;

  const maxIndex = Math.max(0, totalItems - itemsPerView);

  // Keep the active slide valid when responsive layout changes.
  useEffect(() => {
    setCurrentIndex((previous) => Math.min(previous, maxIndex));
  }, [maxIndex]);

  // Automatically advance every 2 seconds.
  useEffect(() => {
    if (isHovered || maxIndex === 0) return;

    const interval = window.setInterval(() => {
      setCurrentIndex((previous) => (previous >= maxIndex ? 0 : previous + 1));
    }, 2000);

    return () => window.clearInterval(interval);
  }, [isHovered, maxIndex]);

  // Carousel navigation.
  const handlePrev = () => {
    setCurrentIndex((previous) => (previous <= 0 ? maxIndex : previous - 1));
  };

  const handleNext = () => {
    setCurrentIndex((previous) => (previous >= maxIndex ? 0 : previous + 1));
  };

  // Touch swipe navigation.
  const handleTouchStart = (event: React.TouchEvent) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
    touchEndX.current = null;
  };

  const handleTouchMove = (event: React.TouchEvent) => {
    touchEndX.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current === null || touchEndX.current === null) {
      return;
    }

    const distance = touchStartX.current - touchEndX.current;

    if (distance > 50) {
      handleNext();
    } else if (distance < -50) {
      handlePrev();
    }

    touchStartX.current = null;
    touchEndX.current = null;
  };

  const slideOffset = (currentIndex * 100) / itemsPerView;

  return (
    <section
      id="testimonials"
      className="py-16 sm:py-20 lg:py-24 bg-[#FAF8F5] text-[#1C1A17] border-t border-[#EAE5DC] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <ScrollReveal direction="up" distance={30} duration={750}>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12 sm:mb-16">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold tracking-widest text-[#C26647] uppercase mb-4">
                <span className="w-8 h-[2px] bg-[#C26647]" />
                <span>{eyebrow}</span>
              </div>

              <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#1C1A17] tracking-tight">
                {heading}
                <br />
                <span className="font-light text-[#575249]">{headingSub}</span>
              </h2>
            </div>

            <div className="flex flex-col md:items-end gap-4">
              <p className="text-sm text-[#5C564B] max-w-sm leading-relaxed">
                {description}
              </p>

              {/* Carousel Controls */}
              {maxIndex > 0 && (
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous testimonial"
                    className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-[#D5CFC4] hover:bg-[#1C1A17] hover:text-white text-[#1C1A17] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
                  </button>

                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next testimonial"
                    className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-[#D5CFC4] hover:bg-[#1C1A17] hover:text-white text-[#1C1A17] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </ScrollReveal>

        {/* Carousel Progress Indicator */}
        <div className="w-full h-1 bg-[#EAE5DC] rounded-full overflow-hidden mb-8">
          <div
            key={currentIndex}
            className={`h-full bg-[#C26647] rounded-full ${
              !isHovered && maxIndex > 0 ? "animate-pulse" : "opacity-40"
            }`}
            style={{
              width: "100%",
              animation:
                !isHovered && maxIndex > 0
                  ? "ticker 2000ms linear infinite"
                  : "none",
              transformOrigin: "left",
            }}
          />
        </div>

        {/* Testimonials Carousel */}
        <div
          className="relative"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]"
              style={{
                transform: `translateX(-${slideOffset}%)`,
              }}
            >
              {testimonials.map((item, index) => {
                const ratingValue = Math.min(
                  5,
                  Math.max(0, Number.parseFloat(String(item.rating)) || 0),
                );

                return (
                  <div
                    key={`${item.customer_name || "testimonial"}-${index}`}
                    className="shrink-0 px-2 sm:px-3"
                    style={{
                      width: `${100 / itemsPerView}%`,
                    }}
                  >
                    <div className="bg-white rounded-3xl border border-[#EAE5DC] p-5 sm:p-7 lg:p-8 flex flex-col md:flex-row items-center gap-5 sm:gap-6 shadow-sm hover:shadow-md transition-shadow h-full min-h-[320px]">
                      {/* Review Content */}
                      <div className="flex-1 flex flex-col justify-between w-full min-w-0 relative">
                        <div>
                          {/* Dynamic Rating */}
                          <div className="flex items-center gap-1 mb-5">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <Star
                                key={star}
                                className={`w-4 h-4 ${
                                  star <= ratingValue
                                    ? "fill-[#C26647] text-[#C26647]"
                                    : "fill-none text-[#C26647]"
                                }`}
                              />
                            ))}

                            {item.rating && (
                              <span className="text-xs font-bold text-[#1C1A17] ml-2 tabular-nums">
                                {item.rating}
                              </span>
                            )}
                          </div>

                          {/* Quote */}
                          <p className="text-sm text-[#4A453C] leading-relaxed mb-6 italic">
                            &ldquo;{item.quote}&rdquo;
                          </p>
                        </div>

                        {/* Customer Details */}
                        <div className="pt-4 border-t border-[#F2EEE6] flex items-center justify-between gap-3">
                          <div className="min-w-0">
                            <h4 className="font-display text-base font-bold text-[#1C1A17] break-words">
                              {item.customer_name}
                            </h4>

                            {(item.designation || item.organization) && (
                              <span className="text-xs text-[#8C867A] block leading-relaxed">
                                {[item.designation, item.organization]
                                  .filter(Boolean)
                                  .join(" · ")}
                              </span>
                            )}
                          </div>

                          <Quote className="w-8 h-8 text-[#E8E2D8] rotate-180 shrink-0" />
                        </div>
                      </div>

                      {/* Customer Image */}
                      {item.customer_image && (
                        <div className="w-full md:w-36 lg:w-40 h-44 sm:h-48 md:h-52 rounded-2xl overflow-hidden shrink-0 bg-[#E8E2D8] shadow-inner">
                          <img
                            src={item.customer_image}
                            alt={
                              item.image_alt ||
                              item.organization ||
                              item.customer_name ||
                              "Customer"
                            }
                            className="w-full h-full object-cover object-center"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Carousel Dots */}
        {maxIndex > 0 && (
          <div className="flex items-center justify-center gap-2 mt-8 sm:mt-10">
            {Array.from({ length: maxIndex + 1 }).map((_, dotIndex) => (
              <button
                key={dotIndex}
                type="button"
                onClick={() => setCurrentIndex(dotIndex)}
                aria-label={`Go to testimonial slide ${dotIndex + 1}`}
                aria-current={currentIndex === dotIndex ? "true" : undefined}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  currentIndex === dotIndex
                    ? "w-8 bg-[#C26647]"
                    : "w-2 bg-[#D9D3C7] hover:bg-[#A8A296]"
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
