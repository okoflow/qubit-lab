import { useState } from "react";
import { LiveValue } from "@/shared/ui/live-value";
import { Reveal } from "@/shared/ui/reveal";
import { Rich } from "@/shared/ui/rich";
import { ChapterFrame, ChapterIntro, ChapterOutro } from "@/widgets/chapter-frame";
import { useWhyContent } from "../content";
import { DoublingSection } from "./doubling-section";
import { Tasks } from "./tasks";
import { WaitFigure } from "./wait-figure";

const SLUG = "why";

// Prologue «Why a quantum computer»: doubling and honest limits. No physics or formulas here.
export const WhyChapter = () => {
  const content = useWhyContent();
  const [switches, setSwitches] = useState(40);

  return (
    <ChapterFrame slug={SLUG}>
      <ChapterIntro
        lead={content.lead}
        paragraphs={[
          content.intro,
        ]}
        slug={SLUG}
      />

      <DoublingSection />

      <article className="prose">
        <Reveal id="switches">
          <h2 className="section-title">{content.wait.title}</h2>
          <p>
            <Rich
              slots={{
                switches: <LiveValue>{switches}</LiveValue>,
              }}
              text={content.wait.text}
            />
          </p>
        </Reveal>
        <Reveal>
          <WaitFigure onSwitches={setSwitches} switches={switches} />
        </Reveal>
        <Reveal>
          <aside className="margin-note">
            <Rich text={content.wait.note} />
          </aside>
          <p>{content.wait.after}</p>
        </Reveal>

        <Reveal>
          <h2 className="section-title">{content.nature.title}</h2>
          {content.nature.paragraphs.map((paragraph) => {
            return <p key={paragraph}>{paragraph}</p>;
          })}
        </Reveal>

        <Reveal>
          <h2 className="section-title">{content.machine.title}</h2>
          {content.machine.paragraphs.map((paragraph) => {
            return (
              <p key={paragraph}>
                <Rich text={paragraph} />
              </p>
            );
          })}
        </Reveal>

        <Reveal id="limits">
          <h2 className="section-title">{content.limits.title}</h2>
          <ul className="summary">
            {content.limits.list.map((line) => {
              return <li key={line}>{line}</li>;
            })}
          </ul>
          <p>{content.limits.after}</p>
        </Reveal>

        <ChapterOutro bridge={content.bridge} summary={content.summary}>
          <Tasks />
        </ChapterOutro>
      </article>
    </ChapterFrame>
  );
};
