import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { localeCookie } from "./lib/site";
import { type Locale, locales } from "./lib/translations";

// Sends visitors of "/" to their language: the one they last picked in the
// language menu, else the first of their browser's languages we offer,
// else Italian. Runs only on "/", so every other page stays static.

const isLocale = (value: string | undefined): value is Locale =>
  value !== undefined && (locales as readonly string[]).includes(value);

// "es-PE,es;q=0.9,en;q=0.8" → the best match among our locales.
function fromAcceptLanguage(header: string | null): Locale | undefined {
  if (!header) return undefined;
  return header
    .split(",")
    .map((part) => {
      const [tag, ...params] = part.trim().split(";");
      const q = params.find((p) => p.trim().startsWith("q="));
      return { lang: tag.trim().slice(0, 2).toLowerCase(), q: q ? Number(q.trim().slice(2)) : 1 };
    })
    .filter(({ q }) => q > 0)
    .sort((a, b) => b.q - a.q)
    .map(({ lang }) => lang)
    .find(isLocale);
}

export function proxy(request: NextRequest) {
  const saved = request.cookies.get(localeCookie)?.value;
  const locale = isLocale(saved) ? saved : fromAcceptLanguage(request.headers.get("accept-language")) ?? "it";

  const url = request.nextUrl.clone();
  url.pathname = `/${locale}`;
  // Temporary (307): the answer depends on the visitor, so it must not be
  // cached as a permanent move.
  const response = NextResponse.redirect(url, 307);
  response.headers.set("Vary", "Accept-Language, Cookie");
  response.headers.set("Cache-Control", "private, no-store");
  return response;
}

export const config = {
  matcher: "/",
};
