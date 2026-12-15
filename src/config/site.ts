
/**
 * Website-level configuration.
 */
export const SITE_CONFIG = {
  siteUrl:process.env.NEXT_PUBLIC_SITE_URL || "https://www.your-actual-domain.com",
 defaultTitle: "Soniya Potdarr Design Studio",

  metadataKeys: {
    home:
      process.env.METADATA_HOME_KEY ||
      "Soniya Poodar Website",
  },

  projectRoutePrefix: "/projects",
} as const;
