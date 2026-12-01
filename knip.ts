import type { KnipConfig } from "knip";

const config: KnipConfig = {
  entry: [
    "resources/js/pages/**/index.tsx!",
  ],
  project: [
    "resources/js/**/*.{ts,tsx}",
    "tools/**/*.tsx",
  ],
};

export default config;
