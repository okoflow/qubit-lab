import { useEffect, useState } from "react";
import {
  isRightToLeft,
  type Locale,
  localePath,
  preferredLocale,
  readLocaleChoice,
  saveLocaleChoice,
  uiTextOf,
  useLocale,
} from "@/shared/i18n";

type LocaleSuggestProps = {
  // page path without the language prefix: "/" or "/qubit"
  path: string;
};

// Offers the reader the book in their browser's language when the page is in another one. Nothing switches
// by itself: the same address always serves the same language, for caches, static hosting and search engines.
// The offer is written in the language it offers, and it never comes back once the reader has chosen.
export const LocaleSuggest = ({ path }: LocaleSuggestProps) => {
  const current = useLocale();
  const [offer, setOffer] = useState<Locale | null>(null);

  useEffect(() => {
    const preferred = readLocaleChoice() === null ? preferredLocale(navigator.languages) : null;

    setOffer(preferred === current ? null : preferred);
  }, [
    current,
  ]);

  if (offer === null) {
    return null;
  }

  const text = uiTextOf(offer);

  return (
    <aside className="locale-suggest" dir={isRightToLeft(offer) ? "rtl" : "ltr"} lang={offer}>
      <span className="locale-suggest-text">{text.locale_suggest}</span>
      <a
        className="locale-suggest-go"
        href={localePath(offer, path)}
        hrefLang={offer}
        onClick={() => {
          saveLocaleChoice(offer);
        }}
      >
        {text.locale_suggest_go}
      </a>
      <button
        aria-label={text.locale_suggest_close}
        className="locale-suggest-close"
        onClick={() => {
          saveLocaleChoice(current);
          setOffer(null);
        }}
        title={text.locale_suggest_close}
        type="button"
      />
    </aside>
  );
};
