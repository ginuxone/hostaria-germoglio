import { galleryImages, type GalleryImage } from "./gallery";
import { openingHours } from "./site";
import type { Weekday } from "./translations";

// Facts about the business lunch and company dinner offers that only the
// restaurant can confirm. Each one is shown on the site only once it is set:
// leave a value as null (or false) to keep it off the page.
export const businessOffers = {
  lunch: {
    // Price of the fixed business lunch, water and coffee included. null hides it.
    price: "€13" as string | null,
    // Set to true once meal vouchers (buoni pasto) are accepted.
    acceptsMealVouchers: false,
  },
  dinners: {
    // Largest group the dining room can seat, e.g. 60. null hides it.
    maxGuests: null as number | null,
  },
};

const weekdays: Weekday[] = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

// Weekdays with a lunch service, read from the opening hours so the two
// never disagree. Lunch is any slot that opens before 16:00.
export const businessLunchDays = openingHours
  .filter(({ day, slots }) => weekdays.includes(day) && slots.some(([opens]) => opens < "16:00"))
  .map(({ day, slots }) => ({ day, slot: slots.find(([opens]) => opens < "16:00")! }));

// Evenings with a dinner service, in display order starting from Monday.
export const dinnerDays = [...openingHours.slice(1), openingHours[0]]
  .filter(({ slots }) => slots.some(([opens]) => opens >= "16:00"))
  .map(({ day, slots }) => ({ day, slot: slots.find(([opens]) => opens >= "16:00")! }));

function photos(...files: string[]): GalleryImage[] {
  return files.map((file) => {
    const photo = galleryImages.find(({ src }) => src === `/images/gallery/${file}.jpg`);
    if (!photo) throw new Error(`Unknown gallery photo: ${file}`);
    return photo;
  });
}

export const businessLunchPhotos = photos("lomo-saltado", "causa-rellena", "carne-alla-griglia");
export const companyDinnerPhotos = photos("tavolo-apparecchiato", "cocktail-della-casa", "ceviche", "servizio-vino");
