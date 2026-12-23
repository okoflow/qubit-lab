// Sends a custom event to whichever privacy-friendly tracker is configured on the page.
export const trackEvent = (name: string, properties?: Record<string, string>): void => {
  if (typeof window === "undefined") {
    return;
  }

  try {
    if (typeof window.plausible === "function") {
      window.plausible(
        name,
        properties
          ? {
              props: properties,
            }
          : undefined
      );
    }

    if (window.umami && typeof window.umami.track === "function") {
      window.umami.track(name, properties);
    }
  } catch {
    // Analytics must never interrupt reading.
  }
};
