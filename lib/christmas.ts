import { galleryImages, type GalleryImage } from "./gallery";
import type { Locale } from "./translations";

// The Christmas lunch, shown on /pranzo-di-natale and on the home page.
// Update the date each year. Menu and price are shared on WhatsApp, so the
// page doesn't list them.
export const christmasLunch = {
  date: "2026-12-25", // YYYY-MM-DD
};

const dateLocales: Record<Locale, string> = { it: "it-IT", es: "es-ES", en: "en-GB" };

// "Venerdì 25 dicembre 2026"
export function formatChristmasDate(locale: Locale): string {
  const text = new Intl.DateTimeFormat(dateLocales[locale], {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${christmasLunch.date}T00:00:00Z`));
  return text.charAt(0).toUpperCase() + text.slice(1);
}

export const christmasPhotos: GalleryImage[] = ["sala-tavoli", "dolce-della-casa", "apertura-vino", "zoila-ai-fornelli"].map((file) => {
  const photo = galleryImages.find(({ src }) => src === `/images/gallery/${file}.jpg`);
  if (!photo) throw new Error(`Unknown gallery photo: ${file}`);
  return photo;
});
