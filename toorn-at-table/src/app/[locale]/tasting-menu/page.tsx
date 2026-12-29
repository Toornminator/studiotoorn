import type { Metadata } from "next";
import { TastingMenu } from "@/components/tasting-menu/TastingMenu";
import { menuCopy } from "@/content/tasting-menu";
import { getCurrentLocale, setRequestLocale } from "@/i18n/server";
import { buildAlternates, localizedHref } from "@/i18n/config";

type Params = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: Params): Promise<Metadata> {
  setRequestLocale((await params).locale);
  const locale = await getCurrentLocale();
  const title = menuCopy.metaTitle[locale];
  const description = menuCopy.metaDescription[locale];
  return { title, description, alternates: buildAlternates("/tasting-menu", locale),
    openGraph: { title, description, url: `https://toornattable.com${localizedHref("/tasting-menu", locale)}` } };
}
export default async function TastingMenuPage({ params }: Params) {
  setRequestLocale((await params).locale);
  return <TastingMenu />;
}
