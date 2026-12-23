import { type ReactNode, type RefObject, Suspense, useEffect, useRef, useState } from "react";
import { cn } from "@/shared/lib/cn";
import { useInView } from "@/shared/lib/use-in-view";
import { useMounted } from "@/shared/lib/use-mounted";
import { useScrollProgress } from "@/shared/lib/use-scroll-progress";

type StageContext = {
  // section scroll progress from 0 to 1; the scene reads it every frame
  progress: RefObject<number>;
  // false while the section is off-screen: the scene renders no frames
  active: boolean;
};

type ScrollyProps = {
  // the scene's running text by line; each line takes one screen of scrolling
  lines: ReactNode[];
  renderStage: (context: StageContext) => ReactNode;
  // optional anchor for deep links to the scene
  id?: string;
  // the scene can be grabbed at the end, and the cursor shows it
  grabbable?: boolean;
  // numbers below the text
  children?: ReactNode;
};

// Scrolly spread: the scene sticks full screen with the text beside it. Scrolling steps through its lines:
// past and current lines are bright, upcoming ones are dimmed. The scene mounts only on the client; its code
// with three loads as a separate chunk while the text is already readable.
export const Scrolly = ({ lines, renderStage, id, grabbable = false, children }: ScrollyProps) => {
  const ref = useRef<HTMLElement>(null);
  const mounted = useMounted();
  const active = useInView(ref);
  const { progress, stop, scrollToStop } = useScrollProgress(ref, lines.length);
  const list = useRef<HTMLOListElement>(null);
  const [shift, setShift] = useState(0);

  // The current line stays at a fixed height while the others scroll past, so long text never hits the screen edges
  useEffect(() => {
    const current = list.current?.children[stop];

    if (current instanceof HTMLElement) {
      setShift(current.offsetTop + current.offsetHeight / 2);
    }
  }, [
    stop,
  ]);

  return (
    <section
      className="scrolly"
      id={id}
      ref={ref}
      style={{
        blockSize: `${lines.length * 100}svh`,
      }}
    >
      <div className={cn("scrolly-stage", grabbable && "grabbable")}>
        {mounted ? (
          <Suspense fallback={null}>
            {renderStage({
              progress,
              active,
            })}
          </Suspense>
        ) : null}
        <div className="script">
          <ol
            className="script-lines"
            ref={list}
            style={{
              translate: `0 ${-shift}px`,
            }}
          >
            {lines.map((line, index) => {
              return (
                // biome-ignore lint/suspicious/noArrayIndexKey: scene lines are given in order and never reordered
                <li className={cn("script-line", index === stop && "current", index < stop && "past")} key={index}>
                  <button
                    onClick={() => {
                      scrollToStop(index);
                    }}
                    type="button"
                  >
                    {line}
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
        {children}
      </div>
    </section>
  );
};
