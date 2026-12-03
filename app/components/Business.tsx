import Image from "next/image";
import type { GalleryImage } from "../../lib/gallery";
import { type Locale, type Weekday, translations } from "../../lib/translations";

// Shared building blocks for the business lunch and company dinner pages.

export function ServiceDays({
  locale,
  days,
}: {
  locale: Locale;
  days: { day: Weekday; slot: [string, string] }[];
}) {
  const t = translations[locale];

  return (
    <ul className="divide-y divide-slate-200">
      {days.map(({ day, slot: [opens, closes] }) => (
        <li key={day} className="flex items-center justify-between gap-4 py-2 text-sm">
          <span className="font-semibold text-slate-900">{t.contact.days[day]}</span>
          <span className="tabular-nums text-slate-600">
            {opens} – {closes}
          </span>
        </li>
      ))}
    </ul>
  );
}

export function FeatureGrid({ items }: { items: { title: string; text: string }[] }) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {items.map((item) => (
        <li key={item.title} className="rounded-3xl border border-slate-200 bg-white px-5 py-4 sm:odd:last:col-span-2">
          <p className="font-semibold text-slate-900">{item.title}</p>
          <p className="mt-1 text-sm text-slate-600">{item.text}</p>
        </li>
      ))}
    </ul>
  );
}

export function PhotoStrip({ photos, locale }: { photos: GalleryImage[]; locale: Locale }) {
  return (
    <div className={`grid grid-cols-2 gap-3 ${photos.length > 3 ? "md:grid-cols-4" : "md:grid-cols-3"}`}>
      {photos.map((photo, index) => (
        <div
          key={photo.src}
          // With three photos the last one would sit alone on mobile; hide it there.
          className={`relative aspect-square overflow-hidden rounded-2xl ${photos.length === 3 && index === 2 ? "hidden md:block" : ""}`}
        >
          <Image
            src={photo.src}
            alt={photo.alt[locale]}
            fill
            className="object-cover"
            sizes={photos.length > 3 ? "(min-width: 768px) 25vw, 50vw" : "(min-width: 768px) 33vw, 50vw"}
          />
        </div>
      ))}
    </div>
  );
}

export function WhatsappButton({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center justify-center rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
    >
      {children}
    </a>
  );
}
