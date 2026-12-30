"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import { useLocale, useT } from "@/i18n/client";
import { localizedHref, stripLocalePrefix } from "@/i18n/config";
import { LanguageSwitcher } from "./LanguageSwitcher";

export function NavBar() {
  const t = useT();
  const locale = useLocale();
  const reduceMotion = useReducedMotion();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  // Reading-progress hairline under the bar: a tattoo-red line that fills
  // left to right as the visitor moves through the page. A light spring
  // takes the digital edge off; reduced-motion visitors get the raw
  // scroll value (scrubbed, never autonomous, so it stays honest).
  const { scrollYProgress } = useScroll();
  const sprungProgress = useSpring(scrollYProgress, {
    stiffness: 130,
    damping: 28,
    mass: 0.35,
  });
  const progressScaleX = reduceMotion ? scrollYProgress : sprungProgress;

  // Nav links use absolute "/#section" hrefs. An absolute (leading-slash)
  // href lets Next's <Link> replace the whole path + hash, so it behaves
  // the same on the home page (in-page scroll) and from /privacy, /terms,
  // /the-table (SPA hop home, then scroll to the section). Relative
  // "#section" hrefs are avoided on purpose: Next appends them to the
  // current hash and produces a broken doubled fragment like
  // /#contact#contact that scrolls nowhere.
  const isHome = stripLocalePrefix(pathname) === "/";

  // Dark mode for the bar itself: whenever a section marked
  // `data-nav-dark` (the evening act, the footer) slides under the bar,
  // the bar turns night-black with cream type instead of hanging there as
  // a pale smear over the dark room. The observer's root is shrunk to the
  // top 8% of the viewport, roughly the bar's own band.
  // Stored per path, so a dark flag can never leak onto the next page.
  const [darkOn, setDarkOn] = useState<string | null>(null);
  const dark = darkOn === pathname;
  useEffect(() => {
    const targets = document.querySelectorAll("[data-nav-dark]");
    if (targets.length === 0) return;
    const under = new Set<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) under.add(e.target);
          else under.delete(e.target);
        }
        setDarkOn(under.size > 0 ? pathname : null);
      },
      { rootMargin: "0px 0px -92% 0px" },
    );
    targets.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);

  // The mobile sheet must close when a section is picked, and also when
  // the visitor rotates to landscape / resizes up past xl where the
  // inline links are visible instead. Close on Escape too — small
  // keyboard niceties that make sticky-mobile-nav not feel cheap.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1280) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  // The full sitemap. On xl+ it spreads inline in the bar; below xl
  // it lives behind a hamburger that slides a sheet down from the
  // bottom of the bar. Touch visitors get the same direct-jump
  // navigation desktop users have.
  const links: {
    href: string;
    label: string;
    /** Highlighted as the primary "order" action. */
    highlight?: boolean;
  }[] = [
    { href: "/#about", label: t.nav.aboutNick },
    { href: "/#services", label: t.nav.services },
    { href: "/#travels", label: t.nav.travels },
    { href: "/#cookbook", label: t.nav.cookbook },
    { href: "/tasting-menu", label: t.nav.tastingMenu },
    { href: "/#events", label: t.nav.events },
    { href: "/reviews", label: t.nav.reviews },
    { href: "/the-table", label: t.nav.theTable, highlight: true },
    { href: "/#contact", label: t.nav.contact },
  ];

  return (
    <nav
      data-dark={dark && !open ? "" : undefined}
      className="group/nav sticky top-0 z-50 w-full backdrop-blur-md"
    >
      <div className="relative flex items-center justify-between gap-2 border-b border-ink/10 bg-cream/75 px-4 py-3 font-mono text-[10px] uppercase tracking-[0.18em] text-ink/70 transition-colors duration-500 group-data-[dark]/nav:border-cream/10 group-data-[dark]/nav:bg-night/75 group-data-[dark]/nav:text-cream/70 sm:gap-3 sm:px-10 sm:py-5 sm:tracking-[0.22em] sm:text-[11px] lg:px-6 lg:tracking-[0.15em] min-[1400px]:px-10 min-[1400px]:tracking-[0.22em]">
        <motion.div
          aria-hidden
          className="absolute inset-x-0 bottom-[-1px] h-[2px] origin-left bg-tattoo-red"
          style={{ scaleX: progressScaleX }}
        />
        <Link
          href={localizedHref(isHome ? "/#hero" : "/", locale)}
          aria-label="TOORN at table · back to top"
          onClick={() => setOpen(false)}
          className="group flex min-w-0 items-center gap-2.5 lg:shrink-0 font-medium text-ink transition-colors hover:text-tattoo-red group-data-[dark]/nav:text-cream sm:gap-3"
        >
          <Image
            src="/images/chef_skull_knife_transparent.png"
            alt=""
            width={785}
            height={800}
            sizes="40px"
            priority
            className="h-7 w-auto shrink-0 transition-transform duration-300 group-hover:rotate-[-4deg] sm:h-8"
          />
          <span className="truncate xl:max-[1450px]:hidden">TOORN at table</span>
        </Link>
        <div className="flex items-center gap-3 sm:gap-6 lg:gap-4 min-[1400px]:gap-6">
          {/* Nine links: the wordmark yields to the skull on narrower desktops.
              The full menu stays accessible in the sheet below xl. */}
          <ul className="hidden xl:flex items-center gap-2 min-[1500px]:gap-5">
            {links.map((link, i) => (
              <li
                key={link.href}
                className="flex items-center gap-2 min-[1500px]:gap-5"
              >
                {i > 0 && (
                  <span aria-hidden className="text-ink/30 group-data-[dark]/nav:text-cream/25">
                    ·
                  </span>
                )}
                <Link
                  href={localizedHref(link.href, locale)}
                  className={`whitespace-nowrap transition-colors ${
                    link.highlight
                      ? "font-medium text-tattoo-red hover:text-ink group-data-[dark]/nav:hover:text-cream"
                      : "hover:text-tattoo-red"
                  }`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <LanguageSwitcher />
          <button
            type="button"
            aria-label={open ? t.nav.menuClose : t.nav.menuOpen}
            aria-expanded={open}
            aria-controls="mobile-nav-sheet"
            onClick={() => setOpen((v) => !v)}
            className="relative inline-flex h-9 w-9 items-center justify-center rounded-full border border-ink/15 bg-cream-warm/40 text-ink transition-colors hover:border-ink/30 hover:bg-cream-warm group-data-[dark]/nav:border-cream/20 group-data-[dark]/nav:bg-cream/5 group-data-[dark]/nav:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-tattoo-red focus-visible:ring-offset-2 focus-visible:ring-offset-cream xl:hidden"
          >
            {/* Two crossing strokes that morph between bars and an X.
                Pure SVG so it never animates the DOM, only paint. */}
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              aria-hidden
              className="transition-transform duration-200"
            >
              <motion.path
                d="M1 4 H13"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                animate={
                  open
                    ? { d: "M2 2 L12 12", opacity: 1 }
                    : { d: "M1 4 H13", opacity: 1 }
                }
                transition={{ duration: reduceMotion ? 0 : 0.22 }}
              />
              <motion.path
                d="M1 10 H13"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                animate={
                  open
                    ? { d: "M12 2 L2 12", opacity: 1 }
                    : { d: "M1 10 H13", opacity: 1 }
                }
                transition={{ duration: reduceMotion ? 0 : 0.22 }}
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile sheet — slides down out of the bar with a backdrop blur
          that doesn't block the underlying scroll position (sheet
          dismisses on link tap or backdrop tap). */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="backdrop"
              role="presentation"
              onClick={() => setOpen(false)}
              className="fixed inset-0 top-[3.25rem] z-40 bg-ink/30 backdrop-blur-[2px] xl:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduceMotion ? 0 : 0.18 }}
            />
            <motion.div
              key="sheet"
              id="mobile-nav-sheet"
              role="dialog"
              aria-modal="true"
              aria-label={t.nav.menuOpen}
              className="absolute left-0 right-0 top-full z-50 max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-ink/10 bg-cream shadow-[0_18px_36px_-18px_rgba(20,16,12,0.35)] xl:hidden"
              initial={{ y: -12, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -12, opacity: 0 }}
              transition={{
                duration: reduceMotion ? 0 : 0.24,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              <ul className="flex flex-col py-3 font-mono text-[11px] uppercase tracking-[0.22em] text-ink/80">
                {links.map((link, i) => (
                  <li key={link.href}>
                    <Link
                      href={localizedHref(link.href, locale)}
                      onClick={() => setOpen(false)}
                      className={`flex items-center justify-between px-5 py-3.5 transition-colors hover:bg-cream-warm active:bg-cream-warm sm:px-6 ${
                        link.highlight
                          ? "text-tattoo-red"
                          : "hover:text-tattoo-red"
                      }`}
                    >
                      <span className="truncate">{link.label}</span>
                      <span
                        aria-hidden
                        className="ml-3 font-mono text-[10px] tracking-[0.3em] text-ink/70"
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </nav>
  );
}
