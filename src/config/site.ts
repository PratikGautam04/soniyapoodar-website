
/**
 * Website-level configuration.
 */
export const SITE_CONFIG = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "",

  defaultTitle: "Soniya Potdarr Design Studio",

  metadataKeys: {
    home: process.env.METADATA_HOME_KEY || "home",
  },

  projectRoutePrefix: "/projects",
} as const;
