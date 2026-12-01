import { Head, usePage } from "@inertiajs/react";
import { LOCALES, localePath, useLocale, useLocaleTag, useT } from "@/shared/i18n";

type PageMetaProps = {
  title: string;
  description: string;
  // page path without the language prefix: "/" or "/qubit"
  path: string;
  // preview image name in public/og/<locale>/: "cover" for the cover, the slug for a chapter
  image: string;
};

// Page title, description and preview for search engines and social networks. Links are absolute because
// they are read from outside, so the site URL comes from the server (APP_URL). Translations are linked via hreflang.
export const PageMeta = ({ title, description, path, image }: PageMetaProps) => {
  const { appUrl } = usePage().props;
  const locale = useLocale();
  const tag = useLocaleTag();
  const t = useT();
  const absolute = (relative: string): string => {
    return new URL(relative, appUrl).href;
  };
  const url = absolute(localePath(locale, path));
  const picture = absolute(`/og/${locale}/${image}.jpg`);

  return (
    <Head title={title}>
      <meta content={description} name="description" />
      <link href={url} rel="canonical" />
      {LOCALES.map((other) => {
        return <link href={absolute(localePath(other, path))} hrefLang={other} key={other} rel="alternate" />;
      })}
      <link href={absolute(path)} hrefLang="x-default" rel="alternate" />
      <meta content={path === "/" ? "website" : "article"} property="og:type" />
      <meta content={t("brand")} property="og:site_name" />
      <meta content={title} property="og:title" />
      <meta content={description} property="og:description" />
      <meta content={url} property="og:url" />
      <meta content={tag.replace("-", "_")} property="og:locale" />
      <meta content={picture} property="og:image" />
      <meta content="1200" property="og:image:width" />
      <meta content="630" property="og:image:height" />
      <meta content={title} property="og:image:alt" />
      <meta content="summary_large_image" name="twitter:card" />
    </Head>
  );
};
