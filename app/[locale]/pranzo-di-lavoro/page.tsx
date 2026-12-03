import Link from "next/link";
import Navigation from "../../components/Navigation";
import JsonLd from "../../components/JsonLd";
import { FeatureGrid, PhotoStrip, ServiceDays, WhatsappButton } from "../../components/Business";
import { businessLunchDays, businessLunchPhotos, businessOffers } from "../../../lib/business";
import { pageMetadata } from "../../../lib/metadata";
import { localePath, whatsappUrl } from "../../../lib/site";
import { requireLocale, translations } from "../../../lib/translations";

interface LunchPageProps {
  params: Promise<{ locale: string }>;
}

export function generateMetadata({ params }: LunchPageProps) {
  return pageMetadata(params, "lunch");
}

export default async function LunchPage({ params }: LunchPageProps) {
  const { locale: localeParam } = await params;
  const locale = requireLocale(localeParam);
  const t = translations[locale];
  const { price, acceptsMealVouchers } = businessOffers.lunch;
  const tags = [
    price ? t.lunch.price.replace("{price}", price) : null,
    acceptsMealVouchers ? t.lunch.mealVouchers : null,
  ].filter((tag): tag is string => tag !== null);

  return (
    <main className="min-h-screen bg-[#f8f4ef] text-slate-900">
      <Navigation locale={locale} page="lunch" />
      <JsonLd locale={locale} page="lunch" />

      <section className="mx-auto max-w-6xl px-6 py-10">
        <div className="mb-10 space-y-3 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-amber-700">{t.business.eyebrow}</p>
          <h1 className="text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">{t.lunch.heading}</h1>
          <p className="mx-auto max-w-3xl text-slate-700">{t.lunch.intro}</p>
        </div>

        <div className="grid gap-8 rounded-[2rem] bg-white p-8 shadow-lg shadow-slate-200/50 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-5">
            {tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <span key={tag} className="rounded-full bg-amber-100 px-3 py-1 text-sm font-semibold text-amber-700">
                    {tag}
                  </span>
                ))}
              </div>
            )}
            <FeatureGrid items={[...t.lunch.features, t.business.invoice]} />
          </div>

          <div className="space-y-5">
            <div className="rounded-3xl border border-slate-200 px-5 py-4">
              <h2 className="mb-2 text-xl font-semibold text-slate-900">{t.business.whenHeading}</h2>
              <ServiceDays locale={locale} days={businessLunchDays} />
            </div>
            <div className="space-y-3 rounded-3xl bg-[#f8f4ef] px-5 py-5">
              <h2 className="text-xl font-semibold text-slate-900">{t.lunch.ctaHeading}</h2>
              <p className="text-slate-700">{t.lunch.ctaText}</p>
              <WhatsappButton href={whatsappUrl(t.lunch.whatsappMessage)}>{t.lunch.cta}</WhatsappButton>
            </div>
          </div>
        </div>

        <div className="mt-8">
          <PhotoStrip photos={businessLunchPhotos} locale={locale} />
        </div>

        <p className="mt-10 text-center">
          <Link
            href={localePath(locale, "dinners")}
            className="font-semibold text-amber-700 underline-offset-4 transition hover:text-amber-800 hover:underline"
          >
            {t.lunch.dinnersLink} →
          </Link>
        </p>
      </section>
    </main>
  );
}
