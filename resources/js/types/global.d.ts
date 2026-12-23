import "@inertiajs/core";

declare module "@inertiajs/core" {
  export interface InertiaConfig {
    sharedPageProps: {
      locale: string;
      // site URL for absolute links in meta: canonical, hreflang, og:url, og:image
      appUrl: string;
      // outbound links for source code, reader feedback and chapter release updates
      links: {
        repo: string;
        feedback: string;
        updates: string;
      };
    };
  }
}

declare global {
  interface Window {
    plausible?: (
      eventName: string,
      options?: {
        props?: Record<string, string>;
      }
    ) => void;
    umami?: {
      track: (eventName: string, properties?: Record<string, string>) => void;
    };
  }
}
