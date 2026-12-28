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

import type { Project } from "@/types/project";
import { useConsultation } from "./SiteShell";

interface ProjectDetailProps {
  project: Project;
  relatedProjects: Project[];
}

export function ProjectDetail({
  project,
  relatedProjects,
}: ProjectDetailProps) {
  const { openConsultation } = useConsultation();

  const images =
    project.gallery?.length > 0
      ? project.gallery
      : project.image
        ? [project.image]
        : [];

  const [activeImage, setActiveImage] = useState<number | null>(null);

  useEffect(() => {
    setActiveImage(null);
  }, [project.slug]);

  useEffect(() => {
    if (activeImage === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveImage(null);
      }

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

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [activeImage, images.length]);

  // Calculate a responsive font size based on the project title length.
  const titleLength = Math.max(project.title.trim().length, 1);

  const titleFontSize = `clamp(1rem, ${100 / titleLength}vw, 4.5rem)`;

  return (
    <article className="pt-24 sm:pt-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Back to Projects */}
        <Link
          href="/#portfolio"
          className="inline-flex items-center gap-2 text-sm text-[#736D62] hover:text-[var(--color-terracotta)] mb-5"
        >
          <ArrowLeft size={16} />
          Back to Projects
        </Link>

        {/* Project Hero */}
        <section className="relative overflow-hidden rounded-[28px] sm:rounded-[36px] min-h-[340px] sm:min-h-[480px] lg:min-h-[590px] flex items-end bg-[#181614]">
          {/* Background Image */}
          {project.image && (
            <img
              src={project.image}
              alt={project.imageAlt || project.title}
              className="absolute inset-0 w-full h-full object-cover"
            />
          )}

          {/* Image Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

          {/* Banner Content */}
          <div className="relative z-10 text-white w-full min-w-0 p-5 sm:p-10 lg:p-14">
            {project.category && (
              <span className="inline-block rounded-full bg-white/15 px-4 py-2 text-xs uppercase tracking-wider mb-4">
                {project.categoryLabel || project.category}
              </span>
            )}

            {/* Single-line Responsive Project Title */}
            <h1
              className="font-display font-bold whitespace-nowrap leading-tight tracking-tight w-full"
              style={{
                fontSize: titleFontSize,
              }}
            >
              {project.title}
            </h1>

            {project.location && (
              <p className="mt-3 text-sm sm:text-base text-white/90">
                {project.location}
              </p>
            )}
          </div>
        </section>

        {/* Project Overview */}
        <section className="py-16 sm:py-24 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          <div>
            <span className="text-[var(--color-terracotta)] uppercase tracking-widest text-xs font-bold">
              Project Overview
            </span>

            <h2 className="font-display font-bold text-3xl sm:text-5xl mt-3 mb-5">
              About This Project
            </h2>

            {project.description && (
              <p className="text-[#5C564B] leading-relaxed text-sm sm:text-base">
                {project.description}
              </p>
            )}

            <button
              type="button"
              onClick={() => openConsultation(project.title)}
              className="mt-7 bg-[#1C1A17] hover:bg-[var(--color-terracotta)] text-white rounded-full px-6 py-3 text-xs uppercase tracking-wider font-bold inline-flex gap-2 items-center transition-colors cursor-pointer"
            >
              Discuss a Similar Project
              <ArrowUpRight size={15} />
            </button>
          </div>

          {/* Project Walkthrough */}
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
                    Project Walkthrough
                  </span>

                  <span className="text-xs text-white/80">
                    Project video coming soon
                  </span>
                </div>
              </>
            )}
          </div>
        </section>

        {/* Project Gallery */}
        {images.length > 0 && (
          <section className="border-t border-[#EAE5DC] py-14 sm:py-20">
            <span className="text-[var(--color-terracotta)] uppercase tracking-widest text-xs font-bold">
              Visual Portfolio
            </span>

            <h2 className="font-display font-bold text-3xl sm:text-5xl mt-3 mb-8">
              Project Gallery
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

        {/* Related Projects */}
        {relatedProjects.length > 0 && (
          <section className="border-t border-[#EAE5DC] py-14 sm:py-20">
            <span className="text-[var(--color-terracotta)] uppercase tracking-widest text-xs font-bold">
              Explore More
            </span>

            <h2 className="font-display font-bold text-3xl sm:text-5xl mt-3 mb-8">
              Related Projects
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {relatedProjects.map((item) => (
                <Link
                  key={item.id}
                  href={`/projects/${item.slug}`}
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

      {/* Gallery Lightbox */}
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
