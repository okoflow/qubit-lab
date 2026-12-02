import { LOCALE_NAMES, LOCALES, localePath, saveLocaleChoice, useLocale, useT } from "@/shared/i18n";
import { cn } from "@/shared/lib/cn";

type LocaleSwitchProps = {
  // page path without the language prefix: "/" or "/qubit"
  path: string;
};

// Language switcher: links to the same page in other translations. Plain links, not Inertia visits:
// switching language also changes lang and dir on <html>, which the server renders. A language picked here
// is remembered, so the book stops suggesting the browser's one.
export const LocaleSwitch = ({ path }: LocaleSwitchProps) => {
  const current = useLocale();
  const t = useT();

  return (
    <nav aria-label={t("language")} className="locale-switch">
      {LOCALES.map((locale) => {
        return (
          <a
            aria-current={locale === current ? "true" : undefined}
            className={cn("locale-link", locale === current && "current")}
            href={localePath(locale, path)}
            hrefLang={locale}
            key={locale}
            lang={locale}
            onClick={() => {
              saveLocaleChoice(locale);
            }}
          >
            {LOCALE_NAMES[locale]}
          </a>
        );
      })}
    </nav>
  );
};
