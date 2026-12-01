import inertia from "@inertiajs/vite";
import { wayfinder } from "@laravel/vite-plugin-wayfinder";
import babel from "@rolldown/plugin-babel";
import tailwindcss from "@tailwindcss/vite";
import react, { reactCompilerPreset } from "@vitejs/plugin-react";
import laravel, { refreshPaths } from "laravel-vite-plugin";
import { bunny } from "laravel-vite-plugin/fonts";
import { defineConfig } from "vite";

const routeSources = [
  "routes/**/*.php",
  "app/Http/**/*.php",
  "bootstrap/app.php",
];

const fonts = [
  bunny("Geologica", {
    // only the font face used above the fold is preloaded
    preload: [
      {
        weight: 300,
      },
    ],
    weights: [
      300,
      400,
      600,
    ],
    subsets: [
      "cyrillic",
      "latin",
    ],
  }),
  bunny("Rubik", {
    preload: false,
    weights: [
      300,
      400,
      600,
      800,
    ],
    subsets: [
      "hebrew",
      "latin",
    ],
  }),
  bunny("Noto Sans KR", {
    preload: false,
    weights: [
      300,
      400,
      600,
      800,
    ],
    subsets: [
      "korean",
      "latin",
    ],
  }),
  bunny("JetBrains Mono", {
    preload: false,
    weights: [
      400,
      500,
    ],
    subsets: [
      "cyrillic",
      "greek",
      "latin",
    ],
  }),
  bunny("Unbounded", {
    // only the font face used above the fold is preloaded
    preload: [
      {
        weight: 800,
      },
    ],
    weights: [
      400,
      600,
      800,
    ],
    subsets: [
      "cyrillic",
      "latin",
    ],
  }),
];

export default defineConfig({
  plugins: [
    laravel({
      input: [
        "resources/css/app.css",
        "resources/js/app.tsx",
      ],
      refresh: [
        ...refreshPaths,
        ...routeSources,
      ],
      fonts,
    }),
    inertia({
      ssr: {
        port: 13_714,
      },
    }),
    react(),
    babel({
      presets: [
        reactCompilerPreset(),
      ],
    }),
    tailwindcss(),
    wayfinder({
      patterns: routeSources,
      formVariants: true,
    }),
  ],
  server: {
    host: "127.0.0.1",
    port: 5190,
    strictPort: true,
  },
});
