/**
 * Lightweight GA4 / GTM dataLayer event helper.
 * Pushes structured events to window.dataLayer (consumed by GTM-KQJBWT85 -> GA4)
 * and forwards to window.gtag if GA4 is ever loaded directly.
 */

export type AnalyticsPayload = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function trackEvent(eventName: string, params: AnalyticsPayload = {}): void {
  if (typeof window === 'undefined') return;
  const clean: Record<string, string | number | boolean> = {};
  for (const [key, value] of Object.entries(params)) {
    if (value !== undefined) clean[key] = value;
  }
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({
    event: eventName,
    ...clean,
  });
  if (typeof window.gtag === 'function') {
    window.gtag('event', eventName, clean);
  }
}
