import type { Metadata } from "next";
import { requireLocale, translations } from "./translations";
import { languageAlternates, localePath, shareImage, type Page } from "./site";

const ogLocales = { it: "it_IT", es: "es_ES", en: "en_GB" } as const;

export async function pageMetadata(
  params: Promise<{ locale: string }>,
  page: Page,
): Promise<Metadata> {
  const locale = requireLocale((await params).locale);
  const t = translations[locale];
  // Every title ends with the brand, e.g. "Pranzo di lavoro a Verdello (BG) | Hostaria Germoglio".
  const title = `${t.meta.titles[page]} | ${t.brand.name}`;
  const description = t.meta[page];

  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: localePath(locale, page),
      languages: languageAlternates(page),
    },
    openGraph: {
      type: "website",
      siteName: t.brand.name,
      locale: ogLocales[locale],
      url: localePath(locale, page),
      title,
      description,
      images: [{ ...shareImage, alt: t.meta.imageAlt }],
    },
  };
}
