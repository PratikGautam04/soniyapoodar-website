"use client";

import { useEffect, useRef, useState } from "react";
import {
  Trophy,
  Tv,
  BookOpen,
  Users,
  ChevronLeft,
  ChevronRight,
  Award,
  MapPin,
} from "lucide-react";

import { MetadataValues } from "@/types/metadata";
import {
  getCardJsonData,
  getField,
  getFieldValue,
  getSection,
} from "@/utils/metadata";

import { ScrollReveal } from "./ScrollReveal";

interface AccoladesSectionProps {
  metadata?: MetadataValues | null;
}

interface AccoladeCard {
  title?: string;
  organization?: string;
  year?: string;
  category?: string;
  description?: string;
  image?: string;
  image_alt?: string;
  location?: string;
  icon_image?: string;
  icon_alt?: string;
  badge_icon_image?: string;
  badge_icon_alt?: string;
}

// Original website awards used when metadata is unavailable.
const DEFAULT_ACCOLADES: AccoladeCard[] = [
  {
    title: "Winner - Smart Home Expo 2024",
    organization: "Smart Home Expo India",
    year: "2024",
    category: "Architecture & Automation",
    description:
      "Recognized for the landmark 40,000 sq. ft. BS Jirge Auditorium transformation with cutting-edge acoustics and smart automation.",
    image: "/portfolio/p129-1.webp",
    location: "Mumbai & Pan-India",
  },
  {
    title:
      'Featured in "25 Visionary & Iconic Architects / Interior Designers"',
    organization:
      "Construction & Architecture Update / Gloster Coffee Table Book",
    year: "2025–2026",
    category: "National Recognition",
    description:
      "Selected among India’s top 25 design visionaries for two decades of transformative contributions to luxury and institutional spaces.",
    image: "/portfolio/p005-0.webp",
    location: "National Citation",
  },
  {
    title: "Most Influential Interior Design Professionals - 2025",
    organization: "National Real Estate Awards",
    year: "2025",
    category: "Industry Leadership",
    description:
      "Honored for exceptional leadership, design excellence, and raising the benchmark for luxury living and hospitality.",
    image: "/portfolio/p005-0.webp",
    location: "Apex Industry Honors",
  },
  {
    title: "Top 50 Architects and Interior Designers",
    organization: '"and" Interiors and Decor Magazine',
    year: "2024",
    category: "Editorial Accolade",
    description:
      "Cover profile and editorial feature celebrating innovative architectural detailing and the BS Jirge convention center.",
    image: "/portfolio/p002-0.webp",
    location: "Editorial Cover",
  },
  {
    title: "Discovery Channel Featured Design Work",
    organization: "Discovery Channel India",
    year: "Featured Broadcaster",
    category: "Broadcast Media",
    description:
      "Soniya Potdarr’s groundbreaking institutional and luxury architecture showcased on national and global television.",
    image: "/portfolio/p076-0.webp",
    location: "National Broadcast",
  },
  {
    title: "Committee Member & Active Voice",
    organization: "Indian Institute of Interior Designers (IIID)",
    year: "Elected Committee",
    category: "Professional Body",
    description:
      "Serving at the forefront of the design fraternity, mentoring upcoming architects and shaping industry standards.",
    image: "/portfolio/p130-0.webp",
    location: "Apex Design Fraternity",
  },
  {
    title: "Top 100 Women Icon Award",
    organization: "Foxclues National Awards",
    year: "2024–2025",
    category: "Women Leadership",
    description:
      "Celebrated for trailblazing leadership as a woman architect and entrepreneur reshaping India’s spatial landscape.",
    image: "/portfolio/p039-0.webp",
    location: "National Leadership Conclave",
  },
  {
    title: "Women Achievers Award 2025",
    organization: "BYO-MRC Leadership Conclave",
    year: "2025",
    category: "Lifetime Achievement",
    description:
      "Recognized for inspirational keynote mentorship and two decades of enduring architectural impact.",
    image: "/portfolio/p047-0.webp",
    location: "Leadership Conclave",
  },
];

const DEFAULT_QUOTE =
  "Soniya Potdarr remains at the forefront of India’s evolving luxury design landscape, shaping spaces that are both culturally resonant and globally contemporary.";

const DEFAULT_QUOTE_ATTRIBUTION =
  "— Gloster '25 Visionary & Iconic Architects / Interior Designers' Coffee Table Book";

export const AccoladesSection: React.FC<AccoladesSectionProps> = ({
  metadata,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [itemsPerView, setItemsPerView] = useState(3);

  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  // Responsive carousel items.
  useEffect(() => {
    const updateItemsPerView = () => {
      if (window.innerWidth < 640) {
        setItemsPerView(1);
      } else if (window.innerWidth < 1024) {
        setItemsPerView(2);
      } else {
        setItemsPerView(3);
      }
    };

    updateItemsPerView();
    window.addEventListener("resize", updateItemsPerView);

    return () => {
      window.removeEventListener("resize", updateItemsPerView);
    };
  }, []);

  // Read Awards metadata.
  const section = getSection(metadata, "awards");

  const eyebrow =
    getFieldValue(section, "eyebrow") || "National Honors & Media";

  const heading = getFieldValue(section, "heading") || "Awards &";

  const headingSub = getFieldValue(section, "heading_sub") || "Felicitations";

  const description =
    getFieldValue(section, "description") ||
    "Honoured by the Indian Institute of Interior Designers (IIID), Smart Home Expo, national real estate apex bodies, and national broadcast networks.";

  const quoteText = getFieldValue(section, "quote_text") || DEFAULT_QUOTE;

  const quoteAttribution =
    getFieldValue(section, "quote_attribution") || DEFAULT_QUOTE_ATTRIBUTION;

  // Read award cards from metadata.
  const metadataCards = getCardJsonData(
    getField(section, "award_cards"),
  ) as AccoladeCard[];

  // Use metadata cards when available, otherwise original awards.
  // Missing metadata fields fall back to the matching original card.
  const items: AccoladeCard[] =
    metadataCards.length > 0
      ? metadataCards.map((item, index) => ({
          ...DEFAULT_ACCOLADES[index],
          ...Object.fromEntries(
            Object.entries(item).filter(([, value]) => value !== ""),
          ),
        }))
      : DEFAULT_ACCOLADES;

  const totalItems = items.length;
  const maxIndex = Math.max(0, totalItems - itemsPerView);

  // Keep current slide valid when responsive layout changes.
  useEffect(() => {
    setCurrentIndex((previous) => Math.min(previous, maxIndex));
  }, [maxIndex]);

  // Automatically advance carousel every 2 seconds.
  useEffect(() => {
    if (isHovered || maxIndex === 0) return;

    const interval = window.setInterval(() => {
      setCurrentIndex((previous) => (previous >= maxIndex ? 0 : previous + 1));
    }, 2000);

    return () => window.clearInterval(interval);
  }, [isHovered, maxIndex]);

  // Category icon fallback from the original website.
  const getAccoladeIcon = (category?: string) => {
    switch (category) {
      case "Broadcast Media":
        return <Tv className="w-4 h-4 text-[#C26647]" />;

      case "Editorial Accolade":
      case "National Recognition":
        return <BookOpen className="w-4 h-4 text-[#C26647]" />;

      case "Professional Body":
        return <Users className="w-4 h-4 text-[#C26647]" />;

      default:
        return <Trophy className="w-4 h-4 text-[#C26647]" />;
    }
  };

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
      id="accolades"
      className="py-24 bg-[#FAF8F5] text-[#1C1A17] border-t border-[#EAE5DC] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Heading */}
        <ScrollReveal direction="up" distance={30} duration={750}>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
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

            <div className="flex flex-col items-start md:items-end gap-4">
              <p className="text-sm text-[#5C564B] max-w-md md:text-right leading-relaxed">
                {description}
              </p>

              {/* Carousel Controls */}
              {maxIndex > 0 && (
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous award"
                      className="w-9 h-9 rounded-full bg-white border border-[#EAE5DC] flex items-center justify-center text-[#1C1A17] hover:bg-[#C26647] hover:text-white hover:border-[#C26647] transition-all shadow-xs active:scale-95 cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next award"
                      className="w-9 h-9 rounded-full bg-white border border-[#EAE5DC] flex items-center justify-center text-[#1C1A17] hover:bg-[#C26647] hover:text-white hover:border-[#C26647] transition-all shadow-xs active:scale-95 cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </ScrollReveal>

        {/* Carousel Progress Indicator */}
        <div className="w-full h-1 bg-[#EAE5DC] rounded-full overflow-hidden mb-8 max-w-7xl">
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

        {/* Award Cards Carousel */}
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
              {items.map((item, index) => (
                <div
                  key={`${item.title || "award"}-${index}`}
                  className="shrink-0 px-3 transition-opacity duration-300"
                  style={{
                    width: `${100 / itemsPerView}%`,
                  }}
                >
                  <div className="bg-white border border-[#EAE5DC] hover:border-[#C26647] rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col h-full group">
                    {/* Award Image */}
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#EAE5DC]">
                      <img
                        src={item.image || "/portfolio/p129-1.webp"}
                        alt={item.image_alt || item.title || "Award"}
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                        referrerPolicy="no-referrer"
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                      {/* Category Icon and Year */}
                      <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between">
                        <div className="w-9 h-9 rounded-xl bg-white/95 backdrop-blur-md border border-white/40 flex items-center justify-center shadow-sm">
                          {item.icon_image ? (
                            <img
                              src={item.icon_image}
                              alt={item.icon_alt || item.category || ""}
                              className="w-5 h-5 object-contain brightness-0 saturate-100"
                              style={{
                                filter:
                                  "brightness(0) saturate(100%) invert(48%) sepia(22%) saturate(1150%) hue-rotate(329deg) brightness(90%) contrast(85%)",
                              }}
                              referrerPolicy="no-referrer"
                            />
                          ) : (
                            <div className="text-[#C26647]">
                              {getAccoladeIcon(item.category)}
                            </div>
                          )}
                        </div>

                        {item.year && (
                          <span className="px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-[11px] font-mono font-bold text-white border border-white/20">
                            {item.year}
                          </span>
                        )}
                      </div>

                      {/* Category and Location */}
                      <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center justify-between text-white">
                        <span className="font-bold tracking-wider uppercase text-[#F5D76E] text-[11px] truncate pr-2">
                          {item.category}
                        </span>

                        {item.location && (
                          <span className="flex items-center gap-1 text-[10px] text-white/85 shrink-0">
                            <MapPin className="w-3 h-3 text-[#C26647]" />
                            {item.location}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Award Details */}
                    <div className="p-6 flex flex-col justify-between flex-grow bg-white">
                      <div>
                        {item.title && (
                          <h3 className="font-display text-lg font-bold text-[#1C1A17] mb-2.5 leading-snug group-hover:text-[#C26647] transition-colors line-clamp-2">
                            {item.title}
                          </h3>
                        )}

                        {item.description && (
                          <div className="bg-[#FAF8F5] border border-[#EAE5DC] rounded-xl p-3 mb-4">
                            <p className="text-xs text-[#5C564B] leading-relaxed line-clamp-3">
                              {item.description}
                            </p>
                          </div>
                        )}
                      </div>

                      {/* Award Organization */}
                      <div className="pt-3 border-t border-[#F2EEE6] flex items-center justify-between text-xs">
                        <div className="truncate pr-2">
                          <span className="text-[10px] text-[#8C867A] uppercase tracking-wider font-semibold block">
                            Conferred by:
                          </span>

                          {item.organization && (
                            <span className="text-xs text-[#1C1A17] font-semibold truncate block">
                              {item.organization}
                            </span>
                          )}
                        </div>

                        {item.badge_icon_image ? (
                          <div className="w-7 h-7 rounded-full bg-[#FAF8F5] border border-[#EAE5DC] flex items-center justify-center shrink-0 p-1">
                            <img
                              src={item.badge_icon_image}
                              alt={item.badge_icon_alt || ""}
                              className="w-full h-full object-contain"
                              style={{
                                filter:
                                  "brightness(0) saturate(100%) invert(48%) sepia(22%) saturate(1150%) hue-rotate(329deg) brightness(90%) contrast(85%)",
                              }}
                              referrerPolicy="no-referrer"
                            />
                          </div>
                        ) : (
                          <div className="w-7 h-7 rounded-full bg-[#FAF8F5] border border-[#EAE5DC] flex items-center justify-center shrink-0 text-[#C26647]">
                            <Award className="w-3.5 h-3.5" />
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Carousel Dots */}
        {maxIndex > 0 && (
          <div className="flex items-center justify-center gap-2 mt-10">
            {Array.from({ length: maxIndex + 1 }).map((_, dotIndex) => (
              <button
                key={dotIndex}
                type="button"
                onClick={() => setCurrentIndex(dotIndex)}
                aria-label={`Go to slide ${dotIndex + 1}`}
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

        {/* Featured Editorial Quote */}
        <ScrollReveal direction="up" distance={30} duration={800} delay={150}>
          <div className="mt-16 p-8 sm:p-10 border border-[#EAE5DC] bg-white rounded-3xl text-center max-w-4xl mx-auto shadow-sm">
            <p className="font-display text-xl sm:text-2xl font-light text-[#1C1A17] leading-relaxed mb-4">
              "{quoteText}"
            </p>

            <div className="text-xs uppercase tracking-widest text-[#C26647] font-bold">
              {quoteAttribution}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
