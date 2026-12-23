import { Link, usePage } from "@inertiajs/react";
import { type ReactNode, useEffect, useRef } from "react";
import { chapterAfter, chapterBySlug, useProgress, useTitles } from "@/entities/chapter";
import { localePath, useLocale, useT } from "@/shared/i18n";
import { trackEvent } from "@/shared/lib/analytics";
import { useInView } from "@/shared/lib/use-in-view";
import { LocaleSuggest } from "@/shared/ui/locale-suggest";
import { LocaleSwitch } from "@/shared/ui/locale-switch";
import { PageMeta } from "@/shared/ui/page-meta";
import { Reveal } from "@/shared/ui/reveal";
import { Rich } from "@/shared/ui/rich";
import { useBarTone } from "../lib/use-bar-tone";

type ChapterFrameProps = {
  slug: string;
  children: ReactNode;
};

// Chapter frame: a thin header with a way back, languages and a reading progress bar, light over the page and dark over a scene; at the end, a link to the next chapter.
// A chapter counts as read once the reader reaches the end of the page.
export const ChapterFrame = ({ slug, children }: ChapterFrameProps) => {
  const { links } = usePage().props;
  const chapter = chapterBySlug(slug);
  const next = chapterAfter(chapter);
  const locale = useLocale();
  const t = useT();
  const { labelOf, titleOf, ideaOf } = useTitles();
  const end = useRef<HTMLElement>(null);
  const trackedRead = useRef<string | null>(null);
  const reachedEnd = useInView(end);
  const bar = useRef<HTMLElement>(null);
  const barTone = useBarTone(bar);
  const markRead = useProgress((state) => {
    return state.markRead;
  });
  const hydrate = useProgress((state) => {
    return state.hydrate;
  });

  const trackOutbound = (target: string, place: string) => {
    trackEvent("link_click", {
      target,
      place,
      chapter: slug,
      locale,
    });
  };

  useEffect(() => {
    hydrate();
  }, [
    hydrate,
  ]);

  useEffect(() => {
    trackEvent("chapter_open", {
      chapter: slug,
      locale,
    });
  }, [
    slug,
    locale,
  ]);

  useEffect(() => {
    if (!reachedEnd) {
      return;
    }

    markRead(slug);

    if (trackedRead.current !== slug) {
      trackedRead.current = slug;
      trackEvent("chapter_read", {
        chapter: slug,
        locale,
      });
    }
  }, [
    reachedEnd,
    markRead,
    slug,
    locale,
  ]);

  return (
    <div className="book">
      <PageMeta
        description={`${labelOf(chapter)}. ${ideaOf(chapter)}. ${t("book_about")}`}
        image={slug}
        path={`/${slug}`}
        title={`${titleOf(chapter)} — ${t("book_title")}`}
      />
      <nav className="book-bar" data-tone={barTone} ref={bar}>
        <Link className="book-bar-back" href={localePath(locale, "/")}>
          {t("nav_contents")}
        </Link>
        <span className="book-bar-title">
          {labelOf(chapter)} · {titleOf(chapter)}
        </span>
        <LocaleSwitch path={`/${slug}`} />
        <span aria-hidden="true" className="book-bar-progress" />
      </nav>
      <LocaleSuggest path={`/${slug}`} />
      {children}
      <footer className="chapter-end" ref={end}>
        {next?.available ? (
          <Link className="chapter-next" href={localePath(locale, `/${next.slug}`)}>
            <span className="kicker">
              {t("chapter_next")} · {labelOf(next)}
            </span>
            <span className="chapter-next-title">{titleOf(next)}</span>
            <span className="chapter-next-idea">{ideaOf(next)}</span>
          </Link>
        ) : (
          <div className="chapter-next waiting">
            <span className="kicker">{t("chapter_next_soon")}</span>
            {next ? (
              <span className="chapter-next-title">
                {labelOf(next)}. {titleOf(next)}
              </span>
            ) : null}
            <p className="chapter-waiting-note">{t("chapter_waiting_note")}</p>
            <div className="chapter-actions">
              <a
                className="chapter-action primary"
                href={links.updates}
                onClick={() => {
                  trackOutbound("updates", "chapter_end");
                }}
                rel="noreferrer"
                target="_blank"
              >
                {t("action_updates")}
              </a>
              <a
                className="chapter-action"
                href={links.feedback}
                onClick={() => {
                  trackOutbound("feedback", "chapter_end");
                }}
                rel="noreferrer"
                target="_blank"
              >
                {t("action_feedback")}
              </a>
              <Link className="chapter-back" href={localePath(locale, "/")}>
                {t("chapter_back")}
              </Link>
            </div>
          </div>
        )}
        <div className="chapter-feedback">
          <span>{t("feedback_prompt")}</span>
          <a
            href={links.feedback}
            onClick={() => {
              trackOutbound("feedback", "chapter_footer");
            }}
            rel="noreferrer"
            target="_blank"
          >
            {t("action_feedback")}
          </a>
          <a
            href={links.repo}
            onClick={() => {
              trackOutbound("repo", "chapter_footer");
            }}
            rel="noreferrer"
            target="_blank"
          >
            {t("action_github")}
          </a>
        </div>
      </footer>
    </div>
  );
};

type ChapterOpenerProps = {
  slug: string;
};

// Chapter heading with a large outlined numeral.
const ChapterOpener = ({ slug }: ChapterOpenerProps) => {
  const chapter = chapterBySlug(slug);
  const { labelOf, titleOf } = useTitles();

  return (
    <Reveal className="opener">
      <span aria-hidden="true" className="opener-number">
        {String(chapter.number).padStart(2, "0")}
      </span>
      <p className="kicker">{labelOf(chapter)}</p>
      <h1 className="chapter-title">{titleOf(chapter)}</h1>
    </Reveal>
  );
};

type ChapterIntroProps = {
  slug: string;
  // the large first paragraph and the paragraphs after it; strings with translation markup
  lead: string;
  paragraphs: string[];
};

// Chapter opening: heading, intro paragraph and lead-in to the first scene.
export const ChapterIntro = ({ slug, lead, paragraphs }: ChapterIntroProps) => {
  return (
    <article className="prose">
      <ChapterOpener slug={slug} />
      <Reveal>
        <p className="lead">
          <Rich text={lead} />
        </p>
      </Reveal>
      <Reveal>
        {paragraphs.map((paragraph) => {
          return (
            <p key={paragraph}>
              <Rich text={paragraph} />
            </p>
          );
        })}
      </Reveal>
    </article>
  );
};

type ChapterOutroProps = {
  // «key takeaways»: three or four strings with translation markup
  summary: string[];
  // bridge to the next chapter: how this one ends and which question the next one answers
  bridge: string;
  // chapter tasks
  children: ReactNode;
};

// Chapter ending: summary, optional tasks and a bridging question to the next chapter.
export const ChapterOutro = ({ summary, bridge, children }: ChapterOutroProps) => {
  const t = useT();

  return (
    <>
      <Reveal>
        <h2 className="section-title">{t("summary_title")}</h2>
        <ul className="summary">
          {summary.map((line) => {
            return (
              <li key={line}>
                <Rich text={line} />
              </li>
            );
          })}
        </ul>
      </Reveal>
      <Reveal>
        <h2 className="section-title">{t("tasks_title")}</h2>
        <p>{t("tasks_note")}</p>
      </Reveal>
      <div className="tasks">{children}</div>
      <Reveal>
        <p className="bridge">
          <Rich text={bridge} />
        </p>
      </Reveal>
    </>
  );
};
