import { useState } from "react";
import { zeroChance } from "@/entities/qubit-view";
import { LiveValue } from "@/shared/ui/live-value";
import { Reveal } from "@/shared/ui/reveal";
import { Rich } from "@/shared/ui/rich";
import { ChapterFrame, ChapterIntro, ChapterOutro } from "@/widgets/chapter-frame";
import { useQubitContent } from "../content";
import { AddressTable } from "./address-table";
import { Tasks } from "./tasks";
import { TiltFigure, TurnFigure } from "./tilt-figure";
import { UnfoldSection } from "./unfold-section";

const SLUG = "qubit";

// Chapter 1 «Bit and qubit»: a state as the direction of an arrow.
export const QubitChapter = () => {
  const content = useQubitContent();
  const [tilt, setTilt] = useState(60);
  const [turn, setTurn] = useState(0);
  const zero = zeroChance(tilt);
  const tiltValue = <LiveValue>{tilt}°</LiveValue>;

  return (
    <ChapterFrame slug={SLUG}>
      <ChapterIntro lead={content.lead} paragraphs={content.intro} slug={SLUG} />

      <UnfoldSection />

      <article className="prose">
        <Reveal>
          <h2 className="section-title">{content.names.title}</h2>
          <p>
            <Rich text={content.names.poles} />
          </p>
          <aside className="margin-note">
            <Rich text={content.names.note} />
          </aside>
          <p>
            <Rich text={content.names.equator} />
          </p>
        </Reveal>

        <Reveal id="tilt">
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
          <p>{content.angle.after}</p>
          <p>{content.angle.promise}</p>
        </Reveal>

        <Reveal id="turn">
          <h2 className="section-title">{content.turn.title}</h2>
          <p>{content.turn.intro}</p>
          <p>
            <Rich
              slots={{
                tilt: tiltValue,
                turn: <LiveValue>{turn}°</LiveValue>,
              }}
              text={content.turn.text}
            />
          </p>
        </Reveal>
        <Reveal>
          <TurnFigure onTilt={setTilt} onTurn={setTurn} tilt={tilt} turn={turn} />
        </Reveal>
        <Reveal>
          <aside className="margin-note">
            <Rich text={content.turn.note} />
          </aside>
          <p>
            <Rich text={content.turn.symbol} />
          </p>
          {content.turn.after.map((paragraph) => {
            return <p key={paragraph}>{paragraph}</p>;
          })}
        </Reveal>

        <Reveal>
          <h2 className="section-title">{content.address.title}</h2>
          <p>{content.address.text}</p>
          <AddressTable />
          <p>{content.address.after}</p>
        </Reveal>

        <ChapterOutro bridge={content.bridge} summary={content.summary}>
          <Tasks />
        </ChapterOutro>
      </article>
    </ChapterFrame>
  );
};
