import type { ReactNode } from "react";

type LiveValueProps = {
  children: ReactNode;
};

// A number in a paragraph that changes along with the slider on the figure next to it.
export const LiveValue = ({ children }: LiveValueProps) => {
  return <span className="live-value">{children}</span>;
};
