"use client";

import { useEffect, useRef, useState } from "react";
import { Award, Leaf, Users, Ruler, ArrowRight } from "lucide-react";

import { MetadataValues } from "@/types/metadata";
import {
  getCardJsonData,
  getField,
  getFieldValue,
  getSection,
} from "@/utils/metadata";

import { ScrollReveal } from "./ScrollReveal";
import { useConsultation } from "./SiteShell";

interface StudioDifferenceProps {
  metadata?: MetadataValues | null;
}

interface Pillar {
  title: string;
  description: string;
  image: string;
  image_alt: string;
  icon_image?: string;
  icon_alt?: string;
}

const DEFAULT_PILLARS: Pillar[] = [
  {
    title: "Award-Winning Vision",
    description:
      "Recognized with national awards for pushing the boundaries of contemporary architecture and luxury living.",
    image: "/portfolio/p047-0.webp",
    image_alt: "Award-winning architecture and interior design",
  },
  {
    title: "Sustainable Core",
    description:
      "Eco-conscious design specifying ThermoAsh timber, solar integration, and low-VOC natural materials.",
    image: "/portfolio/p076-0.webp",
    image_alt: "Sustainable interior design",
  },
  {
    title: "Client-Centric",
    description:
      "Your lifestyle is the blueprint. Over two decades of listening, adapting, and crafting bespoke spatial narratives.",
    image: "/portfolio/p005-0.webp",
    image_alt: "Luxury living space",
  },
  {
    title: "Precision Engineering",
    description:
      "Where artistic flair meets mathematical perfection. Sub-millimeter tolerances and zero-defect handovers.",
    image: "/portfolio/p005-0.webp",
    image_alt: "Precision interior architecture",
  },
];

const DEFAULT_ICONS = [Award, Leaf, Users, Ruler];

export const StudioDifference: React.FC<StudioDifferenceProps> = ({
  metadata,
}) => {
  const { openConsultation } = useConsultation();

  const [activeCard, setActiveCard] = useState<number>(-1);
  const gridRef = useRef<HTMLDivElement>(null);

  const section = getSection(metadata, "studio_difference");

  const eyebrow = getFieldValue(section, "eyebrow") || "The Studio Difference";

  const heading = getFieldValue(section, "heading") || "Why We Are";

  const headingSub =
    getFieldValue(section, "heading_sub") || "Uniquely Qualified";

  const description =
    getFieldValue(section, "description") ||
    "We blend artistic intuition with technical rigor to create spaces that endure. Every project is a dialogue between form, acoustics, and function.";

  const ctaLabel = getFieldValue(section, "cta_label") || "Learn More";

  const metadataPillars = getCardJsonData(
    getField(section, "difference_cards"),
  );

  // Metadata values override the original card content.
  // Original content remains available as a fallback.
  const pillars: Pillar[] = metadataPillars.length
    ? metadataPillars.map((item, index) => {
        const fallback = DEFAULT_PILLARS[index] || {
          title: "",
          description: "",
          image: "",
          image_alt: "",
        };

        return {
          title: item.title || fallback.title,
          description:
            item.description || item.subtitle || fallback.description,
          image: item.image || fallback.image,
          image_alt: item.image_alt || fallback.image_alt || item.title || "",
          icon_image: item.icon_image || "",
          icon_alt: item.icon_alt || item.title || "",
        };
      })
    : DEFAULT_PILLARS;

  // Activate cards while scrolling on touch devices.
  useEffect(() => {
    if (!window.matchMedia("(hover: none)").matches || !gridRef.current) {
      return;
    }

    const cards = Array.from(
      gridRef.current.querySelectorAll<HTMLElement>("[data-pillar-index]"),
    );

    const updateActiveCard = () => {
      const center = window.innerHeight / 2;

      const card = cards.find((element) => {
        const rect = element.getBoundingClientRect();
        return rect.top <= center && rect.bottom >= center;
      });

      setActiveCard(card ? Number(card.dataset.pillarIndex) : -1);
    };

    window.addEventListener("scroll", updateActiveCard, {
      passive: true,
    });

    window.addEventListener("resize", updateActiveCard);

    updateActiveCard();

    return () => {
      window.removeEventListener("scroll", updateActiveCard);
      window.removeEventListener("resize", updateActiveCard);
    };
  }, [pillars.length]);

  return (
    <section
      id="difference"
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
                <span className="font-light text-[#575249]">{headingSub}</span>
              </h2>
            </div>

            <p className="text-sm text-[#5C564B] max-w-md leading-relaxed">
              {description}
            </p>
          </div>
        </ScrollReveal>

        {/* Difference Cards */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {pillars.map((pillar, idx) => {
            const Icon = DEFAULT_ICONS[idx % DEFAULT_ICONS.length];
            const isActive = activeCard === idx;

            return (
              <ScrollReveal
                key={`${pillar.title}-${idx}`}
                direction="up"
                distance={35}
                duration={750}
                delay={idx * 120}
              >
                <div
                  data-pillar-index={idx}
                  onMouseEnter={() => setActiveCard(idx)}
                  onMouseLeave={() => setActiveCard(-1)}
                  onClick={() => {
                    setActiveCard(idx);
                    openConsultation(pillar.title);
                  }}
                  className="relative rounded-[2rem] cursor-pointer overflow-hidden flex flex-col justify-between min-h-[380px] h-full p-7 text-white shadow-sm hover:shadow-2xl transition-all duration-500 hover:-translate-y-1"
                >
                  {/* Background Image */}
                  {pillar.image && (
                    <img
                      src={pillar.image}
                      alt={pillar.image_alt}
                      className={`absolute inset-0 w-full h-full object-cover object-center opacity-100 transition-transform duration-700 ease-out ${
                        isActive ? "scale-105" : "scale-100"
                      }`}
                      referrerPolicy="no-referrer"
                    />
                  )}

                  {/* Dark Overlay */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/10 transition-opacity duration-500 ${
                      isActive ? "opacity-100" : "opacity-80"
                    }`}
                  />

                  {/* Icon */}
                  <div className="relative z-10 flex items-center justify-between">
                    <div className="w-11 h-11 rounded-2xl flex items-center justify-center bg-[#C26647] text-white shadow-md overflow-hidden">
                      {pillar.icon_image ? (
                        <img
                          src={pillar.icon_image}
                          alt={pillar.icon_alt || pillar.title}
                          className="w-7 h-7 object-contain brightness-0 invert"
                        />
                      ) : (
                        <Icon className="w-5 h-5" strokeWidth={2} />
                      )}
                    </div>
                  </div>

                  {/* Card Content */}
                  <div className="relative z-10 pt-16">
                    <h3 className="font-display text-xl font-bold mb-2.5 leading-snug text-white">
                      {pillar.title}
                    </h3>

                    <p className="text-xs leading-relaxed mb-6 text-white/85">
                      {pillar.description}
                    </p>

                    {isActive ? (
                      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#E6A184]">
                        <span>{ctaLabel}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </div>
                    ) : (
                      <div className="h-4" />
                    )}
                  </div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
};
