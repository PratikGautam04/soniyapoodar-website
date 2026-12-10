"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Home,
  Hammer,
  Sparkles,
  Trees,
  ArrowUpRight,
  ArrowRight,
} from "lucide-react";

import type { MetadataValues } from "@/types/metadata";
import {
  getCardJsonData,
  getField,
  getFieldValue,
  getSection,
  parseButtonValue,
} from "@/utils/metadata";

import { ScrollReveal } from "./ScrollReveal";
import { useConsultation } from "./SiteShell";

interface ServicesSectionProps {
  metadata?: MetadataValues | null;
}

interface ServiceItem {
  title: string;
  description: string;
  image: string;
  image_alt: string;
  icon_image?: string;
  icon_alt?: string;
  button_label?: string;
  button_link?: string;
}

const DEFAULT_SERVICES: ServiceItem[] = [
  {
    title: "Architecture",
    description:
      "Merging form, function, and environment into singular living spaces. We create structures that stand the test of time while embracing modern aesthetics, natural daylighting, and majestic volume.",
    image: "/portfolio/p047-0.webp",
    image_alt: "Architecture design",
  },
  {
    title: "Turnkey Construction",
    description:
      "Building dreams into reality with precision engineering and sustainable construction practices. Full on-site supervision, vendor synchronization, and a certified zero-defect handover guarantee.",
    image: "/portfolio/p005-0.webp",
    image_alt: "Turnkey construction project",
  },
  {
    title: "Interior Design",
    description:
      "Curating refined bespoke spaces with hand-selected Italian marble, fluted wood acoustics, and tailored textiles. Translating spatial psychology into atmospheres of serene luxury.",
    image: "/portfolio/p005-0.webp",
    image_alt: "Luxury interior design",
  },
  {
    title: "SASH Luxury Art",
    description:
      "Atelier crafting custom sacred mandirs, 3D bas-relief peacock murals, and sculpted liquid metal installations that infuse architectural spaces with spiritual resonance and artistic distinction.",
    image: "/portfolio/p039-0.webp",
    image_alt: "SASH luxury art",
  },
];

const SERVICE_ICONS = [Home, Hammer, Sparkles, Trees];

export const ServicesSection = ({ metadata }: ServicesSectionProps) => {
  const { openConsultation } = useConsultation();

  const [activeAccordion, setActiveAccordion] = useState(0);

  const section = getSection(metadata, "services");

  // Section heading
  const eyebrow = getFieldValue(section, "eyebrow") || "Our Expertise";

  const heading = getFieldValue(section, "heading") || "Holistic";

  const headingSub = getFieldValue(section, "heading_sub") || "Design Approach";

  const description =
    getFieldValue(section, "description") ||
    "Experience our integrated approach to design, where every detail matters. We blend function with form to create timeless spaces.";

  // Header CTA
  const ctaButton = parseButtonValue(getFieldValue(section, "cta_button"));

  const ctaLabel = ctaButton.label || "Start Project";

  const exploreLabel = getFieldValue(section, "explore_label") || "Explore";

  // Service cards
  const metadataServices = getCardJsonData(getField(section, "service_cards"));

  // Metadata overrides original content.
  // Original services are used when metadata is empty.
  const services: ServiceItem[] = metadataServices.length
    ? metadataServices.map((item, index) => {
        const fallback = DEFAULT_SERVICES[index] || {
          title: "",
          description: "",
          image: "",
          image_alt: "",
        };

        return {
          title: item.title || fallback.title,
          description: item.description || fallback.description,
          image: item.image || fallback.image,
          image_alt: item.image_alt || fallback.image_alt || item.title || "",
          icon_image: item.icon_image || "",
          icon_alt: item.icon_alt || item.title || "",
          button_label: item.button_label || "",
          button_link: item.button_link || "",
        };
      })
    : DEFAULT_SERVICES;

  // Keep the active accordion index valid.
  const activeIndex = activeAccordion < services.length ? activeAccordion : 0;

  return (
    <section
      id="services"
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

            <div className="flex flex-col md:items-end gap-6">
              <p className="text-sm text-[#5C564B] max-w-md leading-relaxed">
                {description}
              </p>

              {ctaButton.href && ctaButton.href !== "#consultation" ? (
                <Link
                  href={ctaButton.href}
                  className="px-7 py-3 bg-[#1C1A17] hover:bg-[#C26647] text-white text-xs font-semibold tracking-wider uppercase rounded-full flex items-center gap-3 transition-colors shadow-sm"
                >
                  <span>{ctaLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              ) : (
                <button
                  type="button"
                  onClick={() => openConsultation()}
                  className="px-7 py-3 bg-[#1C1A17] hover:bg-[#C26647] text-white text-xs font-semibold tracking-wider uppercase rounded-full flex items-center gap-3 transition-colors shadow-sm cursor-pointer"
                >
                  <span>{ctaLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </ScrollReveal>

        {/* Expandable Service Cards */}
        <ScrollReveal direction="up" distance={40} duration={850} delay={150}>
          <div className="flex flex-col lg:flex-row gap-4 min-h-[480px]">
            {services.map((item, index) => {
              const Icon = SERVICE_ICONS[index % SERVICE_ICONS.length];

              const isExpanded = activeIndex === index;

              const cardLabel = item.button_label || exploreLabel;

              return isExpanded ? (
                /* Expanded Card */
                <div
                  key={`${item.title}-${index}`}
                  className="relative flex-1 lg:flex-[3] rounded-3xl overflow-hidden p-8 sm:p-10 flex flex-col justify-between shadow-xl transition-all duration-700 bg-white border border-[#EAE5DC]"
                >
                  {item.image && (
                    <img
                      src={item.image}
                      alt={item.image_alt || item.title}
                      className="absolute inset-0 w-full h-full object-cover object-center opacity-80 transition-opacity duration-500"
                      referrerPolicy="no-referrer"
                    />
                  )}

                  <div className="absolute inset-0 bg-gradient-to-r from-white/75 via-white/55 to-white/35" />

                  {/* Top Bar */}
                  <div className="relative z-10 flex items-center justify-between">
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#1C1A17]">
                      {item.title}
                    </h3>

                    <div className="w-12 h-12 rounded-2xl bg-[#C26647] text-white flex items-center justify-center p-2.5 shadow-md">
                      {item.icon_image ? (
                        <img
                          src={item.icon_image}
                          alt={item.icon_alt || item.title}
                          className="w-6 h-6 object-contain"
                        />
                      ) : (
                        <Icon className="w-6 h-6" />
                      )}
                    </div>
                  </div>

                  {/* Service Description */}
                  <div className="relative z-10 max-w-lg pt-12">
                    <div className="w-12 h-[2px] bg-[#C26647] mb-6" />

                    <p className="text-sm sm:text-base text-[#4A453C] leading-relaxed mb-8">
                      {item.description}
                    </p>

                    {item.button_link &&
                    item.button_link !== "#consultation" ? (
                      <Link
                        href={item.button_link}
                        className="group inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1C1A17] hover:text-[#C26647] transition-colors"
                      >
                        <span>{cardLabel}</span>
                        <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </Link>
                    ) : (
                      <button
                        type="button"
                        onClick={() => openConsultation(item.title)}
                        className="group flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#1C1A17] hover:text-[#C26647] transition-colors cursor-pointer"
                      >
                        <span>{cardLabel}</span>
                        <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </button>
                    )}
                  </div>
                </div>
              ) : (
                /* Collapsed Vertical Card */
                <div
                  key={`${item.title}-${index}`}
                  onClick={() => setActiveAccordion(index)}
                  className="relative overflow-hidden flex-1 rounded-3xl bg-white border border-[#EAE5DC] hover:border-[#C26647]/50 p-6 flex flex-col justify-between items-center cursor-pointer transition-all duration-300 hover:shadow-md min-h-[140px] lg:min-h-auto"
                >
                  {item.image && (
                    <img
                      src={item.image}
                      alt=""
                    className="absolute inset-0 w-full h-full object-cover opacity-35 transition-opacity duration-500 pointer-events-none"
                    />
                  )}

                  {/* Icon */}
                  <div className="relative z-10 w-11 h-11 rounded-full bg-[#F5F2EB] text-[#5C564B] flex items-center justify-center p-2.5">
                    {item.icon_image ? (
                      <img
                        src={item.icon_image}
                        alt={item.icon_alt || item.title}
                        className="w-5 h-5 object-contain"
                      />
                    ) : (
                      <Icon className="w-5 h-5" />
                    )}
                  </div>

                  {/* Vertical Title */}
                  <span className="relative z-10 font-display text-base font-semibold text-[#38342D] tracking-wide lg:[writing-mode:vertical-lr] lg:rotate-180 py-4">
                    {item.title}
                  </span>

                  <div aria-hidden="true" className="relative z-10 h-7" />
                </div>
              );
            })}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
};
