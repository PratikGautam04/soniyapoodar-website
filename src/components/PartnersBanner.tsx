import type { MetadataValues } from "@/types/metadata";
import {
  getCardJsonData,
  getField,
  getFieldValue,
  getSection,
} from "@/utils/metadata";
import { ScrollReveal } from "./ScrollReveal";

interface PartnersBannerProps {
  metadata?: MetadataValues | null;
}
interface Partner {
  name?: string;
  role?: string;
}
const DEFAULT_PARTNERS: Partner[] = [
  { name: "KLE ACADEMY", role: "Institutional Campus" },
  { name: "CELESTIAL MANOR", role: "Luxury Hospitality" },
  { name: "IIID COMMITTEE", role: "Design Institute" },
  { name: "SMART HOME EXPO", role: "2024 Award Winner" },
  { name: "SASH ATELIER", role: "Bespoke Luxury Art" },
  { name: "JW MARRIOTT JUHU", role: "Foundational Heritage" },
];
export function PartnersBanner({ metadata }: PartnersBannerProps) {
  const section = getSection(metadata, "trusted_partners");
  const heading =getFieldValue(section, "heading") ||"Trusted by India's Premier Institutions & Luxury Patrons";
  const metadataPartners = getCardJsonData(getField(section, "partner_cards"));
  const partners: Partner[] = metadataPartners.length? metadataPartners: DEFAULT_PARTNERS;

  return (
    <section className="py-14 bg-[var(--color-canvas-ivory)] border-y border-[#EAE5DC]">
      <div className="max-w-7xl mx-auto px-6">
        <ScrollReveal direction="up" distance={25} duration={750}>
          <div className="text-center text-xs uppercase tracking-[0.25em] text-[#8C867A] font-semibold mb-3">
            {heading}
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center justify-items-center opacity-70 hover:opacity-100 transition-opacity mt-8">
            {partners.map((partner, index) => (
              <div
                key={`${partner.name || "partner"}-${index}`}
                className="flex flex-col items-center text-center group cursor-default"
              >
                <span className="font-display text-sm font-bold tracking-widest text-[#2B2721] group-hover:text-[var(--color-terracotta)] transition-colors">
                  {partner.name}
                </span>
                {partner.role && (
                  <span className="text-[10px] text-[#9E988D] tracking-wider uppercase mt-0.5">
                    {partner.role}
                  </span>
                )}
              </div>
            ))}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
