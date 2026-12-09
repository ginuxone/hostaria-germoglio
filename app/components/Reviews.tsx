import { reviewQuotes, reviewSources } from "../../lib/reviews";
import { type Locale, translations } from "../../lib/translations";

const numberLocales: Record<Locale, string> = { it: "it-IT", es: "es-ES", en: "en-GB" };

// Five grey stars with gold ones on top, cut to the exact rating (4.5 → 90%).
function Stars({ rating, label }: { rating: number; label: string }) {
  return (
    <span role="img" aria-label={label} className="relative inline-block tracking-tight text-slate-300">
      ★★★★★
      <span aria-hidden className="absolute inset-y-0 left-0 overflow-hidden text-amber-500" style={{ width: `${(rating / 5) * 100}%` }}>
        ★★★★★
      </span>
    </span>
  );
}

// Ratings and quotes from Google and Tripadvisor; see lib/reviews.ts.
export default function Reviews({ locale }: { locale: Locale }) {
  const t = translations[locale].reviews;
  const number = (value: number, digits = 0) =>
    value.toLocaleString(numberLocales[locale], { minimumFractionDigits: digits, maximumFractionDigits: digits });

  return (
    <div className="space-y-4">
      <div className="space-y-1">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-amber-700">{t.eyebrow}</p>
        <h2 className="text-2xl font-semibold tracking-tight text-slate-900">{t.heading}</h2>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {reviewSources.map((source) => (
          <a
            key={source.name}
            href={source.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-3xl bg-white p-8 shadow-lg shadow-slate-200/40 transition hover:shadow-slate-300/60"
          >
            <p className="text-lg font-semibold text-slate-900">{source.name}</p>
            {source.rating !== null && (
              <p className="mt-2 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="text-3xl font-semibold text-slate-900">{number(source.rating, 1)}</span>
                <Stars rating={source.rating} label={t.outOf.replace("{rating}", number(source.rating, 1))} />
                {source.count !== null && (
                  <span className="text-sm text-slate-600">{t.count.replace("{n}", number(source.count))}</span>
                )}
              </p>
            )}
            <p className="mt-4 text-sm font-semibold text-amber-700 group-hover:underline">
              {t.readOn.replace("{source}", source.name)} →
            </p>
          </a>
        ))}
      </div>

      {reviewQuotes.length > 0 && (
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {reviewQuotes.map((quote) => (
            <li key={`${quote.source}-${quote.author}`} className="rounded-3xl bg-white p-6 shadow-lg shadow-slate-200/40">
              <Stars rating={quote.rating} label={t.outOf.replace("{rating}", number(quote.rating))} />
              <blockquote className="mt-3 text-slate-700">“{quote.text}”</blockquote>
              <p className="mt-3 text-sm font-semibold text-slate-900">
                {quote.author} <span className="font-normal text-slate-500">· {quote.source}</span>
              </p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
