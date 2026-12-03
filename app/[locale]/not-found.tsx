"use client";

import { useParams } from "next/navigation";
import NotFoundContent from "../components/NotFoundContent";
import { getLocale } from "../../lib/translations";

// not-found files get no props, so read the locale from the URL.
export default function NotFound() {
  const { locale } = useParams<{ locale: string }>();
  return <NotFoundContent locale={getLocale(locale)} />;
}
