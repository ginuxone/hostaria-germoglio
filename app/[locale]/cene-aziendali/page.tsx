import Link from "next/link";
import Navigation from "../../components/Navigation";
import JsonLd from "../../components/JsonLd";
import { FeatureGrid, PhotoStrip, ServiceDays, WhatsappButton } from "../../components/Business";
import { businessOffers, companyDinnerPhotos, dinnerDays } from "../../../lib/business";
import { pageMetadata } from "../../../lib/metadata";
import { localePath, whatsappUrl } from "../../../lib/site";
import { requireLocale, translations } from "../../../lib/translations";

interface DinnersPageProps {
  params: Promise<{ locale: string }>;
}

export function generateMetadata({ params }: DinnersPageProps) {
  return pageMetadata(params, "dinners");
}

export default async function DinnersPage({ params }: DinnersPageProps) {
  const { locale: localeParam } = await params;
  const locale = requireLocale(localeParam);
  const t = translations[locale];
  const { maxGuests } = businessOffers.dinners;
  const quoteUrl = whatsappUrl(t.dinners.whatsappMessage);

  return (
    <main className="min-h-screen bg-[#f8f4ef] text-slate-900">
      <Navigation locale={locale} page="dinners" />
      <JsonLd locale={locale} page="dinners" />

      <section className="mx-auto max-w-6xl px-6 py-10">
        <div className="mb-10 space-y-4 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-amber-700">{t.business.eyebrow}</p>
          <h1 className="text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">{t.dinners.heading}</h1>
          <p className="mx-auto max-w-3xl text-slate-700">{t.dinners.intro}</p>
          <WhatsappButton href={quoteUrl}>{t.dinners.cta}</WhatsappButton>
        </div>

        <PhotoStrip photos={companyDinnerPhotos} locale={locale} />

        <div className="mt-8 grid gap-8 rounded-[2rem] bg-white p-8 shadow-lg shadow-slate-200/50 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-slate-900">{t.dinners.featuresHeading}</h2>
            <FeatureGrid items={[...t.dinners.features, t.business.invoice]} />
          </div>

          <div className="space-y-5">
            <div className="space-y-3">
              <h2 className="text-xl font-semibold text-slate-900">{t.dinners.occasionsHeading}</h2>
              <ul className="flex flex-wrap gap-2">
                {t.dinners.occasions.map((occasion) => (
                  <li key={occasion} className="rounded-full bg-amber-100 px-3 py-1 text-sm font-semibold text-amber-700">
                    {occasion}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-3xl border border-slate-200 px-5 py-4">
              <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2">
                <h2 className="text-xl font-semibold text-slate-900">{t.business.whenHeading}</h2>
                {maxGuests && (
                  <span className="text-sm font-semibold text-amber-700">
                    {t.dinners.maxGuests.replace("{n}", String(maxGuests))}
                  </span>
                )}
              </div>
              <ServiceDays locale={locale} days={dinnerDays} />
              <p className="mt-3 text-sm text-slate-600">{t.dinners.eveningsNote}</p>
            </div>
          </div>
        </div>

        <div className="mt-12 space-y-6">
          <h2 className="text-center text-3xl font-semibold tracking-tight text-slate-900">{t.dinners.stepsHeading}</h2>
          <ol className="grid gap-4 md:grid-cols-3">
            {t.dinners.steps.map((step, index) => (
              <li key={step.title} className="rounded-3xl bg-white p-6 shadow-lg shadow-slate-200/40">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-amber-100 text-sm font-semibold text-amber-700">
                  {index + 1}
                </span>
                <p className="mt-4 font-semibold text-slate-900">{step.title}</p>
                <p className="mt-1 text-sm text-slate-600">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-12 flex flex-col items-center gap-4 rounded-[2rem] bg-white p-8 text-center shadow-lg shadow-slate-200/50">
          <p className="text-2xl font-semibold text-slate-900">{t.dinners.ctaHeading}</p>
          <p className="max-w-2xl text-slate-700">{t.dinners.ctaText}</p>
          <WhatsappButton href={quoteUrl}>{t.dinners.cta}</WhatsappButton>
        </div>

        <p className="mt-10 text-center">
          <Link
            href={localePath(locale, "christmas")}
            className="font-semibold text-amber-700 underline-offset-4 transition hover:text-amber-800 hover:underline"
          >
            {t.dinners.christmasLink} →
          </Link>
        </p>
      </section>
    </main>
  );
}
