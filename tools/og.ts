// Social preview images (1200×630): the live cover field with the page title on top.
// Captures the running app in Chrome and writes public/og/<locale>/<page>.jpg.
// Usage: php artisan serve --port=8017, then bun run og [app URL].
import { mkdir } from "node:fs/promises";
import { chromium, type Page } from "playwright-core";
import { CHAPTERS } from "@/entities/chapter";
import { en as enTitles } from "@/entities/chapter/model/titles/en";
import { he as heTitles } from "@/entities/chapter/model/titles/he";
import { ko as koTitles } from "@/entities/chapter/model/titles/ko";
import { ru as ruTitles, type Titles } from "@/entities/chapter/model/titles/ru";
import { fill } from "@/shared/i18n";
import { LOCALES, type Locale, localePath } from "@/shared/i18n/locales";
import { en as enUi } from "@/shared/i18n/ui/en";
import { he as heUi } from "@/shared/i18n/ui/he";
import { ko as koUi } from "@/shared/i18n/ui/ko";
import { ru as ruUi, type UiText } from "@/shared/i18n/ui/ru";

const TITLES: Record<Locale, Titles> = {
  ru: ruTitles,
  en: enTitles,
  ko: koTitles,
  he: heTitles,
};

const UI: Record<Locale, UiText> = {
  ru: ruUi,
  en: enUi,
  ko: koUi,
  he: heUi,
};

const WIDTH = 1200;
const HEIGHT = 630;
const BASE = process.argv[2] ?? "http://127.0.0.1:8017";
const OUT = "public/og";

type Card = {
  kicker: string;
  // title lines; the cover keeps its own
  lines: string[] | null;
  note: string;
};

// The title fits on one line; a long one is split into two at the word nearest the middle
const splitTitle = (title: string): string[] => {
  const words = title.split(" ");

  if (words.length < 3) {
    return [
      title,
    ];
  }

  let best = 1;

  for (let cut = 1; cut < words.length; cut += 1) {
    const left = words.slice(0, cut).join(" ").length;
    const bestLeft = words.slice(0, best).join(" ").length;

    if (Math.abs(left - title.length / 2) < Math.abs(bestLeft - title.length / 2)) {
      best = cut;
    }
  }

  return [
    words.slice(0, best).join(" "),
    words.slice(best).join(" "),
  ];
};

// Replaces the cover labels with the card labels and picks a font size so the title fits the width
const dress = async (page: Page, card: Card): Promise<void> => {
  await page.evaluate(
    ({ kicker, lines, note, width }) => {
      const mark = document.querySelector(".cover-mark.top-start");
      const caption = document.querySelector(".cover-mark.bottom-start");
      const heading = document.querySelector<HTMLElement>(".cover-title");

      for (const hidden of document.querySelectorAll<HTMLElement>(".cover-mark.top-end, .cover-mark.bottom-end")) {
        hidden.style.visibility = "hidden";
      }

      if (!(mark && caption && heading)) {
        throw new Error("the cover has no labels for the card");
      }

      mark.textContent = kicker;
      caption.textContent = note;

      if (!lines) {
        return;
      }

      heading.replaceChildren(
        ...lines.map((line) => {
          const row = document.createElement("span");
          row.className = "cover-line";

          for (const layer of [
            "cover-ink",
            "cover-solid",
          ]) {
            const text = document.createElement("span");
            text.className = layer;
            text.textContent = line;
            row.append(text);
          }

          return row;
        })
      );

      heading.style.fontSize = "100px";
      const widest = Math.max(
        ...[
          ...heading.querySelectorAll<HTMLElement>(".cover-ink"),
        ].map((text) => {
          return text.getBoundingClientRect().width;
        })
      );
      const byWidth = (100 * width) / widest;
      const byHeight = 380 / (lines.length * 1.02);

      heading.style.fontSize = `${Math.min(byWidth, byHeight, 190)}px`;
    },
    {
      ...card,
      width: WIDTH - 120,
    }
  );
};

// The cursor sweeps across the field so the shot shows waves, not a flat surface
const stir = async (page: Page): Promise<void> => {
  for (let step = 0; step <= 24; step += 1) {
    // biome-ignore lint/performance/noAwaitInLoops: the cursor moves across the field step by step, otherwise there are no waves
    await page.mouse.move(200 + step * 32, 200 + Math.sin(step / 3) * 140);
    await page.waitForTimeout(40);
  }

  await page.waitForTimeout(900);
};

const shoot = async (page: Page, locale: Locale): Promise<void> => {
  const titles = TITLES[locale];
  const ui = UI[locale];

  await page.goto(`${BASE}${localePath(locale, "/")}`, {
    waitUntil: "networkidle",
  });
  await page.addStyleTag({
    content:
      "*, *::before, *::after { animation: none !important; transition: none !important; } .cover { border-radius: 0 !important; } .locale-suggest { display: none !important; }",
  });
  await page.waitForSelector(".cover-field canvas");
  await mkdir(`${OUT}/${locale}`, {
    recursive: true,
  });
  await dress(page, {
    kicker: `${ui.brand} · ${ui.book_kind}`,
    lines: null,
    note: ui.book_about,
  });
  await stir(page);
  await page.screenshot({
    path: `${OUT}/${locale}/cover.jpg`,
    type: "jpeg",
    quality: 86,
  });

  for (const chapter of CHAPTERS.filter((candidate) => {
    return candidate.available;
  })) {
    const title = titles.chapters[chapter.number]?.title ?? "";
    const label =
      chapter.number === 0
        ? titles.prologue
        : fill(titles.chapter, {
            number: chapter.number,
          });

    // biome-ignore lint/performance/noAwaitInLoops: chapters are captured one by one on the same cover page
    await dress(page, {
      kicker: `${label} · ${ui.book_title}`,
      lines: splitTitle(title),
      note: titles.chapters[chapter.number]?.idea ?? "",
    });
    await stir(page);
    await page.screenshot({
      path: `${OUT}/${locale}/${chapter.slug}.jpg`,
      type: "jpeg",
      quality: 86,
    });
    console.info(`og ${locale} ${chapter.slug}`);
  }
};

const browser = await chromium.launch({
  channel: "chrome",
  args: [
    "--use-angle=metal",
    "--enable-gpu",
    "--ignore-gpu-blocklist",
  ],
});

try {
  await Promise.all(
    LOCALES.map(async (locale) => {
      const page = await browser.newPage({
        viewport: {
          width: WIDTH,
          height: HEIGHT,
        },
      });

      await shoot(page, locale);
    })
  );
} finally {
  await browser.close();
}
