// Reviews shown on the home page. Fill these in from the live pages and
// update them every month or two (last updated December 2026); anything left null or empty stays off
// the page, so the section never shows a made-up number.
//
// No review structured data on purpose: Google ignores (and may penalise)
// star ratings a business marks up for itself.

export type ReviewSourceName = "Google" | "Tripadvisor";

export const reviewSources: { name: ReviewSourceName; url: string; rating: number | null; count: number | null }[] = [
  {
    name: "Google",
    url: "https://share.google/WE2Gtg21hou8A88i7",
    rating: 4.7,
    count: 312,
  },
  {
    name: "Tripadvisor",
    url: "https://www.tripadvisor.it/Restaurant_Review-g1972437-d10746706-Reviews-Hostaria_Germoglio-Verdello_Province_of_Bergamo_Lombardy.html",
    rating: 4.5,
    count: 98,
  },
];

// Short quotes copied word for word from real reviews, in the language they
// were written in. Use the name as the site shows it (e.g. "Marco R.").
export const reviewQuotes: { source: ReviewSourceName; author: string; rating: number; text: string }[] = [];
