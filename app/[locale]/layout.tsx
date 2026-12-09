import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "../globals.css";
import Footer from "../components/Footer";
import WhatsappFab from "../components/WhatsappFab";
import { shareImage, siteUrl } from "../../lib/site";
import { getLocale, locales, translations } from "../../lib/translations";

// This is the root layout: it owns <html> so each locale's pages can set
// `lang` from the URL and still be prerendered as static HTML.

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

// Prerender every page for each locale. Pages reject unknown locales
// (e.g. /fr/menu) with requireLocale(), and unknown paths inside a locale
// (e.g. /en/nope) reach app/[locale]/[...rest]; both show not-found.tsx.
export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

interface LocaleLayoutProps {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: Omit<LocaleLayoutProps, "children">): Promise<Metadata> {
  const t = translations[getLocale((await params).locale)];

  return {
    metadataBase: new URL(siteUrl),
    // Pages set their own full title; this is the fallback.
    title: t.brand.name,
    description: t.meta.home,
    openGraph: {
      type: "website",
      siteName: t.brand.name,
      images: [{ ...shareImage, alt: t.meta.imageAlt }],
    },
    twitter: { card: "summary_large_image", images: [shareImage.url] },
  };
}

export default async function LocaleLayout({ children, params }: LocaleLayoutProps) {
  // An unknown locale only gets here for a 404, which is then shown in Italian.
  const locale = getLocale((await params).locale);

  return (
    <html lang={locale} className={`${geistSans.variable} h-full antialiased`}>
      <body className="min-h-full bg-[#f8f4ef] text-slate-900">
        {children}
        <Footer locale={locale} />
        <WhatsappFab locale={locale} />
      </body>
    </html>
  );
}
