import { lazy, Suspense, useRef } from "react";
import { useT } from "@/shared/i18n";
import { useInView } from "@/shared/lib/use-in-view";
import { useMounted } from "@/shared/lib/use-mounted";
import { LocaleSwitch } from "@/shared/ui/locale-switch";
import { StartLink } from "./start-link";

const CoverField = lazy(() => {
  return import("./cover-field").then((module) => {
    return {
      default: module.CoverField,
    };
  });
});

type CoverProps = {
  // book title by line and the live field caption, in the page locale
  title: string[];
  note: string;
};

// A book cover, not a website hero: the title is set full width, with service lines in the corners.
// Each title line has two layers: the lower one is «subtracted» from the live field, the translucent upper one
// keeps the letters readable where the wave fades them.
export const Cover = ({ title, note }: CoverProps) => {
  const ref = useRef<HTMLElement>(null);
  const mounted = useMounted();
  const inView = useInView(ref);
  const t = useT();

  return (
    <header className="cover" ref={ref}>
      <div className="cover-field">
        {mounted ? (
          <Suspense fallback={null}>
            <CoverField active={inView} />
          </Suspense>
        ) : null}
      </div>
      <div className="cover-frame">
        <span className="cover-mark top-start">
          {t("brand")} · {t("book_kind")}
        </span>
        <div className="cover-mark top-end">
          <LocaleSwitch path="/" />
        </div>
        <h1 className="cover-title">
          {title.map((line) => {
            return (
              <span className="cover-line" key={line}>
                <span className="cover-ink">{line}</span>
                <span aria-hidden="true" className="cover-solid">
                  {line}
                </span>
              </span>
            );
          })}
        </h1>
        <p className="cover-mark bottom-start">{note}</p>
        <div className="cover-mark bottom-end">
          <StartLink compact />
          <a className="cover-contents" href="#contents">
            {t("nav_contents")}
          </a>
        </div>
      </div>
    </header>
  );
};
