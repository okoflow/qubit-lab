import { Link } from "@inertiajs/react";
import { CHAPTERS, useProgress, useTitles } from "@/entities/chapter";
import { localePath, useLocale, useT } from "@/shared/i18n";
import { cn } from "@/shared/lib/cn";

type StartLinkProps = {
  // short button for the cover; the full one, with the chapter title, sits above the contents
  compact?: boolean;
};

// Main cover action: start from the prologue or continue from the first unread chapter.
export const StartLink = ({ compact = false }: StartLinkProps) => {
  const t = useT();
  const locale = useLocale();
  const { labelOf, titleOf } = useTitles();
  const read = useProgress((state) => {
    return state.read;
  });
  const open = CHAPTERS.filter((chapter) => {
    return chapter.available;
  });
  const unread = open.find((chapter) => {
    return !read.includes(chapter.slug);
  });
  const target = unread ?? open[0];

  if (!target) {
    return null;
  }

  const again = unread === undefined;
  const started = read.length > 0 && !again;
  let action = t("start");

  if (again) {
    action = t("start_again");
  } else if (started) {
    action = t("start_continue");
  }

  return (
    <Link className={cn("start", compact && "compact")} href={localePath(locale, `/${target.slug}`)}>
      <span className="start-action">{action}</span>
      {compact ? null : (
        <span className="start-chapter">
          {labelOf(target)} · {titleOf(target)}
        </span>
      )}
    </Link>
  );
};
