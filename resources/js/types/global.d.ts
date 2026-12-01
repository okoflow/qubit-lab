import "@inertiajs/core";

declare module "@inertiajs/core" {
  export interface InertiaConfig {
    sharedPageProps: {
      locale: string;
      // site URL for absolute links in meta: canonical, hreflang, og:url, og:image
      appUrl: string;
    };
  }
}
