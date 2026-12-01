import { createInertiaApp, type ResolvedComponent } from "@inertiajs/react";

type PageModule = {
  default: ResolvedComponent;
};

const pages = import.meta.glob<PageModule>("./pages/**/index.tsx");

createInertiaApp({
  resolve: async (name) => {
    const page = pages[`./pages/${name}/index.tsx`];

    if (page === undefined) {
      throw new Error(`Страница Inertia не найдена: ${name}`);
    }

    const module = await page();

    return module.default;
  },
});
