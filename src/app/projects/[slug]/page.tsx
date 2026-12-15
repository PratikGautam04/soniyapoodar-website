
import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { SITE_CONFIG } from "@/config/site";
import { PROJECTS } from "@/data/portfolio";
import { ProjectDetail } from "@/components/ProjectDetail";

import type { Project } from "@/types/project";
import type { WebTemplate } from "@/types/metadata";

import {
  fetchAllTemplates,
  getSection,
  getFieldValue,
  generateSlug,
} from "@/utils/metadata";

interface ProjectPageProps {
  params: Promise<{
    slug: string;
  }>;
}

// Convert an ECOM Admin template into a Project object.
function mapTemplateToProject(
  template: WebTemplate
): Project | null {
  const info = getSection(template.metadataValues, "project_info");
  const gallerySection = getSection(
    template.metadataValues,
    "project_gallery"
  );

  const title = getFieldValue(info, "title");

  if (!title) return null;

  // Read gallery images from the repeatable card field.
  const galleryField = gallerySection.find(
    (field) => field.keyName.toLowerCase() === "gallery_images"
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
      console.error(`Unable to read gallery images for ${title}`);
    }
  }

  return {
    id: String(template.id),
    slug: generateSlug(title),
    title,
    category: getFieldValue(info, "category"),
    categoryLabel: getFieldValue(info, "category"),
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
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;

  const templates = await fetchAllTemplates();
  const matchedTemplate = templates.find((template) => {
    const info = getSection(template.metadataValues, "project_info");
    if (info.length === 0) return false;

    const title = getFieldValue(info, "title");
    return Boolean(title && generateSlug(title) === slug);
  });

  const apiProject = matchedTemplate
    ? mapTemplateToProject(matchedTemplate)
    : null;
  const project =
    apiProject || PROJECTS.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  const seoSection = matchedTemplate
    ? getSection(matchedTemplate.metadataValues, "seo")
    : [];

  const title =
    getFieldValue(seoSection, "meta_title") ||
    `${project.title} | ${SITE_CONFIG.defaultTitle}`;
  const description =
    getFieldValue(seoSection, "meta_description") ||
    project.description ||
    project.tagline;
  const rawKeywords = getFieldValue(seoSection, "meta_keywords");
  const keywords = rawKeywords
    ? rawKeywords
        .split(",")
        .map((keyword) => keyword.trim())
        .filter(Boolean)
    : undefined;
  const ogImage = getFieldValue(seoSection, "og_image") || project.image;

  const projectPath = `${SITE_CONFIG.projectRoutePrefix}/${project.slug}`;

  return {
    title,
    ...(description ? { description } : {}),
    ...(keywords && keywords.length > 0 ? { keywords } : {}),

    alternates: {
      canonical: projectPath,
    },

    openGraph: {
      title,
      ...(description ? { description } : {}),
      url: projectPath,
      type: "article",
      ...(ogImage ? { images: [{ url: ogImage, alt: title }] } : {}),
    },

    twitter: {
      card: "summary_large_image",
      title,
      ...(description ? { description } : {}),
      ...(ogImage ? { images: [ogImage] } : {}),
    },
  };
}

export default async function ProjectPage({
  params,
}: ProjectPageProps) {
  const { slug } = await params;

  // Fetch all project templates from ECOM Admin.
  const templates = await fetchAllTemplates();

  // Select templates that contain project information.
  const projectTemplates = templates.filter(
    (template) =>
      getSection(template.metadataValues, "project_info").length > 0
  );

  // Convert templates into projects.
  const apiProjects = projectTemplates
    .map(mapTemplateToProject)
    .filter((project): project is Project => project !== null);

  // Find the requested project using its URL slug.
  const apiProject = apiProjects.find(
    (project) => project.slug === slug
  );

  // Use local projects only as a fallback.
  const project =
    apiProject || PROJECTS.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  // Find related projects from ECOM Admin when available.
  const availableProjects = apiProject ? apiProjects : PROJECTS;

  const relatedProjects = availableProjects
    .filter((item) => item.id !== project.id)
    .sort((a, b) => {
      const aSameCategory = a.category === project.category;
      const bSameCategory = b.category === project.category;

      if (aSameCategory && !bSameCategory) return -1;
      if (!aSameCategory && bSameCategory) return 1;

      return 0;
    })
    .slice(0, 3);

  return (
    <ProjectDetail
      project={project}
      relatedProjects={relatedProjects}
    />
  );
}
