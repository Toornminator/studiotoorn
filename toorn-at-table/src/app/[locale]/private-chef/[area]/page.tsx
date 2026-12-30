import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Image from "next/image";
import { AreaActions, AreaReview, MarbellaGuide, Practical } from "@/components/areas/AreaSections";
import { guideCopy } from "@/content/area-guide";
import { ownPricing } from "@/content/pricing";
import { Reveal } from "@/components/ui/Reveal";
import { Magnetic } from "@/components/ui/Magnetic";
import { getArea, getAreas, getAreaSlugs } from "@/lib/content/areas";
import { getCurrentLocale, getDictionary, setRequestLocale } from "@/i18n/server";
import { buildAlternates, localizedHref, LOCALES } from "@/i18n/config";
import { seoDescription, seoTitle } from "@/lib/seo";

/**
 * Service-area landing page: the direct answer to "I need a private
 * chef in [place]", for Google and for AI assistants.
 *
 * Structure follows the extractability playbook: the definition block
 * (who/what/where/how) sits in the first screen, the how-it-works steps
 * are a numbered list reused from The Evening copy, the FAQs are
 * standalone Q&A pairs with FAQPage schema, and a Service +
 * BreadcrumbList graph ties the page to the LocalBusiness entity.
 */

const SITE = "https://toornattable.com";

type Params = { params: Promise<{ locale: string; area: string }> };

export function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    getAreaSlugs().map((area) => ({ locale, area })),
  );
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { locale: localeParam, area: slug } = await params;
  setRequestLocale(localeParam);
  const locale = await getCurrentLocale();
  const area = getArea(slug, locale);
  if (!area) return {};

  // The area phrase leads and the brand suffix is dropped when it would
  // push the title past what Google shows.
  const description = seoDescription(area.metaDescription);
  return {
    title: seoTitle(area.metaTitle),
    description,
    alternates: buildAlternates(`/private-chef/${slug}`, locale),
    robots: { index: true, follow: true },
    openGraph: {
      title: area.metaTitle,
      description,
      url: `${SITE}${localizedHref(`/private-chef/${slug}`, locale)}`,
      images: ["/opengraph-image.png"],
    },
  };
}

export default async function AreaPage({ params }: Params) {
  const { locale: localeParam, area: slug } = await params;
  setRequestLocale(localeParam);
  const [locale, t] = await Promise.all([getCurrentLocale(), getDictionary()]);
  const area = getArea(slug, locale);
  if (!area) notFound();

  const otherAreas = getAreas(locale).filter((a) => a.slug !== slug);
  const url = `${SITE}${localizedHref(`/private-chef/${slug}`, locale)}`;
  const isMarbella = slug === "marbella";

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        serviceType: "Private chef",
        name: area.title,
        description: area.definition,
        url,
        provider: { "@id": `${SITE}/#business` },
        areaServed: {
          "@type": "City",
          name: area.name,
          geo: {
            "@type": "GeoCoordinates",
            latitude: area.geo.lat,
            longitude: area.geo.lng,
          },
        },
        availableLanguage: ["English", "Spanish", "Dutch"],
        inLanguage: locale,
        ...(ownPricing.fromPerGuestEur !== null
          ? {
              offers: {
                "@type": "Offer",
                priceSpecification: {
                  "@type": "UnitPriceSpecification",
                  minPrice: ownPricing.fromPerGuestEur,
                  priceCurrency: "EUR",
                  valueAddedTaxIncluded: true,
                  unitText: "guest",
                },
              },
            }
          : {}),
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: area.faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: `${SITE}${localizedHref("/", locale)}` },
          { "@type": "ListItem", position: 2, name: area.title, item: url },
        ],
      },
    ],
  };

  return (
    <div className="relative w-full">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Header + the extractable definition block */}
      {/* No reveals up here: people land on this page cold from Google, so
          the heading, the answer and the button are there at first paint. */}
      <section className="mx-auto grid w-full max-w-5xl gap-12 px-5 pb-16 pt-14 md:grid-cols-[1fr_300px] md:items-center md:px-12 md:pb-24 md:pt-20">
        <div>
          <h1
            className="font-display italic leading-[0.98] text-ink"
            style={{ fontSize: "clamp(42px, 6vw, 80px)" }}
          >
            {area.title}
          </h1>
          <p
            className="mt-6 max-w-2xl font-serif text-ink/85"
            style={{ fontSize: "clamp(18px, 1.45vw, 20px)", lineHeight: 1.55 }}
          >
            {area.definition}
          </p>
          <AreaActions locale={locale} />
        </div>
        <Image
          src="/images/private-chef-nick-toorn.webp"
          alt={guideCopy.photoAlt[locale]}
          width={520}
          height={694}
          sizes="(max-width: 768px) 80vw, 300px"
          className="aspect-[3/4] w-full max-w-[320px] rotate-[1.5deg] object-cover shadow-paper max-md:mx-auto"
        />
      </section>

      <AreaReview locale={locale} town={area.name} />
      {isMarbella && <MarbellaGuide locale={locale} />}

      {/* Voice paragraphs with the area texture */}
      <section className="lazy-layout mx-auto w-full max-w-5xl px-5 pb-16 md:px-12 md:pb-24">
        <div className="max-w-2xl space-y-6">
          {area.body.map((paragraph) => (
            <Reveal as="p" key={paragraph.slice(0, 32)} className="font-serif text-ink/80">
              <span style={{ fontSize: "clamp(16px, 1.3vw, 18px)", lineHeight: 1.65 }}>
                {paragraph}
              </span>
            </Reveal>
          ))}
        </div>
      </section>

      {/* How the night runs — numbered, extractable, reused copy */}
      <section className="lazy-layout mx-auto w-full max-w-5xl px-5 pb-16 md:px-12 md:pb-24">
        <header className="border-t border-ink/15 pt-12 md:pt-16">
          <h2 className="font-display text-ink" style={{ fontSize: "clamp(28px, 3.6vw, 46px)", lineHeight: 1.02 }}>
            {t.theEvening.flowHeading}
          </h2>
        </header>
        <ol className="mt-10 grid grid-cols-1 gap-x-12 gap-y-8 md:grid-cols-2">
          {t.theEvening.flow.map((beat, i) => (
            <Reveal as="li" key={beat.title} delay={Math.min(0.3, i * 0.07)}>
              <div className="flex gap-5">
                <span
                  aria-hidden
                  className="shrink-0 font-mono text-[11px] tracking-[0.2em] text-tattoo-red"
                  style={{ paddingTop: 4 }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3
                    className="font-display text-ink"
                    style={{ fontSize: "clamp(19px, 1.9vw, 24px)", lineHeight: 1.1 }}
                  >
                    {beat.title}
                  </h3>
                  <p
                    className="mt-2 max-w-md font-serif text-ink/75"
                    style={{ fontSize: 16, lineHeight: 1.55 }}
                  >
                    {beat.body}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </section>

      <Practical locale={locale} linkToPrices={!isMarbella} />

      {/* Area FAQs — same accordion language as the home FAQ */}
      <section className="lazy-layout mx-auto w-full max-w-4xl px-5 pb-16 md:px-12 md:pb-24">
        <header className="border-t border-ink/15 pt-12 md:pt-16">
          <h2 className="font-display text-ink" style={{ fontSize: "clamp(28px, 3.6vw, 46px)", lineHeight: 1.02 }}>
            {t.areas.faqTitle}
          </h2>
        </header>
        <div className="mt-8">
          {area.faqs.map((item, i) => (
            <Reveal key={item.q} delay={Math.min(0.3, i * 0.05)}>
              <details className="group border-b border-ink/15">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 [&::-webkit-details-marker]:hidden">
                  <span
                    className="font-display text-ink transition-colors group-hover:text-tattoo-red"
                    style={{ fontSize: "clamp(18px, 1.7vw, 23px)", lineHeight: 1.15 }}
                  >
                    {item.q}
                  </span>
                  <span
                    aria-hidden
                    className="shrink-0 font-display text-tattoo-red transition-transform duration-300 group-open:rotate-[135deg]"
                    style={{ fontSize: 28, lineHeight: 1 }}
                  >
                    +
                  </span>
                </summary>
                <p
                  className="max-w-2xl pb-7 font-serif text-ink/75"
                  style={{ fontSize: "clamp(15px, 1.2vw, 17px)", lineHeight: 1.6 }}
                >
                  {item.a}
                </p>
              </details>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="lazy-layout mx-auto w-full max-w-4xl px-5 pb-20 text-center md:px-12 md:pb-28">
        <Reveal className="flex flex-col items-center gap-4 border-t border-ink/15 pt-14 md:pt-20">
          <p className="font-mono text-[10px] uppercase tracking-[0.32em] text-ink/70">
            {t.closing.ctaIntro}
          </p>
          <Magnetic strength={0.45}>
            <Link
              href={localizedHref("/#contact", locale)}
              data-cursor={t.contact.cursorReserve}
              className="group inline-flex items-center gap-3 rounded-full bg-ink px-9 py-5 font-mono text-[11px] uppercase tracking-[0.28em] text-cream transition-colors hover:bg-tattoo-red focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tattoo-red focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
            >
              {t.closing.ctaButton}
              <svg width="18" height="12" viewBox="0 0 18 12" fill="none" aria-hidden className="transition-transform group-hover:translate-x-1">
                <path
                  d="M1 6 H15 M11 1 L16 6 L11 11"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          </Magnetic>
          <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-ink/70">
            {t.closing.ctaNote}
          </p>
        </Reveal>
      </section>

      {/* Cross-links to the other area pages */}
      <section className="lazy-layout mx-auto w-full max-w-5xl px-5 pb-28 md:px-12 md:pb-36">
        <div className="flex flex-wrap items-baseline gap-x-5 gap-y-1 border-t border-ink/15 pt-8 font-mono text-[12px] uppercase tracking-[0.24em] text-ink/70">
          <span>{t.areas.otherAreas}</span>
          {otherAreas.map((a) => (
            <Link
              key={a.slug}
              href={localizedHref(`/private-chef/${a.slug}`, locale)}
              className="inline-block py-1.5 text-ink transition-colors hover:text-tattoo-red"
            >
              {a.name}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
