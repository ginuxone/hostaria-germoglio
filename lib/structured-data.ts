import { christmasLunch, christmasPhotos } from "./christmas";
import { festaEditions } from "./festa";
import { type Locale, translations } from "./translations";
import { address, localePath, openingHours, phone, shareImage, siteUrl, socialLinks, type Page } from "./site";

// schema.org data for search engines (Google rich results, Maps, local pack).
// Each page gets one JSON-LD @graph from pageJsonLd(); the nodes refer to
// each other by @id so Google sees one restaurant behind every page.

const restaurantId = `${siteUrl}/#restaurant`;
const websiteId = `${siteUrl}/#website`;
const absolute = (path: string) => `${siteUrl}${path}`;

const postalAddress = {
  "@type": "PostalAddress",
  streetAddress: address.street,
  postalCode: address.postalCode,
  addressLocality: address.city,
  addressRegion: address.province,
  addressCountry: address.country,
};

function website(locale: Locale) {
  return {
    "@type": "WebSite",
    "@id": websiteId,
    name: translations[locale].brand.name,
    url: `${siteUrl}/`,
    inLanguage: locale,
    publisher: { "@id": restaurantId },
  };
}

function restaurant(locale: Locale) {
  const t = translations[locale];
  const mapQuery = `${t.brand.name}, ${address.street}, ${address.postalCode} ${address.city}`;

  return {
    "@type": "Restaurant",
    "@id": restaurantId,
    name: t.brand.name,
    description: t.meta.home,
    url: absolute(localePath(locale, "home")),
    image: absolute(shareImage.url),
    logo: absolute("/images/logo.jpeg"),
    telephone: phone.href.replace("tel:", ""),
    servesCuisine: ["Italian", "Peruvian"],
    priceRange: "€€",
    acceptsReservations: true,
    hasMenu: absolute(localePath(locale, "menu")),
    hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(mapQuery)}`,
    address: postalAddress,
    openingHoursSpecification: openingHours.flatMap(({ day, slots }) =>
      slots.map(([opens, closes]) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: `https://schema.org/${day}`,
        opens,
        closes,
      })),
    ),
    sameAs: socialLinks.flatMap(({ href }) => (href ? [href] : [])),
  };
}

function breadcrumbs(locale: Locale, page: Page) {
  const t = translations[locale];
  return {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: t.brand.name, item: absolute(localePath(locale, "home")) },
      { "@type": "ListItem", position: 2, name: t.nav[page], item: absolute(localePath(locale, page)) },
    ],
  };
}

// Events are only described until they end. Pages are built at deploy
// time, so this is checked against the build date.
function isUpcoming(lastDay: string): boolean {
  return lastDay >= new Date().toISOString().slice(0, 10);
}

const eventBasics = {
  eventStatus: "https://schema.org/EventScheduled",
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  organizer: { "@id": restaurantId },
};

// "€14" or "€ 8,50" → "8.50"; null when the text holds no number.
function priceValue(text: string): string | null {
  const match = text.replace(",", ".").match(/\d+(\.\d+)?/);
  return match ? Number(match[0]).toFixed(2) : null;
}

function menu(locale: Locale) {
  const t = translations[locale];
  return {
    "@type": "Menu",
    "@id": `${absolute(localePath(locale, "menu"))}#menu`,
    name: t.menu.heading,
    url: absolute(localePath(locale, "menu")),
    inLanguage: locale,
    hasMenuSection: t.menu.sections.map((section) => ({
      "@type": "MenuSection",
      name: section.title,
      hasMenuItem: section.items.map((item) => {
        const price = priceValue(item.price);
        return {
          "@type": "MenuItem",
          name: item.name,
          description: item.description,
          ...(price && { offers: { "@type": "Offer", price, priceCurrency: "EUR" } }),
        };
      }),
    })),
  };
}

// The featured (newest) edition of Cascina Germoglio in festa, once its date is set.
function festaEvent(locale: Locale) {
  const edition = festaEditions[0];
  if (!edition?.start || !isUpcoming(edition.end ?? edition.start)) return null;
  const t = translations[locale];
  const url = absolute(localePath(locale, "festa"));

  return {
    "@type": "Event",
    "@id": `${url}#festa-${edition.year}`,
    name: `${t.festa.heading} ${edition.year}`,
    description: edition.description[locale],
    url,
    inLanguage: locale,
    startDate: edition.start,
    endDate: edition.end ?? edition.start,
    ...eventBasics,
    location: { "@type": "Place", name: `Cascina Germoglio, ${address.city}`, address: postalAddress },
    image: absolute(edition.flyer?.src ?? shareImage.url),
    ...(edition.freeEntry && {
      isAccessibleForFree: true,
      offers: { "@type": "Offer", price: "0", priceCurrency: "EUR", availability: "https://schema.org/InStock", url },
    }),
  };
}

// The Christmas lunch at the restaurant, until the day has passed.
function christmasEvent(locale: Locale) {
  const { date } = christmasLunch;
  if (!isUpcoming(date)) return null;
  const t = translations[locale];
  const url = absolute(localePath(locale, "christmas"));

  return {
    "@type": "FoodEvent",
    "@id": `${url}#christmas-${date.slice(0, 4)}`,
    name: `${t.christmas.heading} ${date.slice(0, 4)} · ${t.brand.name}`,
    description: t.meta.christmas,
    url,
    inLanguage: locale,
    startDate: date,
    endDate: date,
    ...eventBasics,
    location: { "@type": "Place", name: t.brand.name, address: postalAddress },
    image: absolute(christmasPhotos[0].src),
  };
}

export function pageJsonLd(locale: Locale, page: Page): string {
  const graph = [
    page === "home" && website(locale),
    (page === "home" || page === "contact") && restaurant(locale),
    page !== "home" && breadcrumbs(locale, page),
    page === "menu" && menu(locale),
    page === "festa" && festaEvent(locale),
    page === "christmas" && christmasEvent(locale),
  ].filter(Boolean);

  // Escape "<" so the payload can't close the surrounding <script> tag.
  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
}
