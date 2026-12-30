"use client";

import { useEffect, useState } from "react";
import {
  Phone,
  Mail,
  Send,
  CheckCircle2,
  MessageSquare,
  Instagram,
  Linkedin,
  Youtube,
} from "lucide-react";

import type { MetadataValues } from "@/types/metadata";
import {
  getCardJsonData,
  getField,
  getFieldValue,
  getSection,
} from "@/utils/metadata";
import { ScrollReveal } from "./ScrollReveal";

interface ContactSectionProps {
  metadata?: MetadataValues | null;
  initialData?: {
    projectType?: string;
    area?: number;
    tier?: string;
  } | null;
}

interface ContactFormData {
  fullName: string;
  email: string;
  phone: string;
  city: string;
  projectType: string;
  estimatedArea: string;
  message: string;
}

interface Studio {
  title?: string;
  badge?: string;
  address?: string;
  phone?: string;
  email?: string;
  hours?: string;
}

interface ConsultationForm {
  title?: string;
  description?: string;
  full_name_label?: string;
  phone_label?: string;
  email_label?: string;
  city_label?: string;
  project_type_label?: string;
  project_typology_options?: string;
  area_label?: string;
  area_default_value?: string;
  message_label?: string;
  submit_button_label?: string;
  success_title?: string;
  success_message?: string;
  error_message?: string;
  reset_button_label?: string;
}

interface DirectAtelier {
  badge?: string;
  title?: string;
  description?: string;
  hotline_label?: string;
  hotline_number?: string;
  call_button_label?: string;
  whatsapp_label?: string;
  whatsapp_number?: string;
  chat_button_label?: string;
  whatsapp_message?: string;
}

interface SocialLink {
  account_name?: string;
  url?: string;
}

interface OfficialPortals {
  title?: string;
  instagram_url?: string;
  linkedin_url?: string;
  youtube_url?: string;
}

const DEFAULT_PROJECT_TYPES = [
  "Luxury Residence / Villa",
  "Boutique Hotel & Banquet",
  "Auditorium & Convention Hall",
  "University Library / Institutional",
  "Wellness Spa & Resort",
  "SASH Bespoke Art & Mandir",
];

const DEFAULT_FLAGSHIP: Studio = {
  title: "Mumbai Design Studio",
  badge: "Flagship Studio",
  address:
    "Shop No. 6, 2nd Floor, Dosti Shoppee Link Mall, Wadala East, Mumbai, Maharashtra 400037",
  phone: "+91 9819153480",
  email: "soniyapotdarr@gmail.com",
  hours: "Mon – Sat: 10:00 AM – 7:30 PM",
};

const DEFAULT_REGIONAL: Studio = {
  title: "Belgavi Regional Studio",
  badge: "Regional Headquarters",
  address:
    "Shri Venkatesh Nivas, Plot No. 150, 1st Floor, 2nd Sector, Shivabasava Nagar, Belgavi, Karnataka 590010",
  phone: "+91 9819153480",
  email: "soniyapotdarr@gmail.com",
  hours: "Mon – Sat: 10:00 AM – 7:00 PM",
};

const DEFAULT_CONSULTATION: ConsultationForm = {
  title: "Book a Private Consultation",
  description:
    "Discuss architectural feasibility, space planning, and turnkey execution directly with our studio leadership.",
  full_name_label: "Full Name *",
  phone_label: "Phone Number *",
  email_label: "Email Address",
  city_label: "Project Location / City",
  project_type_label: "Project Typology",
  area_label: "Approximate Area",
  area_default_value: "3,500 – 10,000 sq. ft.",
  message_label: "Project Vision & Special Requirements",
  submit_button_label: "Transmit Consultation Request",
  success_title: "Inquiry Dispatched to Soniya Potdarr Studio",
  success_message:
    "Thank you. A senior associate will review your requirements and reach out within 24 business hours to schedule your consultation session.",
  error_message: "Please enter your name and phone number.",
  reset_button_label: "Send Another Inquiry",
};

const DEFAULT_DIRECT: DirectAtelier = {
  badge: "Direct Atelier Access",
  title: "Immediate Architectural Coordination",
  description:
    "For developers, hoteliers, and institutional trustees requiring expedited NDA execution or master site walkthroughs:",
  hotline_label: "Studio Direct Hotline",
  hotline_number: "+91 9819153480",
  call_button_label: "Call",
  whatsapp_label: "WhatsApp Atelier",
  whatsapp_number: "+91 9819153480",
  chat_button_label: "Chat",
  whatsapp_message:
    "Hello Soniya Potdarr Design Studio, I would like to discuss an architectural project.",
};

const DEFAULT_PORTALS: OfficialPortals = {
  title: "Official Digital Portals",
};

type SocialPlatform = "instagram" | "linkedin" | "youtube";

interface SocialProfile {
  url: string;
  label: string;
}

/**
 * Accepts a full URL, a www URL, an @handle, or a plain username.
 * - Full URLs are displayed as @handle, but the original URL is used on click.
 * - @handles are displayed with @.
 * - Plain usernames are displayed without @.
 */
const getSocialProfile = (
  value: string | undefined,
  platform: SocialPlatform,
): SocialProfile => {
  const input = value?.trim() || "";

  if (!input) return { url: "", label: "" };

  const domains: Record<SocialPlatform, string[]> = {
    instagram: ["instagram.com", "www.instagram.com"],
    linkedin: ["linkedin.com", "www.linkedin.com", "in.linkedin.com"],
    youtube: ["youtube.com", "www.youtube.com", "youtu.be"],
  };

  const looksLikeUrl =
    /^(https?:\/\/|www\.)/i.test(input) ||
    /^(instagram\.com|linkedin\.com|in\.linkedin\.com|youtube\.com|youtu\.be)\//i.test(
      input,
    );

  if (looksLikeUrl) {
    try {
      // Add https only when the client enters a URL without a protocol.
      const normalizedUrl = /^https?:\/\//i.test(input)
        ? input
        : `https://${input}`;
      const parsedUrl = new URL(normalizedUrl);
      const hostname = parsedUrl.hostname.toLowerCase();

      if (!domains[platform].includes(hostname)) {
        return { url: "", label: input };
      }

      const segments = parsedUrl.pathname.split("/").filter(Boolean);
      let handle = "";

      if (platform === "instagram") {
        handle = segments[0] || "";
      } else if (platform === "linkedin") {
        const profileIndex = segments.findIndex((segment) =>
          ["in", "company", "school"].includes(segment.toLowerCase()),
        );
        handle = profileIndex >= 0 ? segments[profileIndex + 1] || "" : "";
      } else {
        if (segments[0]?.startsWith("@")) {
          handle = segments[0].slice(1);
        } else if (
          ["channel", "c", "user"].includes(segments[0]?.toLowerCase())
        ) {
          handle = segments[1] || "";
        }
      }

      // Show a recognizable account handle for full profile URLs.
      const label = handle ? `@${decodeURIComponent(handle)}` : input;

      // Preserve http:// or https:// exactly as supplied for the click target.
      return { url: normalizedUrl, label };
    } catch {
      return { url: "", label: input };
    }
  }

  // @username stays @username; a plain username stays without @.
  const hasAtPrefix = input.startsWith("@");
  const username = hasAtPrefix ? input.slice(1) : input;

  if (!/^[A-Za-z0-9._-]+$/.test(username)) {
    return { url: "", label: input };
  }

  const profileUrls: Record<SocialPlatform, string> = {
    instagram: `https://www.instagram.com/${username}/`,
    linkedin: `https://www.linkedin.com/in/${username}/`,
    youtube: `https://www.youtube.com/@${username}`,
  };

  return {
    url: profileUrls[platform],
    label: input,
  };
};

export function ContactSection({ metadata, initialData }: ContactSectionProps) {
  const section = getSection(metadata, "contact");

  // Read the first card from each separate metadata card field.
  const getMetadataCard = <T,>(key: string): Partial<T> => {
    const cards = getCardJsonData(getField(section, key)) as T[];
    return cards[0] || {};
  };

  const flagshipMetadata = getMetadataCard<Studio>("flagship_studio");
  const regionalMetadata = getMetadataCard<Studio>("regional_headquarters");
  const consultationMetadata =
    getMetadataCard<ConsultationForm>("consultation_form");
  const directMetadata = getMetadataCard<DirectAtelier>("direct_atelier");
  const portalsMetadata = getMetadataCard<OfficialPortals>("official_portals");

  const flagship = { ...DEFAULT_FLAGSHIP, ...flagshipMetadata };
  const regional = { ...DEFAULT_REGIONAL, ...regionalMetadata };
  const form = { ...DEFAULT_CONSULTATION, ...consultationMetadata };
  const direct = { ...DEFAULT_DIRECT, ...directMetadata };
  const portals = { ...DEFAULT_PORTALS, ...portalsMetadata };

  // Read dropdown options from the consultation card metadata.
  // Expected value: a JSON array of option strings.
  // Read project typology options from metadata.
  const projectTypeOptions = (() => {
    const value = form.project_typology_options;

    if (value?.trim()) {
      // First support JSON array values.
      try {
        const parsed = JSON.parse(value);

        if (Array.isArray(parsed)) {
          const options = parsed
            .filter((item): item is string => typeof item === "string")
            .map((item) => item.trim())
            .filter(Boolean);

          if (options.length > 0) {
            return [...new Set(options)];
          }
        }
      } catch {
        // Also support comma-separated values.
        const options = value
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean);

        if (options.length > 0) {
          return [...new Set(options)];
        }
      }
    }

    // Support repeatable Card metadata with option_label.
    const optionCards = getCardJsonData(
      getField(section, "project_typology_options"),
    );

    const cardOptions = optionCards
      .map((card) => String(card.option_label || "").trim())
      .filter(Boolean);

    return cardOptions.length > 0
      ? [...new Set(cardOptions)]
      : DEFAULT_PROJECT_TYPES;
  })();

  const firstProjectType = projectTypeOptions.includes(
    initialData?.projectType || "",
  )
    ? initialData?.projectType || projectTypeOptions[0]
    : projectTypeOptions[0];

  const [formData, setFormData] = useState<ContactFormData>({
    fullName: "",
    email: "",
    phone: "",
    city: "",
    projectType: firstProjectType,
    estimatedArea: initialData?.area
      ? `${initialData.area.toLocaleString("en-IN")} sq. ft.`
      : form.area_default_value || DEFAULT_CONSULTATION.area_default_value!,
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState("");

  useEffect(() => {
    setFormData((previous) => ({
      ...previous,
      projectType: initialData?.projectType || previous.projectType,
      estimatedArea: initialData?.area
        ? `${initialData.area.toLocaleString("en-IN")} sq. ft.`
        : previous.estimatedArea,
    }));
  }, [initialData?.projectType, initialData?.area]);

  // Three normal section metadata fields.
  const eyebrow =
    getFieldValue(section, "eyebrow") || "Studio Presence & Inquiries";

  const heading =
    getFieldValue(section, "heading") || "Initiate a Conversation";

  const description =
    getFieldValue(section, "description") ||
    "Offices located in Mumbai and Belgavi. Undertaking landmark turnkey architectural and interior commissions across India.";

  const headingWords = heading.trim().split(/\s+/);
  const headingFirst = headingWords.slice(0, 2).join(" ");
  const headingSecond = headingWords.slice(2).join(" ");

  const updateFormField = (field: keyof ContactFormData, value: string) => {
    setFormData((previous) => ({ ...previous, [field]: value }));

    if (formError) setFormError("");
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!formData.fullName.trim() || !formData.phone.trim()) {
      setFormError(form.error_message || DEFAULT_CONSULTATION.error_message!);
      return;
    }

    setFormError("");
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setFormError("");

    setFormData({
      fullName: "",
      email: "",
      phone: "",
      city: "",
      projectType: firstProjectType,
      estimatedArea: initialData?.area
        ? `${initialData.area.toLocaleString("en-IN")} sq. ft.`
        : form.area_default_value || DEFAULT_CONSULTATION.area_default_value!,
      message: "",
    });
  };

  const cleanPhoneNumber = (number: string) => number.replace(/\D/g, "");

  const whatsappMessage =
    direct.whatsapp_message || DEFAULT_DIRECT.whatsapp_message!;

  // Platform names and icons are fixed; account values come from metadata.
  // Display full URLs as @handles, preserve @username, and keep plain names plain.
  const instagram = getSocialProfile(portals.instagram_url, "instagram");
  const linkedin = getSocialProfile(portals.linkedin_url, "linkedin");
  const youtube = getSocialProfile(portals.youtube_url, "youtube");

  // Always render all three platforms, even before URLs are added in metadata.

  const socialLinks = [
    {
      label: "Instagram",
      url: "https://www.instagram.com/soniyapotdarrofficial/",
      icon: Instagram,
    },
    {
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/soniyapotdarr/",
      icon: Linkedin,
    },
    {
      label: "YouTube",
      url: "https://www.youtube.com/@soniyapotdarofficial",
      icon: Youtube,
    },
  ];

  return (
    <section
      id="contact"
      className="py-24 bg-[var(--color-canvas-ivory)] text-[#1C1A17] border-t border-[#EAE5DC]"
    >
      <div id="studios" className="max-w-7xl mx-auto px-6">
        <ScrollReveal direction="up" distance={30} duration={750}>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold tracking-widest text-[var(--color-terracotta)] uppercase mb-4">
                <span className="w-8 h-[2px] bg-[var(--color-terracotta)]" />
                <span>{eyebrow}</span>
              </div>

              <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#1C1A17] tracking-tight">
                {headingSecond ? (
                  <>
                    {headingFirst}
                    <br />
                    <span className="font-light text-[#575249]">
                      {headingSecond}
                    </span>
                  </>
                ) : (
                  heading
                )}
              </h2>
            </div>

            <p className="text-sm text-[#5C564B] max-w-md leading-relaxed">
              {description}
            </p>
          </div>
        </ScrollReveal>

        {/* Flagship Studio and Regional Headquarters */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {[flagship, regional].map((studio, index) => (
            <ScrollReveal
              key={`${studio.title || "studio"}-${index}`}
              direction="up"
              distance={35}
              duration={750}
              delay={index * 150}
            >
              <div className="p-8 bg-white border border-[#EAE5DC] rounded-3xl shadow-sm flex flex-col justify-between hover:shadow-md transition-shadow h-full">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-bold uppercase tracking-widest text-[var(--color-terracotta)]">
                      {studio.badge}
                    </span>

                    <span className="text-xs text-[#8C867A]">
                      {studio.hours}
                    </span>
                  </div>

                  <h3 className="font-display text-2xl font-bold text-[#1C1A17] mb-3">
                    {studio.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-[#5C564B] leading-relaxed mb-6">
                    {studio.address}
                  </p>
                </div>

                <div className="space-y-2 pt-4 border-t border-[#F2EEE6] text-xs">
                  {studio.phone && (
                    <a
                      href={`tel:${cleanPhoneNumber(studio.phone)}`}
                      className="flex items-center gap-2 text-[#4A453C] hover:text-[var(--color-terracotta)] transition-colors font-medium"
                    >
                      <Phone className="w-3.5 h-3.5 text-[var(--color-terracotta)]" />
                      <span>{studio.phone}</span>
                    </a>
                  )}

                  {studio.email && (
                    <a
                      href={`mailto:${studio.email}`}
                      className="flex items-center gap-2 text-[#4A453C] hover:text-[var(--color-terracotta)] transition-colors font-medium"
                    >
                      <Mail className="w-3.5 h-3.5 text-[var(--color-terracotta)]" />
                      <span>{studio.email}</span>
                    </a>
                  )}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Book a Private Consultation */}
          <div className="lg:col-span-7">
            <ScrollReveal
              direction="up"
              distance={35}
              duration={800}
              delay={100}
            >
              <div className="bg-white border border-[#EAE5DC] p-8 sm:p-10 rounded-3xl shadow-sm">
                <h3 className="font-display text-2xl font-bold text-[#1C1A17] mb-2">
                  {form.title}
                </h3>

                <p className="text-xs text-[#8C867A] mb-8">
                  {form.description}
                </p>

                {submitted ? (
                  <div className="p-8 bg-[#FAF8F5] border border-[var(--color-terracotta)]/40 rounded-2xl text-center space-y-4">
                    <CheckCircle2 className="w-12 h-12 text-[var(--color-terracotta)] mx-auto" />

                    <h4 className="font-display text-xl font-bold text-[#1C1A17]">
                      {form.success_title}
                    </h4>

                    <p className="text-xs text-[#5C564B] leading-relaxed max-w-md mx-auto">
                      Thank you,{" "}
                      <strong className="text-[#1C1A17]">
                        {formData.fullName}
                      </strong>
                      .{" "}
                      {(
                        form.success_message ||
                        DEFAULT_CONSULTATION.success_message!
                      ).replace(/^Thank you[.!]?\s*/i, "")}
                    </p>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="mt-4 px-6 py-2.5 text-xs font-semibold uppercase tracking-wider bg-[#1C1A17] text-white rounded-full cursor-pointer hover:bg-[var(--color-terracotta)]"
                    >
                      {form.reset_button_label}
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5 text-xs">
                    {formError && (
                      <p
                        role="alert"
                        className="text-xs text-red-600 font-medium"
                      >
                        {formError}
                      </p>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block uppercase tracking-wider text-[#696356] mb-2 font-medium">
                          {form.full_name_label}
                        </label>

                        <input
                          type="text"
                          required
                          placeholder="e.g. Adv. Rajesh Kulkarni"
                          value={formData.fullName}
                          onChange={(event) =>
                            updateFormField("fullName", event.target.value)
                          }
                          className="w-full px-4 py-3 bg-[#FAF8F5] border border-[#E2DDD3] focus:border-[var(--color-terracotta)] rounded-xl text-[#1C1A17] outline-none"
                        />
                      </div>

                      <div>
                        <label className="block uppercase tracking-wider text-[#696356] mb-2 font-medium">
                          {form.phone_label}
                        </label>

                        <input
                          type="tel"
                          required
                          placeholder="+91 98XXX XXXXX"
                          value={formData.phone}
                          onChange={(event) =>
                            updateFormField("phone", event.target.value)
                          }
                          className="w-full px-4 py-3 bg-[#FAF8F5] border border-[#E2DDD3] focus:border-[var(--color-terracotta)] rounded-xl text-[#1C1A17] outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block uppercase tracking-wider text-[#696356] mb-2 font-medium">
                          {form.email_label}
                        </label>

                        <input
                          type="email"
                          placeholder="patron@domain.com"
                          value={formData.email}
                          onChange={(event) =>
                            updateFormField("email", event.target.value)
                          }
                          className="w-full px-4 py-3 bg-[#FAF8F5] border border-[#E2DDD3] focus:border-[var(--color-terracotta)] rounded-xl text-[#1C1A17] outline-none"
                        />
                      </div>

                      <div>
                        <label className="block uppercase tracking-wider text-[#696356] mb-2 font-medium">
                          {form.city_label}
                        </label>

                        <input
                          type="text"
                          placeholder="Mumbai, Belgavi, Lucknow, etc."
                          value={formData.city}
                          onChange={(event) =>
                            updateFormField("city", event.target.value)
                          }
                          className="w-full px-4 py-3 bg-[#FAF8F5] border border-[#E2DDD3] focus:border-[var(--color-terracotta)] rounded-xl text-[#1C1A17] outline-none"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block uppercase tracking-wider text-[#696356] mb-2 font-medium">
                          {form.project_type_label}
                        </label>

                        <select
                          value={formData.projectType}
                          onChange={(event) =>
                            updateFormField("projectType", event.target.value)
                          }
                          className="w-full px-4 py-3 bg-[#FAF8F5] border border-[#E2DDD3] focus:border-[var(--color-terracotta)] rounded-xl text-[#1C1A17] outline-none"
                        >
                          {projectTypeOptions.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block uppercase tracking-wider text-[#696356] mb-2 font-medium">
                          {form.area_label}
                        </label>

                        <input
                          type="text"
                          placeholder="e.g. 8,000 sq. ft."
                          value={formData.estimatedArea}
                          onChange={(event) =>
                            updateFormField("estimatedArea", event.target.value)
                          }
                          className="w-full px-4 py-3 bg-[#FAF8F5] border border-[#E2DDD3] focus:border-[var(--color-terracotta)] rounded-xl text-[#1C1A17] outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block uppercase tracking-wider text-[#696356] mb-2 font-medium">
                        {form.message_label}
                      </label>

                      <textarea
                        rows={4}
                        placeholder="Briefly describe your spatial objectives, design preferences, and timeline..."
                        value={formData.message}
                        onChange={(event) =>
                          updateFormField("message", event.target.value)
                        }
                        className="w-full px-4 py-3 bg-[#FAF8F5] border border-[#E2DDD3] focus:border-[var(--color-terracotta)] rounded-xl text-[#1C1A17] outline-none resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-4 bg-[#1C1A17] hover:bg-[var(--color-terracotta)] text-white text-xs font-semibold tracking-widest uppercase rounded-full flex items-center justify-center gap-2 cursor-pointer transition-colors shadow-md"
                    >
                      <Send className="w-4 h-4" />
                      <span>{form.submit_button_label}</span>
                    </button>
                  </form>
                )}
              </div>
            </ScrollReveal>
          </div>

          {/* Direct Atelier Access and Official Digital Portals */}
          <div className="lg:col-span-5">
            <ScrollReveal
              direction="up"
              distance={35}
              duration={800}
              delay={200}
            >
              <div className="space-y-6">
                <div className="bg-white border border-[#EAE5DC] p-8 rounded-3xl shadow-sm">
                  <span className="text-xs font-semibold tracking-widest uppercase text-[var(--color-terracotta)] block mb-2">
                    {direct.badge}
                  </span>

                  <h4 className="font-display text-xl font-bold text-[#1C1A17] mb-3">
                    {direct.title}
                  </h4>

                  <p className="text-xs text-[#5C564B] leading-relaxed mb-6">
                    {direct.description}
                  </p>

                  <div className="space-y-4 text-xs">
                    <div className="p-4 bg-[#FAF8F5] border border-[#EAE5DC] rounded-xl flex items-center justify-between">
                      <div>
                        <span className="text-[#8C867A] block font-medium">
                          {direct.hotline_label}
                        </span>

                        <span className="font-bold text-[#1C1A17] text-sm">
                          {direct.hotline_number}
                        </span>
                      </div>

                      <a
                        href={`tel:${cleanPhoneNumber(direct.hotline_number || "")}`}
                        className="px-4 py-2 bg-[#1C1A17] hover:bg-[var(--color-terracotta)] text-white text-[11px] uppercase tracking-wider rounded-full font-semibold transition-colors"
                      >
                        {direct.call_button_label}
                      </a>
                    </div>

                    <div className="p-4 bg-[#FAF8F5] border border-[#EAE5DC] rounded-xl flex items-center justify-between">
                      <div>
                        <span className="text-[#8C867A] block font-medium">
                          {direct.whatsapp_label}
                        </span>

                        <span className="font-bold text-[#1C1A17] text-sm">
                          {direct.whatsapp_number}
                        </span>
                      </div>

                      <a
                        href={`https://wa.me/${cleanPhoneNumber(direct.whatsapp_number || "")}?text=${encodeURIComponent(whatsappMessage)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] uppercase tracking-wider rounded-full font-semibold flex items-center gap-1.5 transition-colors"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>{direct.chat_button_label}</span>
                      </a>
                    </div>
                  </div>
                </div>
                {/* Official Digital Portals */}
                <div className="bg-white border border-[#EAE5DC] p-8 rounded-3xl shadow-sm">
                  <span className="text-xs font-semibold tracking-widest uppercase text-[var(--color-terracotta)] block mb-4">
                    {portals.title}
                  </span>

                  <div className="space-y-3 text-xs text-[#38342D]">
                    {[
                      {
                        label: "Instagram",
                        url: "https://www.instagram.com/soniyapotdarrofficial/",
                        icon: Instagram,
                      },
                      {
                        label: "LinkedIn",
                        url: "https://www.linkedin.com/in/soniyapotdarr/",
                        icon: Linkedin,
                      },
                      {
                        label: "YouTube",
                        url: "https://www.youtube.com/@soniyapotdarofficial",
                        icon: Youtube,
                      },
                    ].map((social) => {
                      const Icon = social.icon;

                      return (
                        <a
                          key={social.label}
                          href={social.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          title={`Visit ${social.label} profile`}
                          className="flex items-center gap-3 p-3 bg-[#FAF8F5] rounded-xl border border-[#EFEBE3] font-medium hover:text-[var(--color-terracotta)] transition-colors"
                        >
                          <Icon className="w-4 h-4 text-[var(--color-terracotta)] shrink-0" />

                          <span className="min-w-0 flex-1 break-all underline underline-offset-2">
                            {social.url}
                          </span>
                        </a>
                      );
                    })}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
