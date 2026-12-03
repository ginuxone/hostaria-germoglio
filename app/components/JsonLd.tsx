import type { Page } from "../../lib/site";
import { pageJsonLd } from "../../lib/structured-data";
import type { Locale } from "../../lib/translations";

// Structured data for search engines; see lib/structured-data.ts.
export default function JsonLd({ locale, page }: { locale: Locale; page: Page }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: pageJsonLd(locale, page) }} />;
}
