
"use client";

import { useEffect, useState } from "react";
import {
  Phone,
  Mail,
  Send,
  CheckCircle2,
  MessageSquare,
  Instagram,
  Globe,
  Sparkles,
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

interface ProjectTypeOption {
  option_label?: string;
}

interface Studio {
  city?: string;
  title?: string;
  badge?: string;
  address?: string;
  phone?: string;
  email?: string;
  hours?: string;
}

interface SocialLink {
  label?: string;
  url?: string;
  icon_image?: string;
  icon_alt?: string;
}

const DEFAULT_PROJECT_TYPES: ProjectTypeOption[] = [
  { option_label: "Luxury Residence / Villa" },
  { option_label: "Boutique Hotel & Banquet" },
  { option_label: "Auditorium & Convention Hall" },
  { option_label: "University Library / Institutional" },
  { option_label: "Wellness Spa & Resort" },
  { option_label: "SASH Bespoke Art & Mandir" },
];

const DEFAULT_STUDIOS: Studio[] = [
  {
    city: "Mumbai",
    title: "Mumbai Design Studio",
    badge: "Flagship Studio",
    address:
      "Shop No. 6, 2nd Floor, Dosti Shoppee Link Mall, Wadala East, Mumbai, Maharashtra 400037",
    phone: "+91 9819153480",
    email: "soniyapotdarr@gmail.com",
    hours: "Mon – Sat: 10:00 AM – 7:30 PM",
  },
  {
    city: "Belgavi",
    title: "Belgavi Regional Studio",
    badge: "Regional Headquarters",
    address:
      "Shri Venkatesh Nivas, Plot No. 150, 1st Floor, 2nd Sector, Shivabasava Nagar, Belgavi, Karnataka 590010",
    phone: "+91 9819153480",
    email: "soniyapotdarr@gmail.com",
    hours: "Mon – Sat: 10:00 AM – 7:00 PM",
  },
];

const DEFAULT_SOCIALS = [
  { label: "@soniya_potdarr", icon: "instagram" },
  { label: "@soniyapotdarrofficial", icon: "instagram" },
  { label: "@sashdesign (Bespoke Luxury Art)", icon: "sparkles" },
  { label: "www.soniyapotdarr.com", icon: "globe" },
];

export function ContactSection({
  metadata,
  initialData,
}: ContactSectionProps) {
  const section = getSection(metadata, "contact");

  // Metadata lists with original website fallback.
  const metadataProjectTypes = getCardJsonData(
    getField(section, "project_type_options"),
  ) as ProjectTypeOption[];

  const metadataStudios = getCardJsonData(
    getField(section, "studio_cards"),
  ) as Studio[];

  const metadataSocials = getCardJsonData(
    getField(section, "social_links"),
  ) as SocialLink[];

  const projectTypeOptions = metadataProjectTypes.length
    ? metadataProjectTypes
    : DEFAULT_PROJECT_TYPES;

  const studios = metadataStudios.length
    ? metadataStudios
    : DEFAULT_STUDIOS;

  const socials = metadataSocials.length ? metadataSocials : [];

  const firstProjectType =
    projectTypeOptions[0]?.option_label ||
    "Luxury Residence / Villa";

  const [formData, setFormData] = useState<ContactFormData>({
    fullName: "",
    email: "",
    phone: "",
    city: "",
    projectType: initialData?.projectType || firstProjectType,
    estimatedArea: initialData?.area
      ? `${initialData.area.toLocaleString("en-IN")} sq. ft.`
      : "3,500 – 10,000 sq. ft.",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState("");

  // Update the default project type if metadata loads later.
  useEffect(() => {
    if (initialData?.projectType) return;

    setFormData((prev) => ({
      ...prev,
      projectType:
        prev.projectType === "Luxury Residence / Villa"
          ? firstProjectType
          : prev.projectType,
    }));
  }, [firstProjectType, initialData?.projectType]);

  // Main section content.
  const eyebrow =
    getFieldValue(section, "eyebrow") ||
    "Studio Presence & Inquiries";

  const heading =
    getFieldValue(section, "heading") || "Initiate a";

  const headingSub =
    getFieldValue(section, "heading_sub") || "Conversation";

  const description =
    getFieldValue(section, "description") ||
    "Offices located in Mumbai and Belgavi. Undertaking landmark turnkey architectural and interior commissions across India.";

  // Form content.
  const formTitle =
    getFieldValue(section, "form_title") ||
    "Book a Private Consultation";

  const formSubtitle =
    getFieldValue(section, "form_subtitle") ||
    "Discuss architectural feasibility, space planning, and turnkey execution directly with our studio leadership.";

  const fullNameLabel =
    getFieldValue(section, "full_name_label") || "Full Name *";

  const fullNamePlaceholder =
    getFieldValue(section, "full_name_placeholder") ||
    "e.g. Adv. Rajesh Kulkarni";

  const phoneLabel =
    getFieldValue(section, "phone_label") || "Phone Number *";

  const phonePlaceholder =
    getFieldValue(section, "phone_placeholder") || "+91 98XXX XXXXX";

  const emailLabel =
    getFieldValue(section, "email_label") || "Email Address";

  const emailPlaceholder =
    getFieldValue(section, "email_placeholder") ||
    "patron@domain.com";

  const cityLabel =
    getFieldValue(section, "city_label") ||
    "Project Location / City";

  const cityPlaceholder =
    getFieldValue(section, "city_placeholder") ||
    "Mumbai, Belgavi, Lucknow, etc.";

  const projectTypeLabel =
    getFieldValue(section, "project_type_label") ||
    "Project Typology";

  const areaLabel =
    getFieldValue(section, "area_label") || "Approximate Area";

  const areaPlaceholder =
    getFieldValue(section, "area_placeholder") ||
    "e.g. 8,000 sq. ft.";

  const messageLabel =
    getFieldValue(section, "message_label") ||
    "Project Vision & Special Requirements";

  const messagePlaceholder =
    getFieldValue(section, "message_placeholder") ||
    "Briefly describe your spatial objectives, design preferences, and timeline...";

  const submitButtonLabel =
    getFieldValue(section, "submit_button_label") ||
    "Transmit Consultation Request";

  const successTitle =
    getFieldValue(section, "success_title") ||
    "Inquiry Dispatched to Soniya Potdarr Studio";

  const successMessage =
    getFieldValue(section, "success_message") ||
    "Thank you. A senior associate will review your requirements and reach out within 24 business hours to schedule your consultation session.";

  const errorMessage =
    getFieldValue(section, "error_message") ||
    "Please enter your name and phone number.";

  const resetButtonLabel =
    getFieldValue(section, "reset_button_label") ||
    "Send Another Inquiry";

  // Direct contact content.
  const directEyebrow =
    getFieldValue(section, "direct_eyebrow") ||
    "Direct Atelier Access";

  const directTitle =
    getFieldValue(section, "direct_title") ||
    "Immediate Architectural Coordination";

  const directSubtitle =
    getFieldValue(section, "direct_subtitle") ||
    "For developers, hoteliers, and institutional trustees requiring expedited NDA execution or master site walkthroughs:";

  const hotlineLabel =
    getFieldValue(section, "hotline_label") ||
    "Studio Direct Hotline";

  const hotlineNumber =
    getFieldValue(section, "hotline_number") || "+91 9819153480";

  const callButtonLabel =
    getFieldValue(section, "call_button_label") || "Call";

  const whatsappLabel =
    getFieldValue(section, "whatsapp_label") ||
    "WhatsApp Atelier";

  const whatsappNumber =
    getFieldValue(section, "whatsapp_number") || "+91 9819153480";

  const whatsappPrefillText =
    getFieldValue(section, "whatsapp_prefill_text") ||
    "Hello Soniya Potdarr Design Studio, I would like to discuss an architectural project.";

  const chatButtonLabel =
    getFieldValue(section, "chat_button_label") || "Chat";

  const socialsTitle =
    getFieldValue(section, "socials_title") ||
    "Official Digital Portals";

  const updateFormField = (
    field: keyof ContactFormData,
    value: string,
  ) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

    if (formError) {
      setFormError("");
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!formData.fullName.trim() || !formData.phone.trim()) {
      setFormError(errorMessage);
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
      estimatedArea: "3,500 – 10,000 sq. ft.",
      message: "",
    });
  };

  const cleanPhoneNumber = (number: string) =>
    number.replace(/\D/g, "");

  return (
    <section
      id="contact"
      className="py-24 bg-[var(--color-canvas-ivory)] text-[#1C1A17] border-t border-[#EAE5DC]"
    >
      <div id="studios" className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <ScrollReveal direction="up" distance={30} duration={750}>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold tracking-widest text-[var(--color-terracotta)] uppercase mb-4">
                <span className="w-8 h-[2px] bg-[var(--color-terracotta)]" />
                <span>{eyebrow}</span>
              </div>

              <h2 className="font-display text-4xl sm:text-5xl font-bold text-[#1C1A17] tracking-tight">
                {heading}
                <br />
                <span className="font-light text-[#575249]">
                  {headingSub}
                </span>
              </h2>
            </div>

            <p className="text-sm text-[#5C564B] max-w-md leading-relaxed">
              {description}
            </p>
          </div>
        </ScrollReveal>

        {/* Studio Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {studios.map((studio, index) => (
            <ScrollReveal
              key={(studio.city || studio.title || "studio") + index}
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
                      href={`tel:${studio.phone}`}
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
          {/* Contact Form */}
          <div className="lg:col-span-7">
            <ScrollReveal
              direction="up"
              distance={35}
              duration={800}
              delay={100}
            >
              <div className="bg-white border border-[#EAE5DC] p-8 sm:p-10 rounded-3xl shadow-sm">
                <h3 className="font-display text-2xl font-bold text-[#1C1A17] mb-2">
                  {formTitle}
                </h3>

                <p className="text-xs text-[#8C867A] mb-8">
                  {formSubtitle}
                </p>

                {submitted ? (
                  <div className="p-8 bg-[#FAF8F5] border border-[var(--color-terracotta)]/40 rounded-2xl text-center space-y-4">
                    <CheckCircle2 className="w-12 h-12 text-[var(--color-terracotta)] mx-auto" />

                    <h4 className="font-display text-xl font-bold text-[#1C1A17]">
                      {successTitle}
                    </h4>

                    <p className="text-xs text-[#5C564B] leading-relaxed max-w-md mx-auto">
                      Thank you,{" "}
                      <strong className="text-[#1C1A17]">
                        {formData.fullName}
                      </strong>
                      .{" "}
                      {successMessage.replace(/^Thank you[.!]?\s*/i, "")}
                    </p>

                    <button
                      type="button"
                      onClick={handleReset}
                      className="mt-4 px-6 py-2.5 text-xs font-semibold uppercase tracking-wider bg-[#1C1A17] text-white rounded-full cursor-pointer hover:bg-[var(--color-terracotta)]"
                    >
                      {resetButtonLabel}
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    className="space-y-5 text-xs"
                  >
                    {formError && (
                      <p
                        role="alert"
                        className="text-xs text-red-600 font-medium"
                      >
                        {formError}
                      </p>
                    )}

                    {/* Name and Phone */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block uppercase tracking-wider text-[#696356] mb-2 font-medium">
                          {fullNameLabel}
                        </label>

                        <input
                          type="text"
                          required
                          placeholder={fullNamePlaceholder}
                          value={formData.fullName}
                          onChange={(e) =>
                            updateFormField("fullName", e.target.value)
                          }
                          className="w-full px-4 py-3 bg-[#FAF8F5] border border-[#E2DDD3] focus:border-[var(--color-terracotta)] rounded-xl text-[#1C1A17] outline-none"
                        />
                      </div>

                      <div>
                        <label className="block uppercase tracking-wider text-[#696356] mb-2 font-medium">
                          {phoneLabel}
                        </label>

                        <input
                          type="tel"
                          required
                          placeholder={phonePlaceholder}
                          value={formData.phone}
                          onChange={(e) =>
                            updateFormField("phone", e.target.value)
                          }
                          className="w-full px-4 py-3 bg-[#FAF8F5] border border-[#E2DDD3] focus:border-[var(--color-terracotta)] rounded-xl text-[#1C1A17] outline-none"
                        />
                      </div>
                    </div>

                    {/* Email and City */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block uppercase tracking-wider text-[#696356] mb-2 font-medium">
                          {emailLabel}
                        </label>

                        <input
                          type="email"
                          placeholder={emailPlaceholder}
                          value={formData.email}
                          onChange={(e) =>
                            updateFormField("email", e.target.value)
                          }
                          className="w-full px-4 py-3 bg-[#FAF8F5] border border-[#E2DDD3] focus:border-[var(--color-terracotta)] rounded-xl text-[#1C1A17] outline-none"
                        />
                      </div>

                      <div>
                        <label className="block uppercase tracking-wider text-[#696356] mb-2 font-medium">
                          {cityLabel}
                        </label>

                        <input
                          type="text"
                          placeholder={cityPlaceholder}
                          value={formData.city}
                          onChange={(e) =>
                            updateFormField("city", e.target.value)
                          }
                          className="w-full px-4 py-3 bg-[#FAF8F5] border border-[#E2DDD3] focus:border-[var(--color-terracotta)] rounded-xl text-[#1C1A17] outline-none"
                        />
                      </div>
                    </div>

                    {/* Project Type and Area */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block uppercase tracking-wider text-[#696356] mb-2 font-medium">
                          {projectTypeLabel}
                        </label>

                        <select
                          value={formData.projectType}
                          onChange={(e) =>
                            updateFormField("projectType", e.target.value)
                          }
                          className="w-full px-4 py-3 bg-[#FAF8F5] border border-[#E2DDD3] focus:border-[var(--color-terracotta)] rounded-xl text-[#1C1A17] outline-none"
                        >
                          {projectTypeOptions.map((option, index) => (
                            <option
                              key={(option.option_label || "") + index}
                              value={option.option_label || ""}
                            >
                              {option.option_label}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block uppercase tracking-wider text-[#696356] mb-2 font-medium">
                          {areaLabel}
                        </label>

                        <input
                          type="text"
                          placeholder={areaPlaceholder}
                          value={formData.estimatedArea}
                          onChange={(e) =>
                            updateFormField("estimatedArea", e.target.value)
                          }
                          className="w-full px-4 py-3 bg-[#FAF8F5] border border-[#E2DDD3] focus:border-[var(--color-terracotta)] rounded-xl text-[#1C1A17] outline-none"
                        />
                      </div>
                    </div>

                    {/* Message */}
                    <div>
                      <label className="block uppercase tracking-wider text-[#696356] mb-2 font-medium">
                        {messageLabel}
                      </label>

                      <textarea
                        rows={4}
                        placeholder={messagePlaceholder}
                        value={formData.message}
                        onChange={(e) =>
                          updateFormField("message", e.target.value)
                        }
                        className="w-full px-4 py-3 bg-[#FAF8F5] border border-[#E2DDD3] focus:border-[var(--color-terracotta)] rounded-xl text-[#1C1A17] outline-none resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-4 bg-[#1C1A17] hover:bg-[var(--color-terracotta)] text-white text-xs font-semibold tracking-widest uppercase rounded-full flex items-center justify-center gap-2 cursor-pointer transition-colors shadow-md"
                    >
                      <Send className="w-4 h-4" />
                      <span>{submitButtonLabel}</span>
                    </button>
                  </form>
                )}
              </div>
            </ScrollReveal>
          </div>

          {/* Direct Contact and Social Links */}
          <div className="lg:col-span-5">
            <ScrollReveal
              direction="up"
              distance={35}
              duration={800}
              delay={200}
            >
              <div className="space-y-6">
                {/* Direct Contact */}
                <div className="bg-white border border-[#EAE5DC] p-8 rounded-3xl shadow-sm">
                  <span className="text-xs font-semibold tracking-widest uppercase text-[var(--color-terracotta)] block mb-2">
                    {directEyebrow}
                  </span>

                  <h4 className="font-display text-xl font-bold text-[#1C1A17] mb-3">
                    {directTitle}
                  </h4>

                  <p className="text-xs text-[#5C564B] leading-relaxed mb-6">
                    {directSubtitle}
                  </p>

                  <div className="space-y-4 text-xs">
                    {/* Hotline */}
                    <div className="p-4 bg-[#FAF8F5] border border-[#EAE5DC] rounded-xl flex items-center justify-between">
                      <div>
                        <span className="text-[#8C867A] block font-medium">
                          {hotlineLabel}
                        </span>

                        <span className="font-bold text-[#1C1A17] text-sm">
                          {hotlineNumber}
                        </span>
                      </div>

                      <a
                        href={`tel:${cleanPhoneNumber(hotlineNumber)}`}
                        className="px-4 py-2 bg-[#1C1A17] hover:bg-[var(--color-terracotta)] text-white text-[11px] uppercase tracking-wider rounded-full font-semibold transition-colors"
                      >
                        {callButtonLabel}
                      </a>
                    </div>

                    {/* WhatsApp */}
                    <div className="p-4 bg-[#FAF8F5] border border-[#EAE5DC] rounded-xl flex items-center justify-between">
                      <div>
                        <span className="text-[#8C867A] block font-medium">
                          {whatsappLabel}
                        </span>

                        <span className="font-bold text-[#1C1A17] text-sm">
                          {whatsappNumber}
                        </span>
                      </div>

                      <a
                        href={`https://wa.me/${cleanPhoneNumber(whatsappNumber)}?text=${encodeURIComponent(whatsappPrefillText)}`}
                        target="_blank"
                        rel="noreferrer"
                        className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] uppercase tracking-wider rounded-full font-semibold flex items-center gap-1.5 transition-colors"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>{chatButtonLabel}</span>
                      </a>
                    </div>
                  </div>
                </div>

                {/* Social Links */}
                <div className="bg-white border border-[#EAE5DC] p-8 rounded-3xl shadow-sm">
                  <span className="text-xs font-semibold tracking-widest uppercase text-[var(--color-terracotta)] block mb-4">
                    {socialsTitle}
                  </span>

                  <div className="space-y-3 text-xs text-[#38342D]">
                    {socials.length > 0
                      ? socials.map((social, index) => (
                          <div
                            key={(social.label || "") + index}
                            className="flex items-center gap-3 p-3 bg-[#FAF8F5] rounded-xl border border-[#EFEBE3]"
                          >
                            {social.icon_image && (
                              <img
                                src={social.icon_image}
                                alt={social.icon_alt || social.label || ""}
                                className="w-4 h-4 object-contain shrink-0"
                              />
                            )}

                            {social.url ? (
                              <a
                                href={social.url}
                                target="_blank"
                                rel="noreferrer"
                                className="font-medium hover:text-[var(--color-terracotta)] transition-colors"
                              >
                                {social.label}
                              </a>
                            ) : (
                              <span className="font-medium">
                                {social.label}
                              </span>
                            )}
                          </div>
                        ))
                      : DEFAULT_SOCIALS.map((social, index) => (
                          <div
                            key={social.label}
                            className="flex items-center gap-3 p-3 bg-[#FAF8F5] rounded-xl border border-[#EFEBE3]"
                          >
                            {social.icon === "instagram" && (
                              <Instagram className="w-4 h-4 text-[var(--color-terracotta)]" />
                            )}

                            {social.icon === "sparkles" && (
                              <Sparkles className="w-4 h-4 text-[var(--color-terracotta)]" />
                            )}

                            {social.icon === "globe" && (
                              <Globe className="w-4 h-4 text-[var(--color-terracotta)]" />
                            )}

                            <span className="font-medium">
                              {social.label}
                            </span>
                          </div>
                        ))}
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
