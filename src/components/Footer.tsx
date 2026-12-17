
"use client";

import Link from "next/link";
import { ArrowUp, Instagram, Mail, Phone } from "lucide-react";

import type { MetadataValues } from "@/types/metadata";
import {
  getCardJsonData,
  getField,
  getFieldValue,
  getSection,
} from "@/utils/metadata";

interface FooterProps {
  metadata?: MetadataValues | null;
}

interface FooterLink {
  label?: string;
  link?: string;
}

interface FeaturedWork {
  title?: string;
}

interface StudioAddress {
  name?: string;
  address?: string;
}

const NAVIGATION_LINKS: FooterLink[] = [
  { label: "Home", link: "#home" },
  { label: "About Us", link: "#about" },
  { label: "Awards", link: "#accolades" },
  { label: "Projects", link: "#portfolio" },
  { label: "Services", link: "#services" },
];

const DEFAULT_FEATURED_WORKS: FeaturedWork[] = [
  { title: "BS Jirge Convention Auditorium (40,000 sq.ft.)" },
  { title: "Hotel Celestial Manor, Lucknow" },
  { title: "Bali Theme Tropical Luxury Villa" },
  { title: "JGMM University Central Library" },
  { title: "Upcoming Wellness Resort & Spa" },
  { title: "Handover Stage Penthouses & Duplexes" },
];

const DEFAULT_STUDIOS: StudioAddress[] = [
  {
    name: "Mumbai Studio:",
    address: "Dosti Shoppee Link Mall, Wadala East, Mumbai 400037",
  },
  {
    name: "Belgavi Studio:",
    address: "Shivabasava Nagar, Belgavi, Karnataka 590010",
  },
];

export function Footer({ metadata }: FooterProps) {
  const footerSection = getSection(metadata, "footer");

  // Dynamic brand description
  const description =
    getFieldValue(footerSection, "description") ||
    "Crafting landmark convention auditoriums, palatial hospitality sanctuaries, biophilic wellness retreats, and bespoke private residences across Mumbai, Belgavi, and Pan-India.";

  const featuredText =
    getFieldValue(footerSection, "featured_text") ||
    "Featuring SASH DESIGN Bespoke Luxury Art.";

  // Navigation remains static
  const navigationLinks = NAVIGATION_LINKS;

  // Featured Works
  const featuredWorksField = getField(
    footerSection,
    "featured_work_cards"
  );

  const featuredWorksTitle =
    featuredWorksField?.fieldLabel || "Featured Works";

  const metadataWorks = getCardJsonData(
    featuredWorksField
  ) as FeaturedWork[];

  const featuredWorks = metadataWorks.length
    ? metadataWorks
    : DEFAULT_FEATURED_WORKS;

  // Studio information
  const studioField = getField(
    footerSection,
    "studio_cards"
  );

  const studiosTitle =
    studioField?.fieldLabel || "Our Studios";

  const metadataStudios = getCardJsonData(
    studioField
  ) as StudioAddress[];

  const studioAddresses = metadataStudios.length
    ? metadataStudios
    : DEFAULT_STUDIOS;

  // Dynamic contact and social links
  const phone = getFieldValue(footerSection, "phone_number");
  const email = getFieldValue(footerSection, "email");
  const instagramUrl = getFieldValue(
    footerSection,
    "instagram_url"
  );

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="bg-[var(--color-dark-bg)] text-white border-t border-[#26231F] py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-[#292520]">

          {/* Brand Information */}
          <div className="md:col-span-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <img
                  src="/logo.png"
                  alt="Soniya Potdarr logo"
                  className="w-9 h-9 object-contain shrink-0 invert"
                />

                <span className="font-display tracking-[0.14em] text-2xl font-bold uppercase text-white">
                  Soniya Potdarr
                </span>
              </div>

              <span className="text-xs tracking-[0.25em] text-[var(--color-terracotta)] uppercase block mb-4 font-semibold">
                Architecture & Interior Studio
              </span>

              <p className="text-xs text-[#9E988D] leading-relaxed max-w-sm mb-6">
                {description}
              </p>
            </div>

            <div className="text-[11px] text-[#807A70]">
              {featuredText}
            </div>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-2">
            <h4 className="font-display text-xs uppercase tracking-widest text-white font-bold mb-4">
              Navigation
            </h4>

            <ul className="space-y-2.5 text-xs text-[#A8A296]">
              {navigationLinks.map((item, index) => (
                <li key={`${item.label || "link"}-${index}`}>
                  <Link
                    href={item.link || "/"}
                    className="hover:text-[var(--color-terracotta)] transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Featured Works */}
          <div className="md:col-span-3">
            <h4 className="font-display text-xs uppercase tracking-widest text-white font-bold mb-4">
              {featuredWorksTitle}
            </h4>

            <ul className="space-y-2.5 text-xs text-[#A8A296]">
              {featuredWorks.map((work, index) => (
                <li key={`${work.title || "work"}-${index}`}>
                  {work.title}
                </li>
              ))}
            </ul>
          </div>

          {/* Studio Addresses and Contact */}
          <div className="md:col-span-3">
            <h4 className="font-display text-xs uppercase tracking-widest text-white font-bold mb-4">
              {studiosTitle}
            </h4>

            <div className="space-y-4 text-xs text-[#A8A296]">
              {studioAddresses.map((studio, index) => (
                <div key={`${studio.name || "studio"}-${index}`}>
                  <strong className="text-white block font-medium">
                    {studio.name}
                  </strong>

                  <span className="text-[11px] leading-tight block">
                    {studio.address}
                  </span>
                </div>
              ))}

              <div className="pt-2 flex items-center gap-4 text-[#8C867A]">
                {phone && (
                  <a
                    href={`tel:${phone}`}
                    className="hover:text-[var(--color-terracotta)] transition-colors"
                    aria-label="Phone"
                  >
                    <Phone className="w-4 h-4" />
                  </a>
                )}

                {email && (
                  <a
                    href={`mailto:${email}`}
                    className="hover:text-[var(--color-terracotta)] transition-colors"
                    aria-label="Email"
                  >
                    <Mail className="w-4 h-4" />
                  </a>
                )}

                {instagramUrl && (
                  <a
                    href={instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[var(--color-terracotta)] transition-colors"
                    aria-label="Instagram"
                  >
                    <Instagram className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Copyright, Salesupp Logo and Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#807A70]">
          <div>
            © {new Date().getFullYear()} Soniya Potdarr Design Studio.
            All rights reserved.
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[#A8A296]">Managed by</span>

            <img
              src="/salesupp-logo.webp"
              alt="Salesupp"
              className="h-7 w-auto object-contain"
            />

            <button
              type="button"
              onClick={scrollToTop}
              className="flex items-center gap-1.5 text-[#C7C2B8] hover:text-[var(--color-terracotta)] transition-colors cursor-pointer"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
