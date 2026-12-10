"use client";

import { useEffect, useRef, useState } from "react";
import type { TouchEvent } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";

import type { MetadataValues } from "@/types/metadata";
import type { Project } from "@/types/project";
import { PROJECTS } from "@/data/portfolio";
import {
  getCardJsonData,
  getField,
  getFieldValue,
  getSection,
  normalizeKey,
} from "@/utils/metadata";
import { ScrollReveal } from "./ScrollReveal";

interface ProjectShowcaseProps {
  metadata?: MetadataValues | null;
}

const DEFAULT_FILTERS = [
  { label: "All Projects", filter_id: "all" },
  { label: "Institutional", filter_id: "institutional" },
  { label: "Health Care", filter_id: "healthcare" },
  { label: "Hospitality", filter_id: "hospitality" },
  { label: "Residence", filter_id: "residential" },
];

function generateSlug(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function getMetadataProjects(
  metadata: MetadataValues | null | undefined,
): Project[] {
  const section = getSection(metadata, "projects");
  const cards = getCardJsonData(getField(section, "project_cards"));

  return cards
    .map((card, index) => {
      const slug = generateSlug(
        card.slug || card.title || `project-${index + 1}`,
      );

      return {
        id: card.id || slug,
        slug,
        title: card.title || "",
        category: card.category || "",
        categoryLabel: card.category_label || card.category || "",
        location: card.location || "",
        area: card.area || "",
        year: card.year || "",
        image: card.image || "",
        imageAlt: card.image_alt || card.title || "",
        gallery: (card.gallery_images || card.gallery || "")
          .split(/[|,]/)
          .map((image) => image.trim())
          .filter(Boolean),
        tagline: card.tagline || "",
        description: card.description || "",
        highlights: (card.highlights || "")
          .split(/[|,]/)
          .map((item) => item.trim())
          .filter(Boolean),
        materials: (card.materials || "")
          .split(/[|,]/)
          .map((item) => item.trim())
          .filter(Boolean),
        scope: card.scope || "",
        award: card.award || "",
        videoUrl: card.video_url || "",
        projectLink: card.project_link || "",
      };
    })
    .filter((project) => project.title && project.image);
}

export function ProjectShowcase({ metadata }: ProjectShowcaseProps) {
  const section = getSection(metadata, "projects");

  const metadataProjects = getMetadataProjects(metadata);
  const projects = metadataProjects.length ? metadataProjects : PROJECTS;

  const eyebrow =
    getFieldValue(section, "eyebrow") || "Architectural Portfolio";

  const heading = getFieldValue(section, "heading") || "Selected";

  const headingSub =
    getFieldValue(section, "heading_sub") || "Works & Concepts";

  const description =
    getFieldValue(section, "description") ||
    "Explore signature turnkey residences, monumental convention halls, biophilic wellness sanctuaries, and handcrafted sacred art.";

  const emptyMessage = "No projects available.";

  const metadataFilters = getCardJsonData(getField(section, "filter_tabs"));
  const filterTabs = metadataFilters.length ? metadataFilters : DEFAULT_FILTERS;

  const [activeFilter, setActiveFilter] = useState("all");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [itemsPerView, setItemsPerView] = useState(3);

  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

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

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter(
          (project) =>
            normalizeKey(project.category) === normalizeKey(activeFilter),
        );

  const maxIndex = Math.max(0, filteredProjects.length - itemsPerView);

  useEffect(() => {
    setCurrentIndex(0);
  }, [activeFilter]);

  useEffect(() => {
    if (isHovered || maxIndex === 0) return;

    const interval = window.setInterval(() => {
      setCurrentIndex((previous) => (previous >= maxIndex ? 0 : previous + 1));
    }, 2000);

    return () => window.clearInterval(interval);
  }, [isHovered, maxIndex]);

  const handlePrev = () => {
    setCurrentIndex((previous) => (previous <= 0 ? maxIndex : previous - 1));
  };

  const handleNext = () => {
    setCurrentIndex((previous) => (previous >= maxIndex ? 0 : previous + 1));
  };

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.touches[0].clientX;
  };

  const handleTouchMove = (event: TouchEvent<HTMLDivElement>) => {
    touchEndX.current = event.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartX.current === null || touchEndX.current === null) {
      return;
    }

    const distance = touchStartX.current - touchEndX.current;

    if (distance > 50) handleNext();
    if (distance < -50) handlePrev();

    touchStartX.current = null;
    touchEndX.current = null;
  };

  const slideOffset = (currentIndex * 100) / itemsPerView;

  return (
    <section
      id="portfolio"
      className="py-24 bg-[var(--color-canvas-ivory)] text-[#1C1A17] border-t border-[#EAE5DC] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6">
        <ScrollReveal direction="up" distance={30} duration={750}>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-10">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold tracking-widest text-[var(--color-terracotta)] uppercase mb-4">
                <span className="w-8 h-[2px] bg-[var(--color-terracotta)]" />
                <span>{eyebrow}</span>
              </div>

              <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight">
                {heading}
                <br />
                <span className="font-light text-[#575249]">{headingSub}</span>
              </h2>
            </div>

            <div className="flex flex-col items-start md:items-end gap-4">
              <p className="text-sm text-[#5C564B] max-w-md md:text-right leading-relaxed">
                {description}
              </p>

              {filteredProjects.length > itemsPerView && (
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous project"
                    className="w-9 h-9 rounded-full bg-white border border-[#EAE5DC] flex items-center justify-center hover:bg-[var(--color-terracotta)] hover:text-white transition-all"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next project"
                    className="w-9 h-9 rounded-full bg-white border border-[#EAE5DC] flex items-center justify-center hover:bg-[var(--color-terracotta)] hover:text-white transition-all"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal direction="up" distance={20} duration={700} delay={100}>
          <div className="flex flex-wrap items-center gap-2.5 mb-8">
            {filterTabs.map((tab, index) => {
              const filterId = tab.filter_id || "all";

              return (
                <button
                  key={`${filterId}-${index}`}
                  type="button"
                  onClick={() => setActiveFilter(filterId)}
                  className={`px-5 py-2 text-xs font-semibold uppercase tracking-wider rounded-full transition-all ${
                    normalizeKey(activeFilter) === normalizeKey(filterId)
                      ? "bg-[#1C1A17] text-white shadow-sm"
                      : "bg-white border border-[#EAE5DC] text-[#4A453C] hover:border-[var(--color-terracotta)] hover:text-[var(--color-terracotta)]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </ScrollReveal>

        {filteredProjects.length === 0 ? (
          <div className="bg-white border border-[#EAE5DC] rounded-3xl p-12 text-center text-sm text-[#696356]">
            {emptyMessage}
          </div>
        ) : (
          <>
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
                  {filteredProjects.map((project, index) => {
                    const slug = project.slug || generateSlug(project.title);
                    const href = project.projectLink || `/projects/${slug}`;

                    return (
                      <div
                        key={`${project.id}-${index}`}
                        className="shrink-0 px-3"
                        style={{ width: `${100 / itemsPerView}%` }}
                      >
                        <Link
                          href={href}
                          className="bg-white border border-[#EAE5DC] hover:border-[var(--color-terracotta)]/50 rounded-[28px] sm:rounded-[32px] p-4 sm:p-5 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between h-full group"
                        >
                          <div className="relative aspect-[16/11] w-full rounded-2xl sm:rounded-[22px] overflow-hidden bg-[#E8E2D8] mb-5">
                            <img
                              src={project.image}
                              alt={project.imageAlt || project.title}
                              className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                            />

                            <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />

                            <div className="absolute top-4 left-4 z-10">
                              <span className="px-4 py-2 rounded-full bg-[#1C1A17]/90 text-white text-xs font-medium tracking-wide">
                                {project.categoryLabel || project.category}
                              </span>
                            </div>
                          </div>

                          <div className="flex items-end justify-between gap-4 px-1 pb-1">
                            <div className="flex-1 min-w-0 pr-2">
                              <h3 className="font-display text-xl sm:text-2xl font-bold text-[#1C1A17] mb-2 leading-tight tracking-tight group-hover:text-[var(--color-terracotta)] transition-colors">
                                {project.title}
                              </h3>

                              <p className="text-xs sm:text-sm text-[#736D62] leading-relaxed line-clamp-2">
                                {project.tagline || project.description}
                              </p>
                            </div>

                            <span className="shrink-0 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#E35933] group-hover:bg-[var(--color-terracotta)] text-white flex items-center justify-center shadow-md group-hover:scale-105 transition-all">
                              <ArrowUpRight className="w-5 h-5" />
                            </span>
                          </div>
                        </Link>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {maxIndex > 0 && (
              <div className="flex items-center justify-center gap-2 mt-10">
                {Array.from({ length: maxIndex + 1 }).map((_, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => setCurrentIndex(index)}
                    aria-label={`Go to slide ${index + 1}`}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      currentIndex === index
                        ? "w-8 bg-[var(--color-terracotta)]"
                        : "w-2 bg-[#D9D3C7] hover:bg-[#A8A296]"
                    }`}
                  />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
