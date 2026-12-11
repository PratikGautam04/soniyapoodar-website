
import { SITE_CONFIG } from "@/config/site";
import {
  fetchAllTemplates,
  fetchMetadataTemplate,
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
  // Fetch all templates from ECOM Admin.
  const templates = await fetchAllTemplates();

  // Fetch the homepage template if it exists.
  const homeTemplate = templates.find(
    (template) =>
      template.metadataKey?.toLowerCase() ===
      SITE_CONFIG.metadataKeys.home.toLowerCase()
  );

  // Use homepage metadata when available.
  const metadata =
    homeTemplate?.metadataValues ??
    (await fetchMetadataTemplate(SITE_CONFIG.metadataKeys.home));

  // Project templates are individual templates.
  const projectTemplates = templates.filter((template) =>
    getSection(template.metadataValues, "project_info").length > 0
  );

  // Convert project templates into the Project format.
  const projects: Project[] = projectTemplates
  .map((template): Project | null => {
      const info = getSection(template.metadataValues, "project_info");
      const gallerySection = getSection(
        template.metadataValues,
        "project_gallery"
      );

      const title = getFieldValue(info, "title");

      if (!title) return null;

      const category = getFieldValue(info, "category");
      const slug = generateSlug(title);

      const galleryField = gallerySection.find(
        (field) =>
          field.keyName.toLowerCase() === "gallery_images"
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
                    field.keyName.toLowerCase() === "image"
                );

                return imageField?.response || "";
              })
              .filter(Boolean);
          }
        } catch {
          console.error(
            `Unable to read gallery images for ${title}`
          );
        }
      }

      const videoUrl = getFieldValue(
        gallerySection,
        "video_url"
      );

      return {
        id: String(template.id),
        slug,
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
        videoUrl,
      };
    })
    .filter((project): project is Project => project !== null);

  // Use the first project template's Projects section as homepage
  // Projects heading metadata when a separate home template is absent.
  const projectsMetadata =
    metadata ??
    (projectTemplates.length > 0
      ? projectTemplates[0].metadataValues
      : null);

  return (
    <>
      <Hero metadata={metadata} />
      <StatsCounter metadata={metadata} />
      <AboutUsSection metadata={metadata} />
      <StudioDifference metadata={metadata} />
      <ServicesSection metadata={metadata} />
      <TestimonialsSection metadata={metadata} />

      <ProjectShowcase
        metadata={projectsMetadata}
        projects={projects}
      />

      <PartnersBanner metadata={metadata} />
      <AccoladesSection metadata={metadata} />
      <ContactSection metadata={metadata} />
    </>
  );
}
