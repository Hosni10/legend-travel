import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { NotFoundPage } from "@/components/NotFoundPage";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("notFound");
  return { title: t("title"), robots: { index: false, follow: true } };
}

/** Used when the locale segment is invalid (no site chrome). */
export default function LocaleNotFound() {
  return <NotFoundPage standalone />;
}