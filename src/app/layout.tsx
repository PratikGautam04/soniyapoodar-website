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
  const heroSection = getSection(metadata, "hero");

  const title =
    getFieldValue(seoSection, "meta_title") || SITE_CONFIG.defaultTitle;
  const description =
    getFieldValue(seoSection, "meta_description") ||
    getFieldValue(heroSection, "description") ||
    "We don't just build structures; we curate atmospheres. Organic forms meeting brutalist precision and contemporary Indian luxury.";
  const rawKeywords = getFieldValue(seoSection, "meta_keywords");
  const keywords = rawKeywords
    ? rawKeywords
        .split(",")
        .map((keyword) => keyword.trim())
        .filter(Boolean)
    : undefined;
  const ogImage = getFieldValue(seoSection, "og_image");

  const siteUrl = SITE_CONFIG.siteUrl.replace(/\/+$/, "");

  return {
    ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),

    title,
    description,
    ...(keywords && keywords.length > 0 ? { keywords } : {}),

    // Static favicon
    icons: {
      icon: "/logo.png",
    },

    alternates: {
      canonical: "/",
    },

    openGraph: {
      title,
      description,
      url: "/",
      type: "website",
      ...(ogImage ? { images: [{ url: ogImage, alt: title }] } : {}),
    },

    twitter: {
      card: "summary_large_image",
      title,
      description,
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
