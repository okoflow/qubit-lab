# Code shapes

Shortened real code from `pages/qubit` (the reference chapter) and `pages/why`. Each block is a separate file; `…` marks omitted repetitive parts. The files themselves are the full version.

## 1. Chapter content

`content/ru.ts` defines the shape; the other languages repeat it under the same type. The Russian strings are the original text.

```ts
// pages/qubit/content/ru.ts
export const ru = {
  lead: "Сколько нужно сказать, чтобы описать монету на столе? …",
  intro: ["…", "…"],
  scene: {
    lines: ["Вот бит. <state>Вверху ноль</state>, <one>внизу единица</one> …", "…"],
    solved: "Есть: это 60° от вершины",
  },
  angle: {
    title: "Угол и шансы",
    text: "… Стрелка наклонена на {tilt}: ноль выпадет в <state>{zero}%</state> измерений, единица — в <one>{one}%</one>. …",
    symbol: "Наклон стрелки от вершины обозначают греческой буквой <f>θ</f>, «тета». …",
  },
  …
};

export type QubitContent = typeof ru;
```

```ts
// pages/qubit/content/en.ts
import type { QubitContent } from "./ru";

export const en: QubitContent = {
  …
};
```

```ts
// pages/qubit/content/index.ts
import { useContent } from "@/shared/i18n";
import { en } from "./en";
import { he } from "./he";
import { ko } from "./ko";
import { type QubitContent, ru } from "./ru";

const CONTENT = {
  ru,
  en,
  ko,
  he,
};

export const useQubitContent = (): QubitContent => {
  return useContent<QubitContent>(CONTENT);
};
```

## 2. Page and chapter composition

```tsx
// pages/qubit/index.tsx
import { QubitChapter } from "./ui/qubit-chapter";

const Qubit = () => {
  return <QubitChapter />;
};

export default Qubit;
```

```tsx
// pages/qubit/ui/qubit-chapter.tsx
import { useState } from "react";
import { zeroChance } from "@/entities/qubit-view";
import { LiveValue } from "@/shared/ui/live-value";
import { Reveal } from "@/shared/ui/reveal";
import { Rich } from "@/shared/ui/rich";
import { ChapterFrame, ChapterIntro, ChapterOutro } from "@/widgets/chapter-frame";
import { useQubitContent } from "../content";
import { Tasks } from "./tasks";
import { TiltFigure } from "./tilt-figure";
import { UnfoldSection } from "./unfold-section";

const SLUG = "qubit";

export const QubitChapter = () => {
  const content = useQubitContent();
  const [tilt, setTilt] = useState(60);
  const zero = zeroChance(tilt);
  const tiltValue = <LiveValue>{tilt}°</LiveValue>;

  return (
    <ChapterFrame slug={SLUG}>
      <ChapterIntro lead={content.lead} paragraphs={content.intro} slug={SLUG} />

      <UnfoldSection />

      <article className="prose">
        <Reveal>
          <h2 className="section-title">{content.angle.title}</h2>
          <p>
            <Rich
              slots={{
                tilt: tiltValue,
                zero,
                one: 100 - zero,
              }}
              text={content.angle.text}
            />
          </p>
        </Reveal>
        <Reveal>
          <TiltFigure onTilt={setTilt} tilt={tilt} />
        </Reveal>
        <Reveal>
          <aside className="margin-note">
            <Rich text={content.angle.note} />
          </aside>
          <p>
            <Rich text={content.angle.symbol} />
          </p>
        </Reveal>
        …

        <ChapterOutro bridge={content.bridge} summary={content.summary}>
          <Tasks />
        </ChapterOutro>
      </article>
    </ChapterFrame>
  );
};
```

## 3. Section with a scene

The section renders on the server; the scene only on the client, as its own chunk. `Scrolly` waits for mount, wraps the scene in `Suspense` and passes `active` and `progress`.

```tsx
// pages/qubit/ui/unfold-section.tsx
import { lazy, useState } from "react";
import { useT } from "@/shared/i18n";
import { cn } from "@/shared/lib/cn";
import { Rich } from "@/shared/ui/rich";
import { Scrolly } from "@/widgets/scrolly";
import { useQubitContent } from "../content";
import type { Readout } from "./unfold-scene";

const UnfoldScene = lazy(() => {
  return import("./unfold-scene").then((module) => {
    return {
      default: module.UnfoldScene,
    };
  });
});

export const UnfoldSection = () => {
  const t = useT();
  const { scene } = useQubitContent();
  const [readout, setReadout] = useState<Readout>({
    chance: 100,
    controlled: false,
  });
  const solved = …;

  return (
    <Scrolly
      grabbable={readout.controlled}
      lines={scene.lines.map((line) => {
        return <Rich key={line} text={line} />;
      })}
      renderStage={({ progress, active }) => {
        return <UnfoldScene active={active} onReadout={setReadout} progress={progress} />;
      }}
    >
      <div className={cn("readout", solved && "solved")}>
        <span className="readout-cell">
          <span className="readout-value zero">{readout.chance}%</span>
          <span className="readout-name">{t("chance_zero")}</span>
        </span>
        …
      </div>
    </Scrolly>
  );
};
```

The scene drives the shared sphere instead of owning a `Canvas`:

```tsx
// pages/qubit/ui/unfold-scene.tsx
export const UnfoldScene = ({ active, progress, onReadout }: UnfoldSceneProps) => {
  const direct = (frame: StageFrame) => {
    const value = progress.current;
    …
  };

  return <QubitStage active={active} onDrag={drag} onFrame={direct} />;
};
```

A custom `Canvas`, when the sphere does not fit:

```tsx
// pages/why/ui/doubling-scene.tsx
export const DoublingScene = ({ active, ...field }: DoublingSceneProps) => {
  return (
    <Canvas dpr={[1, 2]} flat frameloop={active ? "always" : "never"} gl={{ antialias: false }}>
      <color args={[SCENE.base]} attach="background" />
      <Field {...field} />
    </Canvas>
  );
};
```

Inside `Field`, colours come from `SCENE`, scroll from `progress.current` in `useFrame`, the side for Hebrew from `document.documentElement.dir` in the same place.

## 4. Numbers in the page language

```tsx
// pages/why/ui/wait-figure.tsx
const { wait } = useWhyContent();
const tag = useLocaleTag();
const seconds = bruteForceSeconds(switches);

return (
  <figure className="figure">
    <p className="wait-label">{fill(wait.figureLabel, { switches })}</p>
    <p className="wait-value">
      <BigNumberText value={describeDuration(seconds, tag, wait)} />
    </p>
    …
    <figcaption>{wait.caption}</figcaption>
  </figure>
);
```

Formatting lives in the chapter's `lib` and takes the language tag as a parameter, so `bun test` checks it without React:

```ts
// pages/why/lib/duration.ts
const unit = (value: number, name: string, tag: string): string => {
  return new Intl.NumberFormat(tag, {
    style: "unit",
    unit: name,
    unitDisplay: "long",
    maximumFractionDigits: 0,
  }).format(Math.round(value));
};
```
