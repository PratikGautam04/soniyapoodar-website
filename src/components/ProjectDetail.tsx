"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  Film,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import type { MetadataValues } from "@/types/metadata";
import type { Project } from "@/types/project";
import { getFieldValue, getSection } from "@/utils/metadata";
import { useConsultation } from "./SiteShell";

interface ProjectDetailProps {
  project: Project;
  relatedProjects: Project[];
  metadata?: MetadataValues | null;
}

export function ProjectDetail({
  project,
  relatedProjects,
  metadata,
}: ProjectDetailProps) {
  const { openConsultation } = useConsultation();
  const labels = getSection(metadata, "project_detail");

  const backLabel = getFieldValue(labels, "back_label") || "Back to Projects";
  const aboutKicker =
    getFieldValue(labels, "about_kicker") || "Project Overview";
  const aboutHeading =
    getFieldValue(labels, "about_heading") || "About This Project";
  const areaLabel = getFieldValue(labels, "area_label") || "Area";
  const yearLabel = getFieldValue(labels, "year_label") || "Year";
  const scopeLabel = getFieldValue(labels, "scope_label") || "Scope";
  const awardLabel = getFieldValue(labels, "award_label") || "Recognition";
  const highlightsLabel =
    getFieldValue(labels, "highlights_label") || "Project Highlights";
  const materialsLabel =
    getFieldValue(labels, "materials_label") || "Materials";
  const consultLabel =
    getFieldValue(labels, "consult_cta_label") || "Discuss a Similar Project";
  const videoTitle =
    getFieldValue(labels, "video_title") || "Project Walkthrough";
  const videoPlaceholder =
    getFieldValue(labels, "video_placeholder") || "Project video coming soon";
  const galleryKicker =
    getFieldValue(labels, "gallery_kicker") || "Visual Portfolio";
  const galleryHeading =
    getFieldValue(labels, "gallery_heading") || "Project Gallery";
  const relatedKicker =
    getFieldValue(labels, "related_kicker") || "Explore More";
  const relatedHeading =
    getFieldValue(labels, "related_heading") || "Related Projects";

  const images = project.gallery.length ? project.gallery : [project.image];

  const [activeImage, setActiveImage] = useState<number | null>(null);

  useEffect(() => {
    setActiveImage(null);
  }, [project.slug]);

  useEffect(() => {
    if (activeImage === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveImage(null);

      if (event.key === "ArrowRight") {
        setActiveImage((current) => ((current ?? 0) + 1) % images.length);
      }

      if (event.key === "ArrowLeft") {
        setActiveImage(
          (current) => ((current ?? 0) + images.length - 1) % images.length,
        );
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeImage, images.length]);

  return (
    <article className="pt-24 sm:pt-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <Link
          href="/#portfolio"
          className="inline-flex items-center gap-2 text-sm text-[#736D62] hover:text-[var(--color-terracotta)] mb-5"
        >
          <ArrowLeft size={16} />
          {backLabel}
        </Link>

        {/* Project hero */}
        <section className="relative overflow-hidden rounded-[28px] sm:rounded-[36px] min-h-[340px] sm:min-h-[480px] lg:min-h-[590px] flex items-end bg-[#181614]">
          {project.image && (
            <img
              src={project.image}
              alt={project.imageAlt || project.title}
              className="absolute inset-0 w-full h-full object-cover"
            />
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

          <div className="relative text-white p-6 sm:p-10 lg:p-14 max-w-4xl">
            <span className="inline-block rounded-full bg-white/15 px-4 py-2 text-xs uppercase tracking-wider mb-4">
              {project.categoryLabel || project.category}
            </span>

            <h1 className="font-display font-bold text-4xl sm:text-6xl lg:text-7xl leading-tight">
              {project.title}
            </h1>

            {(project.location || project.year) && (
              <p className="mt-3 text-sm sm:text-base text-white/90">
                {[project.location, project.year].filter(Boolean).join(" · ")}
              </p>
            )}
          </div>
        </section>

        {/* Project information */}
        <section className="py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          <div>
            <span className="text-[var(--color-terracotta)] uppercase tracking-widest text-xs font-bold">
              {aboutKicker}
            </span>

            <h2 className="font-display font-bold text-3xl sm:text-5xl mt-3 mb-5">
              {aboutHeading}
            </h2>

            {project.description && (
              <p className="text-[#5C564B] leading-relaxed text-sm sm:text-base">
                {project.description}
              </p>
            )}

            {(project.area ||
              project.year ||
              project.scope ||
              project.award) && (
              <div className="mt-6 border-t border-[#EAE5DC] pt-5 text-sm space-y-2 text-[#4A453C]">
                {project.area && (
                  <p>
                    {areaLabel}: {project.area}
                  </p>
                )}
                {project.year && (
                  <p>
                    {yearLabel}: {project.year}
                  </p>
                )}
                {project.scope && (
                  <p>
                    {scopeLabel}: {project.scope}
                  </p>
                )}
                {project.award && (
                  <p>
                    {awardLabel}: {project.award}
                  </p>
                )}
              </div>
            )}

            {project.highlights.length > 0 && (
              <div className="mt-6 border-t border-[#EAE5DC] pt-5">
                <h3 className="text-xs uppercase tracking-widest text-[var(--color-terracotta)] font-bold mb-3">
                  {highlightsLabel}
                </h3>

                <ul className="space-y-1.5 text-sm text-[#5C564B] list-disc list-inside">
                  {project.highlights.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>
              </div>
            )}

            {project.materials.length > 0 && (
              <div className="mt-6 border-t border-[#EAE5DC] pt-5">
                <h3 className="text-xs uppercase tracking-widest text-[var(--color-terracotta)] font-bold mb-3">
                  {materialsLabel}
                </h3>

                <div className="flex flex-wrap gap-2">
                  {project.materials.map((material, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 rounded-full bg-white border border-[#EAE5DC] text-xs text-[#4A453C]"
                    >
                      {material}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={() => openConsultation(project.title)}
              className="mt-7 bg-[#1C1A17] hover:bg-[var(--color-terracotta)] text-white rounded-full px-6 py-3 text-xs uppercase tracking-wider font-bold inline-flex gap-2 items-center transition-colors cursor-pointer"
            >
              {consultLabel}
              <ArrowUpRight size={15} />
            </button>
          </div>

          {/* Project video */}
          <div className="rounded-[24px] overflow-hidden bg-[#181614] aspect-video relative">
            {project.videoUrl ? (
              <video
                controls
                playsInline
                preload="none"
                poster={project.image || undefined}
                src={project.videoUrl}
                className="w-full h-full object-contain"
              />
            ) : (
              <>
                {project.image && (
                  <img
                    src={project.image}
                    alt=""
                    className="absolute inset-0 w-full h-full object-cover opacity-40"
                  />
                )}

                <div className="absolute inset-0 flex flex-col items-center justify-center text-white gap-3 p-5 text-center">
                  <Film size={32} />
                  <span className="font-display text-lg font-semibold">
                    {videoTitle}
                  </span>
                  <span className="text-xs text-white/80">
                    {videoPlaceholder}
                  </span>
                </div>
              </>
            )}
          </div>
        </section>

        {/* Project gallery */}
        {images.length > 0 && (
          <section className="border-t border-[#EAE5DC] py-14 sm:py-20">
            <span className="text-[var(--color-terracotta)] uppercase tracking-widest text-xs font-bold">
              {galleryKicker}
            </span>

            <h2 className="font-display font-bold text-3xl sm:text-5xl mt-3 mb-8">
              {galleryHeading}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5 auto-rows-[220px] sm:auto-rows-[240px] lg:auto-rows-[260px]">
              {images.map((image, index) => (
                <button
                  type="button"
                  key={`${image}-${index}`}
                  onClick={() => setActiveImage(index)}
                  aria-label={`Open project photograph ${index + 1}`}
                  className={`relative overflow-hidden rounded-[20px] bg-[#E8E2D8] group cursor-zoom-in ${
                    index % 7 === 0
                      ? "sm:col-span-2 sm:row-span-2"
                      : index % 7 === 3
                        ? "lg:row-span-2"
                        : ""
                  }`}
                >
                  <img
                    loading="lazy"
                    src={image}
                    alt={`${project.title} — view ${index + 1}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </button>
              ))}
            </div>
          </section>
        )}

        {/* Related projects */}
        {relatedProjects.length > 0 && (
          <section className="border-t border-[#EAE5DC] py-14 sm:py-20">
            <span className="text-[var(--color-terracotta)] uppercase tracking-widest text-xs font-bold">
              {relatedKicker}
            </span>

            <h2 className="font-display font-bold text-3xl sm:text-5xl mt-3 mb-8">
              {relatedHeading}
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {relatedProjects.map((item) => (
                <Link
                  key={item.id}
                  href={item.projectLink || `/projects/${item.slug}`}
                  className="bg-white rounded-[28px] p-4 border border-[#EAE5DC] hover:shadow-xl transition group"
                >
                  <img
                    loading="lazy"
                    src={item.image}
                    alt={item.imageAlt || item.title}
                    className="aspect-[16/11] w-full object-cover rounded-2xl"
                  />

                  <div className="flex justify-between gap-3 items-center pt-5 pb-2">
                    <div>
                      <p className="text-xs text-[#736D62]">
                        {item.categoryLabel || item.category}
                      </p>
                      <h3 className="font-display font-bold text-xl">
                        {item.title}
                      </h3>
                    </div>

                    <span className="bg-[var(--color-terracotta)] rounded-full text-white p-3 shrink-0">
                      <ArrowUpRight size={19} />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Gallery lightbox */}
      {activeImage !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Project photograph viewer"
          className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4 sm:p-12"
          onClick={() => setActiveImage(null)}
        >
          <button
            type="button"
            aria-label="Close gallery"
            className="absolute top-5 right-5 text-white p-3 cursor-pointer"
            onClick={() => setActiveImage(null)}
          >
            <X />
          </button>

          <button
            type="button"
            aria-label="Previous image"
            className="absolute left-2 sm:left-5 text-white bg-black/50 rounded-full p-3 cursor-pointer"
            onClick={(event) => {
              event.stopPropagation();
              setActiveImage((activeImage + images.length - 1) % images.length);
            }}
          >
            <ChevronLeft />
          </button>

          <img
            src={images[activeImage]}
            alt={`${project.title} — view ${activeImage + 1}`}
            className="max-w-full max-h-[85vh] object-contain"
            onClick={(event) => event.stopPropagation()}
          />

          <button
            type="button"
            aria-label="Next image"
            className="absolute right-2 sm:right-5 text-white bg-black/50 rounded-full p-3 cursor-pointer"
            onClick={(event) => {
              event.stopPropagation();
              setActiveImage((activeImage + 1) % images.length);
            }}
          >
            <ChevronRight />
          </button>

          <span className="absolute bottom-4 text-white text-sm">
            {activeImage + 1} / {images.length}
          </span>
        </div>
      )}
    </article>
  );
}
