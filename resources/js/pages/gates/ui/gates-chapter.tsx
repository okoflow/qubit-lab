import { useState } from "react";
import { useNumber } from "@/shared/i18n";
import { Formula, Matrix } from "@/shared/ui/formula";
import { Reveal } from "@/shared/ui/reveal";
import { Rich } from "@/shared/ui/rich";
import { ChapterFrame, ChapterIntro, ChapterOutro } from "@/widgets/chapter-frame";
import { useGatesContent } from "../content";
import type { GateName } from "../lib/gates";
import { GateBench } from "./gate-bench";
import { GateLegend } from "./gate-legend";
import { GatesSection } from "./gates-section";
import { Tasks } from "./tasks";

const SLUG = "gates";
// Common factor of the H matrix
const ROOT = "1/√2";
// Gate matrices: the first column is where |0⟩ goes, the second is where |1⟩ goes
const MATRICES: Record<GateName, string[][]> = {
  X: [
    [
      "0",
      "1",
    ],
    [
      "1",
      "0",
    ],
  ],
  Z: [
    [
      "1",
      "0",
    ],
    [
      "0",
      "−1",
    ],
  ],
  H: [
    [
      "1",
      "1",
    ],
    [
      "1",
      "−1",
    ],
  ],
};

// Chapter 3 «Gates are rotations»: X, H, Z and reversibility.
export const GatesChapter = () => {
  const number = useNumber();
  const content = useGatesContent();
  const [gates, setGates] = useState<GateName[]>([]);
  const numbers = {
    small: number(0.6),
    large: number(0.8),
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

      <GatesSection />

      <article className="prose">
        <Reveal>
          <h2 className="section-title">{content.legend.title}</h2>
          <p>{content.legend.intro}</p>
          <p>
            <Rich text={content.legend.rule} />
          </p>
        </Reveal>
        <Reveal>
          <GateLegend />
        </Reveal>
        <Reveal>
          <p>{content.legend.minus}</p>
          <p>{content.legend.also}</p>
        </Reveal>

        <Reveal>
          <h2 className="section-title">{content.notation.title}</h2>
          <p>
            <Rich text={content.notation.parts} />
          </p>
          <Formula
            lines={[
              "H({small}|0⟩ + {large}|1⟩)",
              "= {small}·H|0⟩ + {large}·H|1⟩",
            ]}
            slots={numbers}
          />
          <p>{content.notation.column}</p>
          <Formula
            lines={[
              "α|0⟩ + β|1⟩ = {state}",
              "|0⟩ = {zero}    |1⟩ = {one}",
            ]}
            slots={{
              state: (
                <Matrix
                  rows={[
                    [
                      "α",
                    ],
                    [
                      "β",
                    ],
                  ]}
                />
              ),
              zero: (
                <Matrix
                  rows={[
                    [
                      "1",
                    ],
                    [
                      "0",
                    ],
                  ]}
                />
              ),
              one: (
                <Matrix
                  rows={[
                    [
                      "0",
                    ],
                    [
                      "1",
                    ],
                  ]}
                />
              ),
            }}
          />
          <p>
            <Rich text={content.notation.matrix} />
          </p>
          <Formula
            lines={[
              "X = {x}    Z = {z}",
              "H = {h}",
            ]}
            slots={{
              x: <Matrix rows={MATRICES.X} />,
              z: <Matrix rows={MATRICES.Z} />,
              h: <Matrix factor={ROOT} rows={MATRICES.H} />,
            }}
          />
          <p>
            <Rich text={content.notation.use} />
          </p>
          <Formula
            lines={[
              "{h} {before} = {sum}",
              "= {after}",
            ]}
            slots={{
              h: <Matrix factor={ROOT} rows={MATRICES.H} />,
              before: (
                <Matrix
                  rows={[
                    [
                      numbers.small,
                    ],
                    [
                      numbers.large,
                    ],
                  ]}
                />
              ),
              sum: (
                <Matrix
                  factor={ROOT}
                  rows={[
                    [
                      `${numbers.small} + ${numbers.large}`,
                    ],
                    [
                      `${numbers.small} − ${numbers.large}`,
                    ],
                  ]}
                />
              ),
              after: (
                <Matrix
                  factor={ROOT}
                  rows={[
                    [
                      number(1.4),
                    ],
                    [
                      `−${number(0.2)}`,
                    ],
                  ]}
                />
              ),
            }}
          />
          <p>{content.notation.check}</p>
        </Reveal>

        <Reveal id="bench">
          <h2 className="section-title">{content.bench.title}</h2>
          <p>{content.bench.circuit}</p>
          <p>{content.bench.text}</p>
        </Reveal>
        <Reveal>
          <figure className="figure">
            <GateBench gates={gates} onChange={setGates} />
            <figcaption>{content.bench.caption}</figcaption>
          </figure>
        </Reveal>
        <Reveal>
          <aside className="margin-note">
            <Rich text={content.bench.note} />
          </aside>
          <p>{content.bench.after}</p>
          <p>
            <Rich text={content.bench.chain} />
          </p>
        </Reveal>

        <Reveal id="identity">
          <h2 className="section-title">{content.why.title}</h2>
          {content.why.paragraphs.map((paragraph) => {
            return (
              <p key={paragraph}>
                <Rich text={paragraph} />
              </p>
            );
          })}
          <Formula
            lines={[
              "HH = I",
            ]}
          />
          <p>
            <Rich text={content.why.identity} />
          </p>
        </Reveal>

        <Reveal>
          <h2 className="section-title">{content.versus.title}</h2>
          {content.versus.paragraphs.map((paragraph) => {
            return <p key={paragraph}>{paragraph}</p>;
          })}
        </Reveal>

        <ChapterOutro bridge={content.bridge} summary={content.summary}>
          <Tasks />
        </ChapterOutro>
      </article>
    </ChapterFrame>
  );
};
