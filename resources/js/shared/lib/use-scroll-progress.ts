import { type RefObject, useEffect, useRef, useState } from "react";

type ScrollProgress = {
  // section scroll progress from 0 to 1; kept in a ref so the scene reads it every frame without React re-renders
  progress: RefObject<number>;
  // index of the nearest stop: 0 … stops − 1
  stop: number;
  scrollToStop: (stop: number) => void;
};

// 0: section top at viewport top; 1: section bottom at viewport bottom. Stops split this path evenly.
export const useScrollProgress = (ref: RefObject<HTMLElement | null>, stops: number): ScrollProgress => {
  const progress = useRef(0);
  const [stop, setStop] = useState(0);

  useEffect(() => {
    const measure = () => {
      const element = ref.current;

      if (!element) {
        return;
      }

      const box = element.getBoundingClientRect();
      const range = box.height - window.innerHeight;

      progress.current = range > 0 ? Math.min(1, Math.max(0, -box.top / range)) : 0;
      setStop(Math.round(progress.current * (stops - 1)));
    };

    measure();
    window.addEventListener("scroll", measure, {
      passive: true,
    });
    window.addEventListener("resize", measure);

    return () => {
      window.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
    };
  }, [
    ref,
    stops,
  ]);

  const scrollToStop = (target: number) => {
    const element = ref.current;

    if (!element) {
      return;
    }

    const box = element.getBoundingClientRect();
    const range = box.height - window.innerHeight;

    window.scrollTo({
      top: window.scrollY + box.top + (range * target) / (stops - 1),
      behavior: "smooth",
    });
  };

  return {
    progress,
    stop,
    scrollToStop,
  };
};
