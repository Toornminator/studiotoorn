import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { ContactNudge } from "@/components/layout/ContactNudge";
import { CookieConsent } from "@/components/layout/CookieConsent";
import { ServiceWorkerRegistrar } from "@/components/layout/ServiceWorkerRegistrar";
import { CustomCursor } from "@/components/layout/CustomCursor";
import { Footer } from "@/components/layout/Footer";
import { GrainOverlay } from "@/components/layout/GrainOverlay";
import { NavBar } from "@/components/layout/NavBar";
import { PaperBackground } from "@/components/layout/PaperBackground";
import { Preloader } from "@/components/layout/Preloader";
import { ownPricing } from "@/content/pricing";
import { SmoothScroll } from "@/components/layout/SmoothScroll";
import { RevealObserver } from "@/components/ui/RevealObserver";
import { StickerProvider } from "@/components/stickers/StickerProvider";
import { notFound } from "next/navigation";
import { LocaleProvider } from "@/i18n/client";
import { getDictionary, setRequestLocale } from "@/i18n/server";
import { AnalyticsEvents } from "@/components/layout/AnalyticsEvents";
import { isLocale, LOCALES } from "@/i18n/config";
import { fontVariables } from "@/lib/fonts";
import { cn } from "@/lib/utils";
import "../globals.css";

const SITE_URL = "https://toornattable.com";

const OG_LOCALE = { en: "en_GB", es: "es_ES", nl: "nl_NL" } as const;

// Language-neutral metadata shared by every locale. The localized title,
// description and social cards are added per locale in generateMetadata.
// No site-wide canonical here on purpose: a layout-level canonical of "/"
// would quietly point any page that forgot its own alternates at the home
// page. Every indexable page sets its own via buildAlternates().
const baseMetadata: Metadata = {
  // metadataBase lets every relative URL in this object (OG image,
  // Twitter image, alternates) resolve against the production host
  // instead of localhost. Without it Next.js logs a warning on every
  // build and social previews break.
  metadataBase: new URL(SITE_URL),
  applicationName: "TOORN at table",
  authors: [{ name: "Nick Toorn" }],
  creator: "Nick Toorn",
  publisher: "TOORN at table",
  keywords: [
    "private chef",
    "Costa del Sol",
    "private chef Marbella",
    "villa chef Spain",
    "Michelin-trained chef",
    "private dining Andalucía",
    "Nick Toorn",
    "TOORN at table",
    "private dinner Spain",
  ],
  category: "food",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  // Installed-app behaviour on iOS: full-screen from the home screen
  // icon (Safari chrome gone), branded title under the icon. Android
  // reads the same intent from the manifest.
  appleWebApp: {
    capable: true,
    title: "TOORN",
    statusBarStyle: "default",
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return baseMetadata;
  setRequestLocale(locale);
  const t = await getDictionary();
  return {
    ...baseMetadata,
    title: { default: t.seo.homeTitle, template: "%s · TOORN at table" },
    description: t.seo.homeDescription,
    openGraph: {
      type: "website",
      locale: OG_LOCALE[locale],
      alternateLocale: LOCALES.filter((l) => l !== locale).map((l) => OG_LOCALE[l]),
      siteName: "TOORN at table",
      title: t.seo.ogTitle,
      description: t.seo.ogDescription,
      // No og:url here: every page would inherit it (Privacy claiming to be
      // the home page). Pages that need one set it; without it, networks
      // use the URL that was shared, which is right.
      // The OG image itself is the 1200x630 card composed in
      // scripts/build-og-image.py and dropped at src/app/opengraph-image.png.
      // Next.js App Router auto-discovers that file and emits the right
      // <meta property="og:image"> tags. No need to repeat it here.
    },
    twitter: {
      card: "summary_large_image",
      title: t.seo.ogTitle,
      description: t.seo.ogDescription,
      // Same story for Twitter — src/app/twitter-image.png is picked up
      // automatically and overrides the openGraph image for Twitter cards.
    },
  };
}

// Paper-cream browser/status-bar chrome, matching the manifest theme so
// the installed cookbook app doesn't open under a default-black bar.
export const viewport: Viewport = {
  themeColor: "#F4EDE0",
};

/**
 * LocalBusiness JSON-LD. Lifts the brand from a "page" into a Knowledge
 * Panel candidate: Google reads this and can render the rich result in
 * search + maps + AI overviews. The Person embed lets Nick himself show
 * up as the founder of the business when someone searches the name.
 */
const businessJsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${SITE_URL}/#business`,
  name: "TOORN at table",
  alternateName: "Toorn at table",
  description:
    "Private chef serving the Costa del Sol. Private dinners, villa weeks, workshops and open-booking events by Michelin-trained chef Nick Toorn.",
  url: SITE_URL,
  logo: `${SITE_URL}/icon.png`,
  image: `${SITE_URL}/opengraph-image.png`,
  telephone: "+34607143631",
  email: "info@studiotoorn.com",
  priceRange: "€€€",
  foundingDate: "2023",
  founder: {
    "@type": "Person",
    name: "Nick Toorn",
    jobTitle: "Private Chef",
    image: `${SITE_URL}/images/nick-portrait.jpg`,
    knowsLanguage: ["en", "es", "nl"],
    nationality: { "@type": "Country", name: "Netherlands" },
  },
  address: {
    "@type": "PostalAddress",
    addressRegion: "Andalucía",
    addressCountry: "ES",
    addressLocality: "Costa del Sol",
  },
  areaServed: [
    { "@type": "Place", name: "Marbella" },
    { "@type": "Place", name: "Estepona" },
    { "@type": "Place", name: "Sotogrande" },
    { "@type": "Place", name: "Málaga" },
    { "@type": "Place", name: "Mijas" },
    { "@type": "Place", name: "Coín" },
    { "@type": "Place", name: "Benahavís" },
    { "@type": "Place", name: "Costa del Sol" },
  ],
  geo: {
    "@type": "GeoCoordinates",
    latitude: 36.51,
    longitude: -4.88,
  },
  sameAs: [
    "https://www.instagram.com/toornattable",
    "https://www.tiktok.com/@toornattable",
    "https://www.facebook.com/profile.php?id=61590121961495",
  ],
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+34607143631",
    contactType: "customer service",
    email: "info@studiotoorn.com",
    availableLanguage: ["English", "Spanish", "Dutch"],
  },
  makesOffer: [
    {
      "@type": "Offer",
      name: "Private dinner",
      description:
        "A private chef cooking one bespoke menu at your home or villa for an evening. Groceries included.",
      priceSpecification: {
        "@type": "UnitPriceSpecification",
        minPrice: ownPricing.fromPerGuestEur ?? undefined,
        priceCurrency: "EUR",
        valueAddedTaxIncluded: true,
        unitText: "guest",
      },
    },
    {
      "@type": "Offer",
      name: "Villa takeover",
      description:
        "A full week of dinners (and optional lunches / breakfasts) at your villa.",
    },
    {
      "@type": "Offer",
      name: "Cooking workshop",
      description:
        "Hands-on small-group workshops in your kitchen or mine.",
    },
    {
      "@type": "Offer",
      name: "Open-booking events",
      description:
        "Dinners hosted by Nick at rotating locations on the Costa del Sol.",
    },
  ],
};

// Enumerate the locales so Next can statically prerender each language tree.
export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  const { locale } = await params;
  // Junk first segments (/xx, typos) get a 404 rather than English content.
  if (!isLocale(locale)) notFound();
  // Set the per-request locale BEFORE any child (nav, footer, page, the deep
  // server components that call getDictionary()) renders.
  setRequestLocale(locale);

  return (
    <html lang={locale} className={cn(fontVariables, "h-full antialiased")}>
      <head>
        {/* Preconnect to the GA4 endpoints before the gtag script
            requests them. Saves the DNS lookup + TLS handshake on
            first contact, ~100-200 ms on a cold mobile cellular
            connection. dns-prefetch is the fallback for browsers
            that don't honour preconnect. */}
        <link
          rel="preconnect"
          href="https://www.googletagmanager.com"
          crossOrigin="anonymous"
        />
        <link
          rel="preconnect"
          href="https://www.google-analytics.com"
          crossOrigin="anonymous"
        />
        {/* Before first paint: every page but the home page, and a visitor
            who already saw the preloader this session, skips it at once (no black curtain while JS boots), and
            the hero intro plays without waiting for it. */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add(\"js\");try{if(!/^\\/(es|nl)?\\/?$/.test(location.pathname)||sessionStorage.getItem(\"toorn-preloader-shown\"))document.documentElement.classList.add(\"preloader-skip\")}catch(e){}",
          }}
        />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://www.google-analytics.com" />
      </head>
      <body className="relative min-h-full flex flex-col bg-cream text-ink font-serif">
        {/* Skip link — first focusable element on the page. Hidden until a
            keyboard user tabs to it, then it drops in at top-left and jumps
            past the nav straight to <main>. */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[1000] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:font-mono focus:text-[11px] focus:uppercase focus:tracking-[0.22em] focus:text-cream"
        >
          {locale === "es"
            ? "Saltar al contenido"
            : locale === "nl"
              ? "Naar de inhoud"
              : "Skip to content"}
        </a>
        {/* LocalBusiness structured data. Google parses this on first
            crawl and uses it for the Knowledge Panel, rich results in
            SERP, and the AI-overview answer card. Inlined here so it
            ships on every route (the long-tail /privacy and /terms
            pages also benefit from the brand entity context). */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(businessJsonLd) }}
        />
        {/* Google Consent Mode v2 — runs BEFORE gtag.js so the default
            state is `denied` for every storage category. GA4 will load
            but stay inert until the CookieConsent banner posts an
            update. EU visitors land on an analytics-silent site by
            default, matching AEPD + EDPB guidance. */}
        <Script id="ga-consent-default" strategy="beforeInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            window.gtag = gtag;
            gtag('consent', 'default', {
              analytics_storage: 'denied',
              ad_storage: 'denied',
              ad_user_data: 'denied',
              ad_personalization: 'denied',
              wait_for_update: 500,
            });
          `}
        </Script>
        {/* Google Analytics 4 — loaded with `afterInteractive` so it
            never blocks first paint, never delays Lenis/framer-motion
            startup, and ships after hydration. The Next <Script>
            wrapper deduplicates across client-side navigations and
            keeps the gtag init out of React's render cycle. */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-WMXDMHKFCV"
          strategy="lazyOnload"
        />
        <Script id="ga-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-WMXDMHKFCV', { anonymize_ip: true });
          `}
        </Script>

        <LocaleProvider initialLocale={locale}>
          <SmoothScroll>
            <PaperBackground />
            <GrainOverlay />
            <NavBar />
            <main id="main-content" className="relative z-10 flex flex-1 flex-col">{children}</main>
            <Footer />
            <StickerProvider />
            <CustomCursor />
          </SmoothScroll>
          <Preloader />
          <CookieConsent />
          <ContactNudge />
          <ServiceWorkerRegistrar />
          <AnalyticsEvents />
          <RevealObserver />
        </LocaleProvider>
      </body>
    </html>
  );
}
