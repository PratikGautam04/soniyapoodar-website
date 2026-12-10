export interface Project {
  id: string;
  slug: string;
  title: string;
  category: string;
  categoryLabel?: string;
  location?: string;
  area?: string;
  year?: string;
  image: string;
  imageAlt?: string;
  gallery: string[];
  tagline?: string;
  description?: string;
  highlights: string[];
  materials: string[];
  scope?: string;
  award?: string;
  videoUrl?: string;
  projectLink?: string;

  // Additional dynamic ECOM metadata
  additionalSections?: {
    sectionName: string;
    fields: {
      label: string;
      value: string;
    }[];
  }[];
}