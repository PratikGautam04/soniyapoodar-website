
import { API_CONFIG } from "@/config/constants";
import {
  CardItem,
  MetadataField,
  MetadataValues,
  WebTemplate,
} from "@/types/metadata";

/**
 * Normalize section names and field names.
 */
export function normalizeKey(
  key: string | undefined | null
): string {
  if (!key) return "";

  return key
    .trim()
    .toLowerCase()
    .replace(/[\s_-]+/g, "_")
    .replace(/^_+|_+$/g, "");
}

/**
 * Find a field using one or more possible key names.
 */
export function getField(
  sectionFields: MetadataField[] | undefined,
  ...keyNames: string[]
): MetadataField | undefined {
  if (!Array.isArray(sectionFields) || keyNames.length === 0) {
    return undefined;
  }

  const targets = keyNames
    .map((key) => normalizeKey(key))
    .filter(Boolean);

  for (const target of targets) {
    const match = sectionFields.find(
      (field) => normalizeKey(field.keyName) === target
    );

    if (match) return match;
  }

  return undefined;
}

/**
 * Get the response or default value of a field.
 */
export function getFieldValue(
  sectionFields: MetadataField[] | undefined,
  ...keyNames: string[]
): string {
  const field = getField(sectionFields, ...keyNames);

  if (!field) return "";

  const value = field.response ?? field.defaultValue ?? "";

  return typeof value === "string" ? value : String(value);
}

/**
 * Get a section from metadata values.
 */
export function getSection(
  metadataValues: MetadataValues | null | undefined,
  sectionName: string
): MetadataField[] {
  if (!metadataValues || typeof metadataValues !== "object") {
    return [];
  }

  const target = normalizeKey(sectionName);

  const matchingKey = Object.keys(metadataValues).find(
    (key) => normalizeKey(key) === target
  );

  return matchingKey && Array.isArray(metadataValues[matchingKey])
    ? metadataValues[matchingKey] ?? []
    : [];
}

/**
 * Parse repeatable card data from cardJson.
 */
export function getCardJsonData(
  field: MetadataField | undefined
): Array<Record<string, string>> {
  if (!field || !field.cardJson) return [];

  let items: CardItem[] = [];

  if (typeof field.cardJson === "string") {
    try {
      const parsed = JSON.parse(field.cardJson);

      if (Array.isArray(parsed)) {
        items = parsed as CardItem[];
      }
    } catch (error) {
      console.error("Failed to parse cardJson:", error);
      return [];
    }
  } else if (Array.isArray(field.cardJson)) {
    items = field.cardJson;
  }

  return items.map((card) => {
    const record: Record<string, string> = {};

    if (Array.isArray(card.fields)) {
      for (const item of card.fields) {
        const key = normalizeKey(item.keyName);

        if (key) {
          const value = item.response ?? item.defaultValue ?? "";
          record[key] = String(value);
        }
      }
    }

    return record;
  });
}

/**
 * Parse button value in LABEL|URL format.
 */
export function parseButtonValue(
  value: string | undefined | null
): {
  label: string;
  href: string;
} {
  if (!value || typeof value !== "string") {
    return { label: "", href: "" };
  }

  const trimmed = value.trim();

  if (!trimmed) {
    return { label: "", href: "" };
  }

  if (trimmed.includes("|")) {
    const [label, href] = trimmed
      .split("|")
      .map((part) => part.trim());

    return {
      label: label || "",
      href: href || "",
    };
  }

  return {
    label: trimmed,
    href: "",
  };
}

/**
 * Generate a URL-friendly slug.
 */
export function generateSlug(
  input: string | undefined | null
): string {
  if (!input) return "";

  return input
    .trim()
    .toLowerCase()
    .replace(/[\s_]+/g, "-")
    .replace(/[^a-z0-9-]/g, "")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

/**
 * Fetch all metadata templates from ECOM Admin.
 */
export async function fetchAllTemplates(): Promise<WebTemplate[]> {
  const baseUrl = API_CONFIG.BASE_URL.replace(/\/+$/, "");
  const endpoint = `${baseUrl}${API_CONFIG.METADATA_VALUES_ENDPOINT}`;

  const url = new URL(endpoint);

  url.searchParams.set(
    "groupCompanyId",
    API_CONFIG.GROUP_COMPANY_ID
  );

  try {
    const response = await fetch(url.toString(), {
      method: "GET",
      cache: "no-store",
      headers: {
        Accept: "application/json",
      },
    });

    if (!response.ok) {
      throw new Error(
        `ECOM Admin API Error: ${response.status} ${response.statusText}`
      );
    }

    const data: unknown = await response.json();

    // The API response is expected to contain an array of templates.
    if (!Array.isArray(data)) {
      console.error(
        "Unexpected ECOM Admin API response. Expected an array:",
        data
      );

      return [];
    }

    return data as WebTemplate[];
  } catch (error) {
    console.error(
      "Failed to fetch ECOM Admin templates:",
      error
    );

    return [];
  }
}

/**
 * Fetch one template using its metadata key.
 */
export async function fetchMetadataTemplate(
  metadataKey: string
): Promise<MetadataValues | null> {
  const templates = await fetchAllTemplates();

  const target = normalizeKey(metadataKey);

  const matchingTemplate = templates.find(
    (template) =>
      normalizeKey(template.metadataKey) === target
  );

  return matchingTemplate?.metadataValues ?? null;
}
