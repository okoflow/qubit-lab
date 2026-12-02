import { type RefObject, useEffect, useState } from "react";

// Full-width dark windows: when one of them passes under the header, the header turns dark too
const DARK = ".scrolly, .chapter-end";

type Tone = "light" | "dark";

// The tone of what lies under the middle of the header right now
export const useBarTone = (bar: RefObject<HTMLElement | null>): Tone => {
  const [tone, setTone] = useState<Tone>("light");

  useEffect(() => {
    let frame = 0;

    const measure = () => {
      frame = 0;
      const box = bar.current?.getBoundingClientRect();

      if (!box) {
        return;
      }

      const under = document.elementsFromPoint(window.innerWidth / 2, box.top + box.height / 2);
      const dark = under.some((element) => {
        return !bar.current?.contains(element) && element.closest(DARK) !== null;
      });

      setTone(dark ? "dark" : "light");
    };

    const schedule = () => {
      if (frame === 0) {
        frame = requestAnimationFrame(measure);
      }
    };

    measure();
    window.addEventListener("scroll", schedule, {
      passive: true,
    });
    window.addEventListener("resize", schedule);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [
    bar,
  ]);

  return tone;
};
