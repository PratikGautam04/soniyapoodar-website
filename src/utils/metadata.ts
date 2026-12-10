import { API_CONFIG } from '@/config/api';
import {
  CardItem,
  MetadataField,
  MetadataValues,
  WebTemplate,
} from '@/types/metadata';

/**
 * Normalizes section names and field names across case, spaces, underscores, and hyphens.
 */
export function normalizeKey(key: string | undefined | null): string {
  if (!key) return '';
  return key
    .trim()
    .toLowerCase()
    .replace(/[\s_-]+/g, '_')
    .replace(/^_+|_+$/g, '');
}

/**
 * Finds a field in a metadata section using one or more candidate key names.
 */
export function getField(
  sectionFields: MetadataField[] | undefined,
  ...keyNames: string[]
): MetadataField | undefined {
  if (!Array.isArray(sectionFields) || keyNames.length === 0) return undefined;
  const targets = keyNames.map((k) => normalizeKey(k)).filter(Boolean);
  for (const target of targets) {
    const match = sectionFields.find((field) => normalizeKey(field.keyName) === target);
    if (match) return match;
  }
  return undefined;
}

/**
 * Retrieves the response value from a field using one or more candidate key names.
 */
export function getFieldValue(
  sectionFields: MetadataField[] | undefined,
  ...keyNames: string[]
): string {
  const field = getField(sectionFields, ...keyNames);
  if (!field) return '';
  const value = field.response ?? field.defaultValue ?? '';
  return typeof value === 'string' ? value : String(value);
}

/**
 * Retrieves a section from metadataValues by section name.
 */
export function getSection(
  metadataValues: MetadataValues | null | undefined,
  sectionName: string
): MetadataField[] {
  if (!metadataValues || typeof metadataValues !== 'object') return [];
  const target = normalizeKey(sectionName);
  const matchingKey = Object.keys(metadataValues).find(
    (k) => normalizeKey(k) === target
  );
  return matchingKey && Array.isArray(metadataValues[matchingKey])
    ? (metadataValues[matchingKey] ?? [])
    : [];
}

/**
 * Parses repeatable cards from cardJson (JSON string or array) into plain objects.
 */
export function getCardJsonData(
  field: MetadataField | undefined
): Array<Record<string, string>> {
  if (!field || !field.cardJson) return [];

  let items: CardItem[] = [];
  if (typeof field.cardJson === 'string') {
    try {
      const parsed = JSON.parse(field.cardJson);
      if (Array.isArray(parsed)) {
        items = parsed as CardItem[];
      }
    } catch {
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
          record[key] = item.response ?? item.defaultValue ?? '';
        }
      }
    }
    return record;
  });
}

/**
 * Parses a button value formatted as "Label|URL" or plain "Label".
 */
export function parseButtonValue(value: string | undefined | null): {
  label: string;
  href: string;
} {
  if (!value || typeof value !== 'string') {
    return { label: '', href: '' };
  }
  const trimmed = value.trim();
  if (!trimmed) return { label: '', href: '' };
  if (trimmed.includes('|')) {
    const [label, href] = trimmed.split('|').map((part) => part.trim());
    return { label: label || '', href: href || '' };
  }
  return { label: trimmed, href: '' };
}

/**
 * Generates a URL-safe slug from a project title or key.
 */
export function generateSlug(input: string | undefined | null): string {
  if (!input) return '';
  return input
    .trim()
    .toLowerCase()
    .replace(/[\s_]+/g, '-')
    .replace(/[^a-z0-9-]/g, '')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

/**
 * Placeholder for fetching all metadata templates once API details are configured.
 */

/**
 * Placeholder for fetching all metadata templates.
 * API integration will be added after verifying the ECOM Admin response.
 */
export async function fetchAllTemplates(): Promise<WebTemplate[]> {
  return [];
}


/**
 * Placeholder for fetching a specific page's metadataValues by metadataKey.
 */
export async function fetchMetadataTemplate(
  metadataKey: string
): Promise<MetadataValues | null> {
  const templates = await fetchAllTemplates();
  const target = normalizeKey(metadataKey);
  const match = templates.find((t) => normalizeKey(t.metadataKey) === target);
  return match?.metadataValues ?? null;
}
