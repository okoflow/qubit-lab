import { useState } from "react";
import { useNumber, useT } from "@/shared/i18n";
import { Formula } from "@/shared/ui/formula";
import { LiveValue } from "@/shared/ui/live-value";
import { Reveal } from "@/shared/ui/reveal";
import { Rich } from "@/shared/ui/rich";
import { ChapterFrame, ChapterIntro, ChapterOutro } from "@/widgets/chapter-frame";
import { useMeasureContent } from "../content";
import { AmplitudeFigure } from "./amplitude-figure";
import { CollapseFigure } from "./collapse-figure";
import { CollapseSection } from "./collapse-section";
import { ConvergeFigure } from "./converge-figure";
import { Tasks } from "./tasks";

const SLUG = "measure";

// Chapter 2 «Measurement»: one bit in return, an erased state and statistics.
export const MeasureChapter = () => {
  const t = useT();
  const content = useMeasureContent();
  const number = useNumber();
  const [tilt, setTilt] = useState(60);
  const [slope, setSlope] = useState(60);
  const numbers = {
    small: number(0.6),
    large: number(0.8),
    smallSquare: number(0.36),
    largeSquare: number(0.64),
  };

  return (
    <ChapterFrame slug={SLUG}>
      <ChapterIntro
        lead={content.lead}
        paragraphs={[
          content.intro,
        ]}
        slug={SLUG}
      />

      <CollapseSection />

      <article className="prose">
        <Reveal id="shots">
          <h2 className="section-title">{content.collapse.title}</h2>
          <p>
            <Rich
              slots={{
                tilt: <LiveValue>{tilt}°</LiveValue>,
              }}
              text={content.collapse.text}
            />
          </p>
        </Reveal>
        <Reveal>
          <CollapseFigure onTilt={setTilt} tilt={tilt} />
        </Reveal>
        <Reveal>
          <aside className="margin-note">
            <Rich text={content.collapse.note} />
          </aside>
          <p>{content.collapse.after}</p>
        </Reveal>

        <Reveal>
          <h2 className="section-title">{content.amplitude.title}</h2>
          <p>
            <Rich text={content.amplitude.text} />
          </p>
          <Formula
            lines={[
              "|+⟩ = 1/√2 <state>|0⟩</state> + 1/√2 <one>|1⟩</one>",
            ]}
          />
          <p>
            <Rich text={content.amplitude.read} />
          </p>
          <p>
            <Rich text={content.amplitude.rule} />
          </p>
          <Formula
            lines={[
              "(1/√2)² = 1/2",
            ]}
          />
          <p>{content.amplitude.why}</p>
        </Reveal>

        <Reveal>
          <h2 className="section-title">{content.letters.title}</h2>
          <p>{content.letters.text}</p>
          <Formula
            lines={[
              "{small} <state>|0⟩</state> + {large} <one>|1⟩</one>",
              "{small}² = {smallSquare}    {large}² = {largeSquare}",
            ]}
            slots={numbers}
          />
          <p>
            <Rich text={content.letters.numbers} />
          </p>
          <p>
            <Rich text={content.letters.general} />
          </p>
          <Formula
            lines={[
              "α <state>|0⟩</state> + β <one>|1⟩</one>",
            ]}
          />
          <p>{content.letters.norm}</p>
          <Formula
            lines={[
              "α² + β² = 1",
            ]}
          />
          <p>
            <Rich text={content.letters.after} />
          </p>
        </Reveal>

        <Reveal>
          <h2 className="section-title">{content.half.title}</h2>
          <p>{content.half.text}</p>
          <Formula
            lines={[
              "α = cos(θ/2)    β = sin(θ/2)",
            ]}
          />
        </Reveal>
        <Reveal>
          <AmplitudeFigure onTilt={setSlope} tilt={slope} />
        </Reveal>
        <Reveal>
          <aside className="margin-note">
            <Rich text={content.half.note} />
          </aside>
          <p>
            <Rich text={content.half.why} />
          </p>
        </Reveal>

        <Reveal id="converge">
          <h2 className="section-title">{content.converge.title}</h2>
          <p>{content.converge.text}</p>
        </Reveal>
        <Reveal>
          <ConvergeFigure key={tilt} tilt={tilt} />
        </Reveal>
        <Reveal>
          <p>{content.converge.after}</p>
          <details className="math">
            <summary>{t("math_show")}</summary>
            <p>{content.converge.math}</p>
          </details>
        </Reveal>

        <Reveal>
          <h2 className="section-title">{content.blind.title}</h2>
          <p>{content.blind.text}</p>
        </Reveal>

        <ChapterOutro bridge={content.bridge} summary={content.summary}>
          <Tasks />
        </ChapterOutro>
      </article>
    </ChapterFrame>
  );
};
