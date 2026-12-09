import Link from "next/link";
import Navigation from "../../components/Navigation";
import JsonLd from "../../components/JsonLd";
import { FeatureGrid, PhotoStrip, WhatsappButton } from "../../components/Business";
import { christmasPhotos, formatChristmasDate } from "../../../lib/christmas";
import { pageMetadata } from "../../../lib/metadata";
import { localePath, whatsappUrl } from "../../../lib/site";
import { requireLocale, translations } from "../../../lib/translations";

interface ChristmasPageProps {
  params: Promise<{ locale: string }>;
}

export function generateMetadata({ params }: ChristmasPageProps) {
  return pageMetadata(params, "christmas");
}

export default async function ChristmasPage({ params }: ChristmasPageProps) {
  const { locale: localeParam } = await params;
  const locale = requireLocale(localeParam);
  const t = translations[locale];
  const bookingUrl = whatsappUrl(t.christmas.whatsappMessage);

  return (
    <main className="min-h-screen bg-[#f8f4ef] text-slate-900">
      <Navigation locale={locale} page="christmas" />
      <JsonLd locale={locale} page="christmas" />

      <section className="mx-auto max-w-6xl px-6 py-10">
        <div className="mb-10 space-y-4 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-amber-700">{t.christmas.eyebrow}</p>
          <h1 className="text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">{t.christmas.heading}</h1>
          <p className="mx-auto max-w-3xl text-slate-700">{t.christmas.intro}</p>
          <WhatsappButton href={bookingUrl}>{t.christmas.cta}</WhatsappButton>
        </div>

        <div className="grid gap-8 rounded-[2rem] bg-white p-8 shadow-lg shadow-slate-200/50 lg:grid-cols-[1.1fr_0.9fr]">
          <FeatureGrid items={t.christmas.features} />

          <div className="space-y-5">
            <div className="rounded-3xl border border-slate-200 px-5 py-4">
              <h2 className="mb-2 text-xl font-semibold text-slate-900">{t.christmas.dateHeading}</h2>
              <p className="text-lg font-semibold text-amber-700">{formatChristmasDate(locale)}</p>
            </div>
            <div className="space-y-3 rounded-3xl bg-[#f8f4ef] px-5 py-5">
              <h2 className="text-xl font-semibold text-slate-900">{t.christmas.ctaHeading}</h2>
              <p className="text-slate-700">{t.christmas.ctaText}</p>
              <WhatsappButton href={bookingUrl}>{t.christmas.cta}</WhatsappButton>
            </div>
          </div>
        </div>

        <div className="mt-8">
          <PhotoStrip photos={christmasPhotos} locale={locale} />
        </div>

        <p className="mt-10 text-center">
          <Link
            href={localePath(locale, "dinners")}
            className="font-semibold text-amber-700 underline-offset-4 transition hover:text-amber-800 hover:underline"
          >
            {t.christmas.dinnersLink} →
          </Link>
        </p>
      </section>
    </main>
  );
}
