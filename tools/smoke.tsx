// Renders every book page in every locale the way the server does: via createInertiaApp and renderToString.
// Canvas never reaches the markup: scenes appear only after mounting in the browser.
import { createInertiaApp } from "@inertiajs/react";
import type { ComponentType } from "react";
import { renderToString } from "react-dom/server";
import Cover from "@/pages/cover";
import Gates from "@/pages/gates";
import Measure from "@/pages/measure";
import Qubit from "@/pages/qubit";
import Why from "@/pages/why";
import { LOCALES } from "@/shared/i18n/locales";

const PAGES: Record<string, ComponentType> = {
  cover: Cover,
  why: Why,
  qubit: Qubit,
  measure: Measure,
  gates: Gates,
};

// An unfilled placeholder or a raw tag in the markup is a translation or chapter bug
const LEFTOVER = /\{[a-z]+\}|&lt;\/?(state|one|action|b|f)&gt;/i;

const render = async (name: string, component: ComponentType, locale: string): Promise<boolean> => {
  try {
    const result = await createInertiaApp({
      page: {
        component: name,
        props: {
          errors: {},
          locale,
          appUrl: "https://example.test",
          links: {
            repo: "https://github.com/okoflow/qubit-lab",
            feedback: "https://github.com/okoflow/qubit-lab/issues/new",
            updates: "https://github.com/okoflow/qubit-lab",
          },
        },
        url: `/${locale}/${name}`,
        version: null,
        flash: {},
        rememberedState: {},
        rescuedProps: [],
      },
      render: renderToString,
      resolve: () => {
        return component;
      },
      setup: ({ App, props }) => {
        return <App {...props} />;
      },
    });

    const leftover = result.body.match(LEFTOVER);

    if (leftover) {
      throw new Error(`markup still contains "${leftover[0]}"`);
    }

    console.info(`ok   ${locale} ${name}  (${result.body.length} b)`);

    return true;
  } catch (error) {
    console.error(`FAIL ${locale} ${name}: ${(error as Error).message}`);

    return false;
  }
};

const results = await Promise.all(
  LOCALES.flatMap((locale) => {
    return Object.entries(PAGES).map(([name, component]) => {
      return render(name, component, locale);
    });
  })
);
const failures = results.filter((passed) => {
  return !passed;
}).length;

console.info(failures === 0 ? `ALL OK (${results.length})` : `${failures} FAILED of ${results.length}`);
process.exit(failures === 0 ? 0 : 1);
