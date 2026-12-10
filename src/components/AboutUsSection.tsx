"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";

import { MetadataValues } from "@/types/metadata";
import {
  getCardJsonData,
  getField,
  getFieldValue,
  getSection,
} from "@/utils/metadata";

import { ScrollReveal } from "./ScrollReveal";
import { useConsultation } from "./SiteShell";

interface AboutUsSectionProps {
  metadata?: MetadataValues | null;
}

interface ProgressBar {
  label?: string;
  value?: string;
}

const DEFAULT_PROGRESS_BARS: ProgressBar[] = [
  { label: "Minimalist Aesthetics", value: "100" },
  { label: "Bespoke Craftsmanship", value: "100" },
  { label: "Thoughtful Spatial Design", value: "100" },
];

export const AboutUsSection: React.FC<AboutUsSectionProps> = ({ metadata }) => {
  const { openConsultation } = useConsultation();

  const [barsAnimated, setBarsAnimated] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  // Animate progress bars when the section becomes visible.
  useEffect(() => {
    const currentElement = sectionRef.current;

    if (!currentElement) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setBarsAnimated(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );

    observer.observe(currentElement);

    return () => observer.disconnect();
  }, []);

  // About section metadata.
  const aboutSection = getSection(metadata, "about");

  // Text fields with original website content as fallback.
  const eyebrow = getFieldValue(aboutSection, "eyebrow") || "About Us";

  const monogram = getFieldValue(aboutSection, "monogram") || "SP";

  const heading =
    getFieldValue(aboutSection, "heading") ||
    '"Architectural Iconic Structures';

  const headingSub =
    getFieldValue(aboutSection, "heading_sub") || 'Crafted for Generations"';

  const description =
    getFieldValue(aboutSection, "description") ||
    "Soniya Potdarr is an interior designer and creative visionary with over two decades of experience crafting sophisticated, immersive spaces across hospitality, commercial, healthcare and institutional sectors. Her design journey began with her early contribution to JW Marriott Mumbai Juhu, inspiring the foundation of Soniya Potdarr Design Studio. Her work combines contemporary luxury, spatial storytelling and intelligent functionality. She is a Committee Member of the Indian Institute of Interior Designers, and her work has been featured on the Discovery Channel.";

  // Image and video fields.
  const image =
    getFieldValue(aboutSection, "image") || "/portfolio/p002-0.webp";

  const imageAlt =
    getFieldValue(aboutSection, "image_alt") ||
    "Soniya Potdarr Architectural Iconic Structures";

  const videoUrl = getFieldValue(aboutSection, "video_url");

  const badgeTitle =
    getFieldValue(aboutSection, "badge_title") || "Soniya Potdarr Studio";

  const badgeSubtitle =
    getFieldValue(aboutSection, "badge_subtitle") ||
    "Landmark Architecture & Turnkey Interiors";

  // Progress bars from metadata cardJson.
  const metadataProgressBars = getCardJsonData(
    getField(aboutSection, "progress_bars"),
  ) as ProgressBar[];

  const progressBars =
    metadataProgressBars.length > 0
      ? metadataProgressBars
      : DEFAULT_PROGRESS_BARS;

  // Experience details.
  const experienceYears =
    getFieldValue(aboutSection, "experience_years") || "20+";

  const experienceLabelTop =
    getFieldValue(aboutSection, "experience_label_top") || "Years Work";

  const experienceLabelBottom =
    getFieldValue(aboutSection, "experience_label_bottom") ||
    "Professional Experience";

  // Signature details.
  const signatureName =
    getFieldValue(aboutSection, "signature_name") || "Soniya Potdarr";

  const signatureRole =
    getFieldValue(aboutSection, "signature_role") ||
    "Principal & IIID Committee Member";

  return (
    <section
      ref={sectionRef}
      id="about"
      className="py-24 sm:py-32 bg-[#FAF8F5] text-[#1C1A17] border-t border-[#EAE5DC] relative overflow-hidden"
    >
      {/* Background architectural grid lines */}
      <div className="absolute inset-0 max-w-7xl mx-auto px-6 pointer-events-none flex justify-between">
        <div className="w-[1px] h-full bg-[#EAE5DC]/60" />
        <div className="w-[1px] h-full bg-[#EAE5DC]/60 hidden sm:block" />
        <div className="w-[1px] h-full bg-[#EAE5DC]/60 hidden md:block" />
        <div className="w-[1px] h-full bg-[#EAE5DC]/60 hidden lg:block" />
        <div className="w-[1px] h-full bg-[#EAE5DC]/60" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: About Image or Video */}
          <div className="lg:col-span-5 relative">
            <ScrollReveal direction="up" distance={35} duration={850}>
              <div className="relative">
                <div className="relative rounded-t-[18rem] rounded-b-3xl overflow-hidden aspect-[3/4.2] sm:aspect-[3/4] bg-[#E8E2D8] shadow-2xl border border-[#EAE5DC]">
                  {videoUrl ? (
                    <video
                      controls
                      playsInline
                      preload="none"
                      poster={image}
                      src={videoUrl}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <>
                      <img
                        src={image}
                        alt={imageAlt}
                        className="w-full h-full object-cover object-center"
                        referrerPolicy="no-referrer"
                      />

                      {/* Bottom gradient */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent pointer-events-none" />

                      {/* Image overlay label */}
                      <div className="absolute bottom-6 left-6 right-6 bg-[#FAF8F5]/95 backdrop-blur-md p-4 rounded-2xl shadow-lg border border-[#EAE5DC]">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#C26647] block mb-0.5">
                          {badgeTitle}
                        </span>

                        <span className="text-xs text-[#2B2721] font-medium block">
                          {badgeSubtitle}
                        </span>
                      </div>
                    </>
                  )}
                </div>

                {/* Circular consultation button */}
                <button
                  type="button"
                  onClick={() => openConsultation()}
                  aria-label="Open consultation form"
                  className="absolute -top-4 -left-4 sm:-top-6 sm:-left-6 w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-[#FAF8F5] shadow-2xl flex items-center justify-center border border-[#EAE5DC] z-20 cursor-pointer group hover:scale-105 transition-transform duration-300"
                >
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border border-[#EAE5DC] flex items-center justify-center group-hover:border-[#C26647] transition-colors">
                    <ArrowUpRight className="w-8 h-8 sm:w-10 sm:h-10 text-[#1C1A17] group-hover:text-[#C26647] stroke-[2.5] transition-colors" />
                  </div>
                </button>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Column: About Content */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <ScrollReveal
              direction="up"
              distance={35}
              duration={850}
              delay={150}
            >
              {/* Eyebrow */}
              <div className="flex items-center gap-2.5 text-xs font-semibold tracking-widest text-[#C26647] uppercase mb-4">
                <span className="w-6 h-6 rounded-full border border-[#C26647] flex items-center justify-center text-[10px] font-bold font-serif text-[#C26647]">
                  {monogram}
                </span>

                <span className="w-6 h-[2px] bg-[#C26647]" />

                <span>{eyebrow}</span>
              </div>

              {/* Heading */}
              <h2 className="font-display text-3xl sm:text-5xl lg:text-[3.25rem] font-bold text-[#1C1A17] tracking-tight leading-[1.15] mb-6">
                {heading}
                <br />
                <span className="font-light text-[#575249]">{headingSub}</span>
              </h2>

              {/* Description */}
              <p className="text-sm sm:text-base text-[#5C564B] leading-relaxed mb-8 max-w-2xl">
                {description}
              </p>

              {/* Progress Bars */}
              <div className="w-full space-y-6 mb-10 max-w-xl">
                {progressBars.map((bar, index) => {
                  const parsedValue = Number.parseFloat(bar.value || "100");

                  const percentage = Number.isFinite(parsedValue)
                    ? Math.min(100, Math.max(0, parsedValue))
                    : 100;

                  return (
                    <div key={`${bar.label || "progress"}-${index}`}>
                      <div className="flex justify-between items-center text-xs sm:text-sm font-semibold text-[#1C1A17] mb-2 tracking-wide">
                        <span>{bar.label}</span>
                      </div>

                      <div className="w-full h-1.5 bg-[#EAE5DC] rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#C26647] rounded-full transition-all duration-1000 ease-out"
                          style={{
                            width: barsAnimated ? `${percentage}%` : "0%",
                            transitionDelay: `${index * 150}ms`,
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Experience and Signature */}
              <div className="w-full flex flex-wrap items-end justify-between gap-8 pt-8 border-t border-[#EAE5DC] relative max-w-2xl">
                {/* Experience */}
                <div className="flex items-baseline gap-3">
                  <span className="font-display text-4xl sm:text-5xl font-bold text-[#1C1A17] tabular-nums">
                    {experienceYears}
                  </span>

                  <div className="text-xs sm:text-sm uppercase tracking-wider text-[#696356] leading-tight">
                    <span className="block font-bold text-[#1C1A17]">
                      {experienceLabelTop}
                    </span>

                    <span>{experienceLabelBottom}</span>
                  </div>
                </div>

                {/* Signature */}
                <div className="flex flex-col items-end relative pr-4">
                  <div className="font-serif-italic text-3xl sm:text-4xl text-[#1C1A17] tracking-wider italic select-none">
                    {signatureName}
                  </div>

                  <span className="text-[10px] uppercase tracking-widest text-[#C26647] font-semibold mt-1">
                    {signatureRole}
                  </span>

                  {/* Decorative signature line */}
                  <svg
                    className="absolute -right-6 -bottom-6 w-20 h-20 text-[#C26647]/30 pointer-events-none"
                    viewBox="0 0 100 100"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path d="M 20 80 C 60 10, 90 20, 80 60 C 70 95, 30 75, 45 40 C 55 15, 85 35, 95 80" />
                  </svg>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
};
