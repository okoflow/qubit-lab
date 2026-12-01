import { Link } from "@inertiajs/react";
import { useEffect } from "react";
import { type Chapter, PARTS, useProgress, useTitles } from "@/entities/chapter";
import { localePath, useLocale, useT } from "@/shared/i18n";
import { cn } from "@/shared/lib/cn";
import { StartLink } from "./start-link";

type RowProps = {
  chapter: Chapter;
  read: boolean;
};

const Row = ({ chapter, read }: RowProps) => {
  const t = useT();
  const locale = useLocale();
  const { titleOf, ideaOf } = useTitles();
  const body = (
    <>
      <span className="toc-number">{String(chapter.number).padStart(2, "0")}</span>
      <span className="toc-title">{titleOf(chapter)}</span>
      <span className="toc-idea">{ideaOf(chapter)}</span>
      <span className="toc-state">
        {chapter.available ? null : t("chapter_soon")}
        {read ? t("chapter_read") : null}
        {chapter.available && !read ? t("chapter_open") : null}
      </span>
    </>
  );

  return (
    <li className={cn("toc-row", !chapter.available && "soon", read && "read")}>
      {chapter.available ? (
        <Link className="toc-link" href={localePath(locale, `/${chapter.slug}`)}>
          {body}
        </Link>
      ) : (
        <span className="toc-link">{body}</span>
      )}
    </li>
  );
};

// Table of contents: all sixteen chapters are visible at once; written ones are open.
export const Contents = () => {
  const t = useT();
  const { titles } = useTitles();
  const read = useProgress((state) => {
    return state.read;
  });
  const hydrate = useProgress((state) => {
    return state.hydrate;
  });

  useEffect(() => {
    hydrate();
  }, [
    hydrate,
  ]);

  return (
    <section className="toc" id="contents">
      <h2 className="section-title">{t("contents_title")}</h2>
      <p className="toc-lead">{titles.lead}</p>
      <StartLink />
      {PARTS.map((chapters, part) => {
        return (
          // biome-ignore lint/suspicious/noArrayIndexKey: book parts come in a fixed order
          <div className="toc-part" key={part}>
            <h3 className="kicker">{titles.parts[part]}</h3>
            <ol className="toc-list">
              {chapters.map((chapter) => {
                return <Row chapter={chapter} key={chapter.slug} read={read.includes(chapter.slug)} />;
              })}
            </ol>
          </div>
        );
      })}
    </section>
  );
};
