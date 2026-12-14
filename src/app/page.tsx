import {
  fetchAllTemplates,
  getSection,
  getFieldValue,
  generateSlug,
} from "@/utils/metadata";

import type { Project } from "@/types/project";

import { Hero } from "@/components/Hero";
import { StatsCounter } from "@/components/StatsCounter";
import { AboutUsSection } from "@/components/AboutUsSection";
import { StudioDifference } from "@/components/StudioDifference";
import { ServicesSection } from "@/components/ServicesSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { ProjectShowcase } from "@/components/ProjectShowcase";
import { PartnersBanner } from "@/components/PartnersBanner";
import { AccoladesSection } from "@/components/AccoladesSection";
import { ContactSection } from "@/components/ContactSection";

export default async function HomePage() {
  // Fetch all metadata templates from ECOM Admin.
  const templates = await fetchAllTemplates();

  // Find the main website template using its Hero section.
  const websiteTemplate = templates.find(
    (template) => getSection(template.metadataValues, "hero").length > 0,
  );

  // Metadata for all main website sections.
  const metadata = websiteTemplate?.metadataValues ?? null;

  // Find individual project templates.
  const projectTemplates = templates.filter(
    (template) =>
      getSection(template.metadataValues, "project_info").length > 0,
  );

  // Convert ECOM Admin project templates into Project objects.
  const projects: Project[] = projectTemplates
    .map((template): Project | null => {
      const info = getSection(template.metadataValues, "project_info");

      const gallerySection = getSection(
        template.metadataValues,
        "project_gallery",
      );

      const title = getFieldValue(info, "title");

      if (!title) return null;

      const category = getFieldValue(info, "category");

      // Read project gallery images.
      const galleryField = gallerySection.find(
        (field) => field.keyName.toLowerCase() === "gallery_images",
      );

      let gallery: string[] = [];

      if (galleryField?.cardJson) {
        try {
          const cards =
            typeof galleryField.cardJson === "string"
              ? JSON.parse(galleryField.cardJson)
              : galleryField.cardJson;

          if (Array.isArray(cards)) {
            gallery = cards
              .map((card) => {
                const imageField = card.fields?.find(
                  (field: { keyName: string }) =>
                    field.keyName.toLowerCase() === "image",
                );

                return imageField?.response || "";
              })
              .filter(Boolean);
          }
        } catch {
          console.error(`Unable to read gallery images for ${title}`);
        }
      }

      return {
        id: String(template.id),
        slug: generateSlug(title),
        title,
        category,
        categoryLabel: category,
        location: getFieldValue(info, "location"),
        area: "",
        year: "",
        image: getFieldValue(info, "image"),
        imageAlt: getFieldValue(info, "image_alt") || title,
        gallery,
        tagline: getFieldValue(info, "tagline"),
        description: getFieldValue(info, "description"),
        highlights: [],
        materials: [],
        videoUrl: getFieldValue(gallerySection, "video_url"),
      };
    })
    .filter((project): project is Project => project !== null);

  // Find the template containing the Projects section.
  // Keep this separate from the main website metadata.
  const projectsTemplate =
    templates.find(
      (template) => getSection(template.metadataValues, "projects").length > 0,
    ) ?? projectTemplates[0];

  const projectsMetadata = projectsTemplate?.metadataValues ?? null;

  return (
    <>
      <Hero metadata={metadata} />
      <StatsCounter metadata={metadata} />
      <AboutUsSection metadata={metadata} />
      <StudioDifference metadata={metadata} />
      <ServicesSection metadata={metadata} />
      <TestimonialsSection metadata={metadata} />
      <ProjectShowcase metadata={projectsMetadata} projects={projects} />
      <PartnersBanner metadata={metadata} />
      <AccoladesSection metadata={metadata} />
      <ContactSection metadata={metadata} />
    </>
  );
}
