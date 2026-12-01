import { type RefObject, useEffect, useState } from "react";

// true while the element intersects the viewport: an off-screen scene does not render frames.
export const useInView = (ref: RefObject<HTMLElement | null>): boolean => {
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const element = ref.current;

    if (!element) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setInView(entry.isIntersecting);
        }
      },
      {
        rootMargin: "120px",
      }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [
    ref,
  ]);

  return inView;
};
