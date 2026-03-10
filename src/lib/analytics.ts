type AnalyticsValue = string | number | boolean | null | undefined;
type AnalyticsParams = Record<string, AnalyticsValue>;

type PlausibleFn = (eventName: string, options?: { props?: AnalyticsParams }) => void;
type GtagFn = (command: "event", eventName: string, params?: AnalyticsParams) => void;

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: GtagFn;
    plausible?: PlausibleFn;
  }
}

const isBrowser = typeof window !== "undefined";

export function trackEvent(eventName: string, params: AnalyticsParams = {}) {
  if (!isBrowser) return;

  try {
    window.gtag?.("event", eventName, params);

    if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push({ event: eventName, ...params });
    }

    window.plausible?.(eventName, { props: params });

    if (import.meta.env.DEV) {
      console.debug("[analytics]", eventName, params);
    }
  } catch (error) {
    if (import.meta.env.DEV) {
      console.warn("[analytics] failed", error);
    }
  }
}

export function trackPageView(path?: string) {
  const pagePath = path ?? (isBrowser ? `${window.location.pathname}${window.location.hash}` : "/");
  trackEvent("page_view", { page_path: pagePath });
}
