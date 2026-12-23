import { type ReactNode, useEffect, useRef, useState } from "react";
import { cn } from "@/shared/lib/cn";
import { useInView } from "@/shared/lib/use-in-view";

type RevealProps = {
  children: ReactNode;
  className?: string;
  id?: string;
};

// A block fades in when it reaches the viewport. Only what is below the first screen on load is hidden:
// text visible right away is shown from the server markup and does not wait for scripts.
export const Reveal = ({ children, className, id }: RevealProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref);
  const [armed, setArmed] = useState(false);

  useEffect(() => {
    const element = ref.current;

    if (element && element.getBoundingClientRect().top > window.innerHeight) {
      setArmed(true);
    }
  }, []);

  return (
    <div className={cn("reveal", armed && "armed", inView && "shown", className)} id={id} ref={ref}>
      {children}
    </div>
  );
};
