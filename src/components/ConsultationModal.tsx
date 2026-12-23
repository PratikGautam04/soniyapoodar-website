"use client";

import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { X, Send, CheckCircle2, MessageSquare } from "lucide-react";

import type { MetadataValues } from "@/types/metadata";
import { getFieldValue, getSection } from "@/utils/metadata";

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  prefillProject?: string;
  metadata?: MetadataValues | null;
}

interface FormData {
  name: string;
  phone: string;
  email: string;
  location: string;
  projectType: string;
  notes: string;
}

const PROJECT_TYPE_OPTIONS = [
  "Luxury Residence / Villa",
  "Boutique Hotel & Banquet",
  "Auditorium & Convention Hall",
  "University Library / Institutional",
  "Wellness Spa & Resort",
  "SASH Bespoke Art & Mandir",
];

export const ConsultationModal = ({
  isOpen,
  onClose,
  prefillProject,
  metadata,
}: ConsultationModalProps) => {
  const modalSection = getSection(metadata, "consultation_modal");
  const contactSection = getSection(metadata, "contact");

  // WhatsApp number
  const whatsappNumber =
    getFieldValue(contactSection, "whatsapp_number") || "919819153480";

  // Modal content
  const eyebrow =
    getFieldValue(modalSection, "eyebrow") || "Let's Talk Architecture";

  const heading =
    getFieldValue(modalSection, "heading") || "Schedule Studio Consultation";

  const description =
    getFieldValue(modalSection, "description") ||
    "Direct coordination with Soniya Potdarr Design Studio (Mumbai & Belgavi).";

  // Form labels and placeholders
  const fullNameLabel =
    getFieldValue(modalSection, "full_name_label") || "Full Name *";

  const fullNamePlaceholder =
    getFieldValue(modalSection, "full_name_placeholder") ||
    "e.g. Dr. Anand Patil";

  const phoneLabel =
    getFieldValue(modalSection, "phone_label") || "Phone Number *";

  const phonePlaceholder =
    getFieldValue(modalSection, "phone_placeholder") || "+91 98XXX XXXXX";

  const emailLabel =
    getFieldValue(modalSection, "email_label") || "Email Address";

  const emailPlaceholder =
    getFieldValue(modalSection, "email_placeholder") || "client@domain.com";

  const projectTypeLabel =
    getFieldValue(modalSection, "project_type_label") || "Project Typology";

  const locationLabel =
    getFieldValue(modalSection, "location_label") || "City / Location";

  const locationPlaceholder =
    getFieldValue(modalSection, "location_placeholder") ||
    "Mumbai, Belgavi, Lucknow, etc.";

  const notesLabel =
    getFieldValue(modalSection, "notes_label") || "Project Notes & Objectives";

  const notesPlaceholder =
    getFieldValue(modalSection, "notes_placeholder") ||
    "Share any specific requirements or preliminary architectural scope...";

  // Button and response content
  const submitButtonLabel =
    getFieldValue(modalSection, "submit_button_label") ||
    "Confirm Consultation Appointment";

  const successTitle =
    getFieldValue(modalSection, "success_title") ||
    "Consultation Request Registered";

  const successMessage =
    getFieldValue(modalSection, "success_message") ||
    "Thank you. Our studio coordinator will contact you via WhatsApp and phone to finalize your appointment time.";

  const errorMessage =
    getFieldValue(modalSection, "error_message") ||
    "Please enter your name and phone number.";

  const whatsappButtonLabel =
    getFieldValue(modalSection, "whatsapp_button_label") ||
    "Continue on WhatsApp (+91 9819153480)";

  const doneButtonLabel =
    getFieldValue(modalSection, "done_button_label") || "Done";

  // Set a valid dropdown value.
  const initialProjectType = PROJECT_TYPE_OPTIONS.includes(prefillProject || "")
    ? prefillProject!
    : PROJECT_TYPE_OPTIONS[0];

  const [formData, setFormData] = useState<FormData>({
    name: "",
    phone: "",
    email: "",
    location: "",
    projectType: initialProjectType,
    notes: prefillProject
      ? `Interested in discussing architecture similar to ${prefillProject}.`
      : "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState("");

  // Update project notes when a selected project changes.
  useEffect(() => {
    if (!prefillProject) return;

    setFormData((prev) => ({
      ...prev,
      projectType: PROJECT_TYPE_OPTIONS.includes(prefillProject)
        ? prefillProject
        : prev.projectType,
      notes: `Interested in discussing architecture similar to ${prefillProject}.`,
    }));
  }, [prefillProject]);

  // Lock background scrolling while modal is open.
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

    if (formError) {
      setFormError("");
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!formData.name.trim() || !formData.phone.trim()) {
      setFormError(errorMessage);
      return;
    }

    setFormError("");
    setSubmitted(true);
  };

  const handleClose = () => {
    setSubmitted(false);
    setFormError("");
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="consultation-modal-heading"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-md animate-fadeIn"
      onClick={handleClose}
    >
      <div
        className="relative bg-white border border-[#EAE5DC] rounded-3xl max-w-xl w-full max-h-[92vh] overflow-y-auto p-8 sm:p-10 text-[#1C1A17] shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={handleClose}
          className="absolute top-5 right-5 p-2 text-[#8C867A] hover:text-[#1C1A17] bg-[#FAF8F5] hover:bg-[#EFEBE3] rounded-full transition-colors cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="mb-8">
          <div className="text-xs uppercase tracking-widest text-[#C26647] font-bold mb-1">
            {eyebrow}
          </div>

          <h3
            id="consultation-modal-heading"
            className="font-display text-2xl sm:text-3xl font-bold text-[#1C1A17]"
          >
            {heading}
          </h3>

          <p className="text-xs text-[#696356] mt-1.5">{description}</p>
        </div>

        {/* Success Message */}
        {submitted ? (
          <div className="py-8 text-center space-y-4">
            <CheckCircle2 className="w-12 h-12 text-[#C26647] mx-auto" />

            <h4 className="font-display text-xl font-bold text-[#1C1A17]">
              {successTitle}
            </h4>

            <p className="text-xs text-[#5C564B] leading-relaxed max-w-sm mx-auto">
              Thank you,{" "}
              <strong className="text-[#1C1A17]">{formData.name}</strong>.{" "}
              {successMessage}
            </p>

            <div className="pt-4 flex flex-col gap-2">
              <a
                href={`https://wa.me/${whatsappNumber.replace(/\D/g, "")}`}
                target="_blank"
                rel="noreferrer"
                className="py-3 px-4 bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold uppercase tracking-wider rounded-full flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-4 h-4" />
                <span>{whatsappButtonLabel}</span>
              </a>

              <button
                type="button"
                onClick={handleClose}
                className="py-2.5 text-xs text-[#8C867A] hover:text-[#1C1A17]"
              >
                {doneButtonLabel}
              </button>
            </div>
          </div>
        ) : (
          /* Consultation Form */
          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            {formError && (
              <p role="alert" className="text-xs text-red-600 font-medium">
                {formError}
              </p>
            )}

            {/* Full Name */}
            <div>
              <label className="block uppercase tracking-wider text-[#696356] mb-1.5 font-medium">
                {fullNameLabel}
              </label>

              <input
                type="text"
                required
                placeholder={fullNamePlaceholder}
                value={formData.name}
                onChange={(event) =>
                  handleInputChange("name", event.target.value)
                }
                className="w-full px-4 py-3 bg-[#FAF8F5] border border-[#E2DDD3] focus:border-[#C26647] rounded-xl text-[#1C1A17] outline-none"
              />
            </div>

            {/* Phone and Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block uppercase tracking-wider text-[#696356] mb-1.5 font-medium">
                  {phoneLabel}
                </label>

                <input
                  type="tel"
                  required
                  placeholder={phonePlaceholder}
                  value={formData.phone}
                  onChange={(event) =>
                    handleInputChange("phone", event.target.value)
                  }
                  className="w-full px-4 py-3 bg-[#FAF8F5] border border-[#E2DDD3] focus:border-[#C26647] rounded-xl text-[#1C1A17] outline-none"
                />
              </div>

              <div>
                <label className="block uppercase tracking-wider text-[#696356] mb-1.5 font-medium">
                  {emailLabel}
                </label>

                <input
                  type="email"
                  placeholder={emailPlaceholder}
                  value={formData.email}
                  onChange={(event) =>
                    handleInputChange("email", event.target.value)
                  }
                  className="w-full px-4 py-3 bg-[#FAF8F5] border border-[#E2DDD3] focus:border-[#C26647] rounded-xl text-[#1C1A17] outline-none"
                />
              </div>
            </div>

            {/* Project Type and Location */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block uppercase tracking-wider text-[#696356] mb-1.5 font-medium">
                  {projectTypeLabel}
                </label>

                <select
                  value={formData.projectType}
                  onChange={(event) =>
                    handleInputChange("projectType", event.target.value)
                  }
                  className="w-full px-4 py-3 bg-[#FAF8F5] border border-[#E2DDD3] focus:border-[#C26647] rounded-xl text-[#1C1A17] outline-none cursor-pointer"
                >
                  {PROJECT_TYPE_OPTIONS.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block uppercase tracking-wider text-[#696356] mb-1.5 font-medium">
                  {locationLabel}
                </label>

                <input
                  type="text"
                  placeholder={locationPlaceholder}
                  value={formData.location}
                  onChange={(event) =>
                    handleInputChange("location", event.target.value)
                  }
                  className="w-full px-4 py-3 bg-[#FAF8F5] border border-[#E2DDD3] focus:border-[#C26647] rounded-xl text-[#1C1A17] outline-none"
                />
              </div>
            </div>

            {/* Project Notes */}
            <div>
              <label className="block uppercase tracking-wider text-[#696356] mb-1.5 font-medium">
                {notesLabel}
              </label>

              <textarea
                rows={3}
                placeholder={notesPlaceholder}
                value={formData.notes}
                onChange={(event) =>
                  handleInputChange("notes", event.target.value)
                }
                className="w-full px-4 py-3 bg-[#FAF8F5] border border-[#E2DDD3] focus:border-[#C26647] rounded-xl text-[#1C1A17] outline-none resize-none"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-3.5 bg-[#1C1A17] hover:bg-[#C26647] text-white text-xs font-semibold tracking-wider uppercase rounded-full flex items-center justify-center gap-2 cursor-pointer transition-colors shadow-md mt-2"
            >
              <Send className="w-4 h-4" />
              <span>{submitButtonLabel}</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
