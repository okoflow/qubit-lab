import { useContent, useT } from "@/shared/i18n";
import { LocaleSuggest } from "@/shared/ui/locale-suggest";
import { PageMeta } from "@/shared/ui/page-meta";
import { en } from "../content/en";
import { he } from "../content/he";
import { ko } from "../content/ko";
import { type CoverContent, ru } from "../content/ru";
import { Contents } from "./contents";
import { Cover } from "./cover";

const CONTENT = {
  ru,
  en,
  ko,
  he,
};

export const CoverPage = () => {
  const t = useT();
  const content = useContent<CoverContent>(CONTENT);

  return (
    <div className="book">
      <PageMeta description={t("book_about")} image="cover" path="/" title={t("book_title")} />
      <LocaleSuggest path="/" />
      <Cover note={content.note} title={content.title} />
      <Contents />
    </div>
  );
};
