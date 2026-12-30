"use client";

import { useEffect } from "react";

const TARGETS = "[data-reveal]:not([data-in]), [data-reveal-words]:not([data-in])";

/**
 * One IntersectionObserver for every <Reveal> and <RevealWords> on the
 * site. It marks an element with `data-in` the first time it scrolls into
 * view; CSS does the rest. The MutationObserver picks up elements that
 * arrive later (page changes, overlays, filters).
 */
export function RevealObserver() {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.setAttribute("data-in", "");
          io.unobserve(e.target);
        }
      },
      // The huge top margin counts everything above the screen as seen, so
      // a fast fling or an anchor jump never leaves hidden text behind.
      { rootMargin: "100000px 0px -11% 0px" },
    );
    const watch = (root: ParentNode) =>
      root.querySelectorAll(TARGETS).forEach((el) => io.observe(el));

    watch(document);
    const mo = new MutationObserver((records) => {
      for (const r of records) {
        r.addedNodes.forEach((n) => {
          if (!(n instanceof Element)) return;
          if (n.matches(TARGETS)) io.observe(n);
          watch(n);
        });
      }
    });
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  return null;
}
