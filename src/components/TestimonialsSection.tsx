
"use client";

import { useState } from "react";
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

const DEFAULT_TESTIMONIALS = [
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
      "Professionalism meets pure palatial artistry. Soniya balanced classical European Corinthian grandeur with flawless contemporary hospitality flow. Hotel Celestial Manor has become Lucknow’s premier banquet destination.",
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

export const TestimonialsSection = ({
  metadata,
}: TestimonialsSectionProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const section = getSection(metadata, "testimonials");

  // Section content
  const eyebrow =
    getFieldValue(section, "eyebrow") || "Testimonials";

  const heading =
    getFieldValue(section, "heading") || "Voices From";

  const headingSub =
    getFieldValue(section, "heading_sub") || "Our Partners";

  const description =
    getFieldValue(section, "description") ||
    "Relationships are the foundation of our practice. We pride ourselves on the collaborative, uncompromising nature of our work.";

  // Metadata testimonials
  const metadataItems = getCardJsonData(
    getField(section, "testimonial_cards")
  );

  // Original testimonials are used when metadata is unavailable
  const testimonials = metadataItems.length
    ? metadataItems.map((item, index) => ({
        rating: item.rating || "5.0",
        quote:
          item.quote ||
          DEFAULT_TESTIMONIALS[index]?.quote ||
          "",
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
          item.organization ||
          DEFAULT_TESTIMONIALS[index]?.organization ||
          "",
        customer_image:
          item.customer_image ||
          item.image ||
          DEFAULT_TESTIMONIALS[index]?.customer_image ||
          "",
        image_alt: item.image_alt || "",
      }))
    : DEFAULT_TESTIMONIALS;

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setCurrentIndex(
      (prev) =>
        (prev - 1 + testimonials.length) % testimonials.length
    );
  };

  const current = testimonials[currentIndex];
  const next = testimonials[(currentIndex + 1) % testimonials.length];

  const visibleItems =
    testimonials.length > 1 ? [current, next] : [current];

  return (
    <section
      id="testimonials"
      className="py-24 bg-[#FAF8F5] text-[#1C1A17] border-t border-[#EAE5DC]"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <ScrollReveal direction="up" distance={30} duration={750}>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold tracking-widest text-[#C26647] uppercase mb-4">
                <span className="w-8 h-[2px] bg-[#C26647]" />
                <span>{eyebrow}</span>
              </div>

              <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#1C1A17] tracking-tight">
                {heading}
                <br />
                <span className="font-light text-[#575249]">
                  {headingSub}
                </span>
              </h2>
            </div>

            <div className="flex flex-col md:items-end gap-4">
              <p className="text-sm text-[#5C564B] max-w-sm leading-relaxed">
                {description}
              </p>

              {testimonials.length > 1 && (
                <div className="flex items-center gap-3">
                  <button
                    onClick={handlePrev}
                    className="w-10 h-10 rounded-full border border-[#D5CFC4] hover:bg-[#1C1A17] hover:text-white text-[#1C1A17] flex items-center justify-center transition-colors cursor-pointer"
                    aria-label="Previous testimonial"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>

                  <button
                    onClick={handleNext}
                    className="w-10 h-10 rounded-full border border-[#D5CFC4] hover:bg-[#1C1A17] hover:text-white text-[#1C1A17] flex items-center justify-center transition-colors cursor-pointer"
                    aria-label="Next testimonial"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </ScrollReveal>

        {/* Testimonial Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {visibleItems.map((item, idx) => {
            const ratingValue = Math.min(
              5,
              Math.max(0, Number.parseFloat(String(item.rating)) || 0)
            );

            return (
              <ScrollReveal
                key={`${item.customer_name}-${currentIndex}-${idx}`}
                direction="up"
                distance={35}
                duration={800}
                delay={idx * 150}
              >
                <div className="bg-white rounded-3xl border border-[#EAE5DC] p-8 sm:p-10 flex flex-col md:flex-row items-center gap-8 shadow-sm hover:shadow-md transition-shadow h-full">
                  {/* Review Content */}
                  <div className="flex-1 flex flex-col justify-between h-full relative">
                    <div>
                      {/* Dynamic Rating */}
                      <div className="flex items-center gap-1 mb-6">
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
                      <p className="text-sm text-[#4A453C] leading-relaxed mb-8 italic">
                        &ldquo;{item.quote}&rdquo;
                      </p>
                    </div>

                    {/* Customer Details */}
                    <div className="pt-4 border-t border-[#F2EEE6] flex items-center justify-between">
                      <div>
                        <h4 className="font-display text-base font-bold text-[#1C1A17]">
                          {item.customer_name}
                        </h4>

                        {(item.designation || item.organization) && (
                          <span className="text-xs text-[#8C867A] block">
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
                    <div className="w-full md:w-48 h-56 rounded-2xl overflow-hidden shrink-0 bg-[#E8E2D8] shadow-inner">
                      <img
                        src={item.customer_image}
                        alt={
                          item.image_alt ||
                          item.organization ||
                          item.customer_name
                        }
                        className="w-full h-full object-cover object-center"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                  )}
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
