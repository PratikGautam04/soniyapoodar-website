export interface CardFieldItem {
  keyName: string;
  response?: string;
  inputType?: string;
  fieldLabel?: string;
  placeholder?: string;
  defaultValue?: string;
  required?: boolean;
}

export interface CardItem {
  fields?: CardFieldItem[];
  [key: string]: unknown;
}

export interface MetadataField {
  keyName: string;
  response?: string;
  inputType?: string;
  fieldLabel?: string;
  placeholder?: string;
  defaultValue?: string;
  required?: boolean;
  cardJson?: CardItem[] | string;
}

export interface MetadataValues {
  [sectionName: string]: MetadataField[] | undefined;
}

export interface WebTemplate {
  id: number;
  tenantId: number;
  metadataMasterId: number;
  metadataKey: string;
  metadataValues: MetadataValues;
  createdAt?: string;
  updatedAt?: string | null;
}
