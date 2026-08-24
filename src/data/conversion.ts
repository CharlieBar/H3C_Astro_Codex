export type ConversionType = 'request-care' | 'refer-a-patient' | 'check-eligibility' | 'general-contact' | 'careers-interest';

export interface ConversionFormConfig {
  enabled: boolean;
  endpoint: string | null;
  fields: readonly string[];
  allowUploads: boolean;
}

const unavailable = (fields: readonly string[]): ConversionFormConfig => ({
  enabled: false,
  endpoint: null,
  fields,
  allowUploads: false,
});

export const conversionForms: Record<ConversionType, ConversionFormConfig> = {
  'request-care': unavailable(['name', 'phone', 'email', 'preferredContactMethod', 'relationshipToPatient', 'generalReason', 'consent']),
  'refer-a-patient': unavailable(['referringOrganization', 'referringProfessional', 'phone', 'fax', 'secureContactMethod', 'consent']),
  'check-eligibility': unavailable(['name', 'phone', 'email', 'preferredContactMethod', 'relationshipToPatient', 'generalReason', 'consent']),
  'general-contact': unavailable(['name', 'phone', 'email', 'preferredContactMethod', 'generalReason', 'consent']),
  'careers-interest': unavailable(['name', 'phone', 'email', 'preferredContactMethod', 'generalReason', 'consent']),
};

export const isSecureConversionReady = (config: ConversionFormConfig) => config.enabled && Boolean(config.endpoint);
