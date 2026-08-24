import { analyticsEvents, safeAnalyticsParameters, type AnalyticsEvent } from '../data/analytics';

interface AnalyticsConfig {
  enabled: boolean;
  provider: 'none' | 'dataLayer';
  measurementId: string;
}

declare global {
  interface Window {
    __H3C_ANALYTICS_CONFIG__?: AnalyticsConfig;
    dataLayer?: Record<string, unknown>[];
  }
}

const config = window.__H3C_ANALYTICS_CONFIG__;

if (config?.enabled && config.provider !== 'none') {
  const allowedEvents = new Set<string>(analyticsEvents);
  const allowedParameters = new Set<string>(safeAnalyticsParameters);

  const emit = (event: AnalyticsEvent, parameters: Record<string, string> = {}) => {
    if (!allowedEvents.has(event)) return;
    const safe = Object.fromEntries(Object.entries(parameters).filter(([key, value]) => allowedParameters.has(key) && typeof value === 'string'));
    if (config.provider === 'dataLayer') {
      window.dataLayer = window.dataLayer ?? [];
      window.dataLayer.push({ event, ...safe });
    }
  };

  const body = document.body;
  const pagePath = body.dataset.pagePath ?? window.location.pathname;
  const pageType = body.dataset.pageType ?? 'page';
  const slug = body.dataset.pageSlug ?? '';
  const viewEvents: Partial<Record<string, AnalyticsEvent>> = {
    request_care: 'request_care_view',
    referral: 'refer_patient_view',
    eligibility: 'eligibility_view',
    service: 'service_view',
    article: 'article_view',
  };
  const viewEvent = viewEvents[pageType];
  if (viewEvent) {
    emit(viewEvent, {
      page_path: pagePath,
      page_type: pageType,
      ...(pageType === 'service' ? { service_slug: slug } : {}),
      ...(pageType === 'article' ? { article_slug: slug } : {}),
    });
  }

  document.addEventListener('click', (event) => {
    const target = event.target instanceof Element ? event.target.closest<HTMLElement>('[data-analytics-event]') : null;
    const eventName = target?.dataset.analyticsEvent;
    if (!target || !eventName || !allowedEvents.has(eventName)) return;
    emit(eventName as AnalyticsEvent, {
      page_path: pagePath,
      page_type: pageType,
      cta_location: target.dataset.analyticsLocation ?? 'content',
      cta_type: target.dataset.analyticsType ?? target.tagName.toLowerCase(),
      ...(pageType === 'service' ? { service_slug: slug } : {}),
      ...(pageType === 'article' ? { article_slug: slug } : {}),
    });
  });
}
