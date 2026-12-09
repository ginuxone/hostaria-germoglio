import { notFound } from "next/navigation";

// Any unknown path under a locale (e.g. /en/nope) shows that locale's 404 page.
export default function UnknownPage() {
  notFound();
}
