import type { Metadata } from "next";
import {
  Outfit,
  Plus_Jakarta_Sans,
  Cormorant_Garamond,
} from "next/font/google";
import "./globals.css";

import { SITE_CONFIG } from "@/config/site";
import {
  fetchMetadataTemplate,
  getFieldValue,
  getSection,
} from "@/utils/metadata";
import { SiteShell } from "@/components/SiteShell";

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-outfit",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-jakarta",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
});

export async function generateMetadata(): Promise<Metadata> {
  const metadata = await fetchMetadataTemplate(SITE_CONFIG.metadataKeys.home);
  const seoSection = getSection(metadata, "seo");
  const title =getFieldValue(seoSection, "meta_title") || SITE_CONFIG.defaultTitle;
  const description = getFieldValue(seoSection, "meta_description");
  const ogTitle = getFieldValue(seoSection, "og_title") || title;
  const ogDescription =getFieldValue(seoSection, "og_description") || description;
  const ogImage = getFieldValue(seoSection, "og_image");
  const canonicalUrl = getFieldValue(seoSection, "canonical_url") || "/";

  return {
    ...(SITE_CONFIG.siteUrl
      ? { metadataBase: new URL(SITE_CONFIG.siteUrl) }
      : {}),

    title,

    ...(description ? { description } : {}),

    // Static favicon
    icons: {
      icon: "/logo.png",
    },

    alternates: {
      canonical: canonicalUrl,
    },

    openGraph: {
      title: ogTitle,
      ...(ogDescription ? { description: ogDescription } : {}),
      type: "website",
      ...(ogImage ? { images: [{ url: ogImage, alt: ogTitle }] } : {}),
    },

    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      ...(ogDescription ? { description: ogDescription } : {}),
      ...(ogImage ? { images: [ogImage] } : {}),
    },
  };
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const metadata = await fetchMetadataTemplate(SITE_CONFIG.metadataKeys.home);

  return (
    <html
      lang="en"
      className={`${outfit.variable} ${jakarta.variable} ${cormorant.variable} scroll-smooth`}
    >
      <body className="bg-[var(--color-canvas-ivory)] text-[var(--color-ink)] antialiased selection:bg-[var(--color-terracotta)] selection:text-white">
        <SiteShell metadata={metadata}>{children}</SiteShell>
      </body>
    </html>
  );
}
