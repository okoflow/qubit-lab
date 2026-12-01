import { LOCALE_NAMES, LOCALES, localePath, useLocale, useT } from "@/shared/i18n";
import { cn } from "@/shared/lib/cn";

type LocaleSwitchProps = {
  // page path without the language prefix: "/" or "/qubit"
  path: string;
};

// Language switcher: links to the same page in other translations. Plain links, not Inertia visits:
// switching language also changes lang and dir on <html>, which the server renders.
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
          >
            {LOCALE_NAMES[locale]}
          </a>
        );
      })}
    </nav>
  );
};
