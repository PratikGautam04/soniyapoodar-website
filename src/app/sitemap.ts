
import type { MetadataRoute } from "next";

import { SITE_CONFIG } from "@/config/site";
import {
  fetchAllTemplates,
  generateSlug,
  getFieldValue,
  getSection,
} from "@/utils/metadata";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = SITE_CONFIG.siteUrl.replace(/\/+$/, "");
  const urls = new Set<string>();

  // Homepage
  urls.add(`${baseUrl}/`);

  try {
    const templates = await fetchAllTemplates();

    // Dynamic project URLs
    templates.forEach((template) => {
      const info = getSection(template.metadataValues, "project_info");
      const title = getFieldValue(info, "title");

      if (!title) return;

      const slug = generateSlug(title);

      if (slug) {
        urls.add(
          `${baseUrl}${SITE_CONFIG.projectRoutePrefix}/${slug}`
        );
      }
    });
  } catch (error) {
    console.error("Sitemap generation failed:", error);
  }

  return Array.from(urls).map((url, index) => ({
    url,
    changeFrequency: index === 0 ? "weekly" : "monthly",
    priority: index === 0 ? 1 : 0.8,
  }));
}
