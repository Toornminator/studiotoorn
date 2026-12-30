import Image from "next/image";
import Link from "next/link";
import {
  guideCopy,
  marbellaZones,
  marketPrices,
  occasions,
  practical,
} from "@/content/area-guide";
import { tastingCourses } from "@/content/tasting-menu";
import { localizedHref, type Locale } from "@/i18n/config";
import { ownPriceLine } from "@/lib/content/areas";
import { getTestimonials } from "@/lib/content/testimonials";

/**
 * Server-rendered building blocks for the /private-chef/[area] pages. No
 * scroll reveals on purpose: these are the pages people (and crawlers) land
 * on cold, so every answer is there at first paint.
 */

const WRAP = "lazy-layout mx-auto w-full max-w-5xl px-5 pb-16 md:px-12 md:pb-24";
const RULE = "border-t border-ink/15 pt-12 md:pt-16";
const H2 = "max-w-3xl font-display leading-[1.02] text-ink";
const H2_SIZE = { fontSize: "clamp(28px, 3.6vw, 46px)" };
const BODY = "font-serif text-ink/80";
const BODY_SIZE = { fontSize: "clamp(17px, 1.3vw, 18px)", lineHeight: 1.6 };
const TEXT_LINK =
  "inline-block py-1.5 font-mono text-[12px] uppercase tracking-[0.18em] text-ink underline decoration-tattoo-red decoration-2 underline-offset-[6px] transition-colors hover:text-tattoo-red focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tattoo-red focus-visible:ring-offset-4 focus-visible:ring-offset-cream";

export function AreaActions({ locale }: { locale: Locale }) {
  return (
    <div className="mt-9">
      <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
        <Link
          href={localizedHref("/#contact", locale)}
          className="inline-flex rounded-full bg-ink px-8 py-4 font-mono text-[12px] uppercase tracking-[0.2em] text-cream transition-colors hover:bg-tattoo-red focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tattoo-red focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
        >
          {guideCopy.plan[locale]}
        </Link>
        <a
          href="https://wa.me/34607143631"
          target="_blank"
          rel="noopener noreferrer"
          className={TEXT_LINK}
        >
          {guideCopy.whatsapp[locale]}
        </a>
      </div>
      <p className="mt-4 font-serif italic text-ink/70" style={{ fontSize: 16 }}>
        {guideCopy.replyNote[locale]}
        {" · "}
        <a href="tel:+34607143631" className="inline-block whitespace-nowrap py-1.5 text-ink underline decoration-ink/30 underline-offset-4 hover:text-tattoo-red">
          +34 607 143 631
        </a>
      </p>
    </div>
  );
}

export function Practical({ locale, linkToPrices }: { locale: Locale; linkToPrices: boolean }) {
  return (
    <section className={WRAP}>
      <div className={RULE}>
        <h2 className={H2} style={H2_SIZE}>{guideCopy.practicalTitle[locale]}</h2>
        <dl className="mt-8">
          {practical.map((row) => (
            <div
              key={row.label.en}
              className="grid gap-x-10 gap-y-1 border-b border-ink/15 py-4 md:grid-cols-[220px_1fr]"
            >
              <dt className="font-display text-ink" style={{ fontSize: 18, lineHeight: 1.4 }}>
                {row.label[locale]}
              </dt>
              <dd className={BODY} style={BODY_SIZE}>{row.value[locale]}</dd>
            </div>
          ))}
        </dl>
        {linkToPrices && (
          <p className="mt-8">
            <Link href={`${localizedHref("/private-chef/marbella", locale)}#prices`} className={TEXT_LINK}>
              {guideCopy.priceLink[locale]}
            </Link>
          </p>
        )}
      </div>
    </section>
  );
}

/** A real review, shown only on the page of the town it is about. */
export function AreaReview({ locale, town }: { locale: Locale; town: string }) {
  const review = getTestimonials(locale).find((r) => r.location === town);
  if (!review) return null;
  const photo = review.photos?.[0];
  return (
    <section className={WRAP}>
      <div className={`${RULE} grid items-center gap-10 md:grid-cols-[1fr_260px] md:gap-14`}>
        <div>
          <h2 className="font-display text-ink" style={{ fontSize: 20, lineHeight: 1.3 }}>
            {guideCopy.reviewTitle[locale]}
          </h2>
          <blockquote
            lang={review.lang}
            className="mt-5 font-serif italic text-ink"
            style={{ fontSize: "clamp(20px, 2vw, 26px)", lineHeight: 1.45 }}
          >
            “{review.quote}”
          </blockquote>
          <p className="mt-5 font-serif text-ink/80" style={{ fontSize: 17 }}>
            {review.author}
            {review.context && <span lang={review.lang}>, {review.context}</span>}
            {", "}
            {review.location} · {review.rating}/5
          </p>
          <p className="mt-4">
            <Link href={localizedHref("/reviews", locale)} className={TEXT_LINK}>
              {guideCopy.allReviews[locale]}
            </Link>
          </p>
        </div>
        {photo && (
          <Image
            src={photo}
            alt={guideCopy.reviewPhotoAlt[locale]}
            width={520}
            height={650}
            sizes="(max-width: 768px) 80vw, 260px"
            className="aspect-[4/5] w-full max-w-[320px] rotate-[2deg] object-cover shadow-paper"
          />
        )}
      </div>
    </section>
  );
}

export function MarbellaGuide({ locale }: { locale: Locale }) {
  const c = guideCopy;
  const own = ownPriceLine(locale);
  return (
    <>
      <section id="prices" className={`${WRAP} scroll-mt-24`}>
        <div className={RULE}>
          <h2 className={H2} style={H2_SIZE}>{c.priceTitle[locale]}</h2>
          {own && (
            <p className="mt-6 max-w-2xl font-display text-tattoo-red" style={{ fontSize: 24, lineHeight: 1.3 }}>
              {own}
            </p>
          )}
          <p className={`mt-6 max-w-2xl ${BODY}`} style={BODY_SIZE}>{c.priceAnswer[locale]}</p>

          {/* A real table on wide screens; on a phone each row stacks. */}
          <table className="mt-8 w-full border-collapse text-left">
            <thead className="max-md:sr-only">
              <tr className="border-b-2 border-ink/70">
                {[c.priceColumns.model, c.priceColumns.price, c.priceColumns.note].map((h) => (
                  <th key={h.en} scope="col" className="py-3 pr-6 font-display font-normal text-ink" style={{ fontSize: 17 }}>
                    {h[locale]}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {marketPrices.map((row) => (
                <tr key={row.model.en} className="border-b border-ink/15 align-top max-md:block max-md:py-4">
                  <th scope="row" className={`font-normal max-md:block md:w-[32%] md:py-4 md:pr-6 ${BODY}`} style={BODY_SIZE}>
                    {row.model[locale]}
                  </th>
                  <td className="font-display text-ink max-md:block max-md:py-1 md:w-[32%] md:py-4 md:pr-6" style={{ fontSize: 19, lineHeight: 1.4 }}>
                    {row.price[locale]}
                  </td>
                  <td className={`max-md:block md:py-4 ${BODY}`} style={BODY_SIZE}>{row.note[locale]}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-4 max-w-2xl font-serif italic text-ink/70" style={{ fontSize: 15.5, lineHeight: 1.5 }}>
            {c.priceSource[locale]}
          </p>
          <p className={`mt-8 max-w-2xl ${BODY}`} style={BODY_SIZE}>{c.priceMine[locale]}</p>
        </div>
      </section>

      <section className={WRAP}>
        <div className={RULE}>
          <h2 className={H2} style={H2_SIZE}>{c.occasionsTitle[locale]}</h2>
          <ul className="mt-8 grid gap-x-12 gap-y-8 md:grid-cols-2">
            {occasions.map((o) => (
              <li key={o.title.en}>
                <h3 className="font-display text-ink" style={{ fontSize: 21, lineHeight: 1.2 }}>{o.title[locale]}</h3>
                <p className={`mt-2 max-w-md ${BODY}`} style={BODY_SIZE}>{o.body[locale]}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={WRAP}>
        <div className={`${RULE} grid gap-14 md:grid-cols-[1.3fr_1fr] md:gap-16`}>
          <div>
            <h2 className={H2} style={H2_SIZE}>{c.menuTitle[locale]}</h2>
            <p className={`mt-5 ${BODY}`} style={BODY_SIZE}>{c.menuNote[locale]}</p>
            <ol className="mt-7 border-t border-ink/15">
              {tastingCourses.map((course) => (
                <li key={course.title.en} className="border-b border-ink/15 py-3 font-display text-ink" style={{ fontSize: 18, lineHeight: 1.35 }}>
                  {course.title[locale]}
                </li>
              ))}
            </ol>
            <p className="mt-6">
              <Link href={localizedHref("/tasting-menu", locale)} className={TEXT_LINK}>{c.menuLink[locale]}</Link>
            </p>
          </div>
          <div>
            <h2 className={H2} style={H2_SIZE}>{c.zonesTitle[locale]}</h2>
            <p className={`mt-5 ${BODY}`} style={BODY_SIZE}>{c.zonesNote[locale]}</p>
            <ul className={`mt-6 space-y-2 ${BODY}`} style={{ fontSize: 18, lineHeight: 1.45 }}>
              {marbellaZones.map((z) => (
                <li key={z.en}>{z[locale]}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}

