export const analyticsConfig = {
  enabled: false,
  provider: 'none' as 'none' | 'dataLayer',
  measurementId: '',
};

export const analyticsEvents = [
  'phone_click',
  'fax_click',
  'intake_email_click',
  'request_care_view',
  'request_care_click',
  'refer_patient_view',
  'refer_patient_click',
  'eligibility_view',
  'eligibility_click',
  'service_view',
  'article_view',
  'form_start',
  'form_submit',
  'form_success',
  'form_error',
] as const;

export type AnalyticsEvent = (typeof analyticsEvents)[number];

export const safeAnalyticsParameters = [
  'page_path',
  'page_type',
  'cta_location',
  'cta_type',
  'service_slug',
  'article_slug',
] as const;
