import type { CSSProperties, JSX, ReactNode } from "react";

/**
 * Scroll reveals, drawn in CSS (globals.css, "Scroll reveals") and switched
 * on by the one observer in RevealObserver. No "use client" on purpose: the
 * home page has well over a hundred of these, and as motion components each
 * one had to be hydrated separately, which kept a phone's main thread busy.
 */

/** Block reveal: fades and slides up when it scrolls into view. */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  duration = 0.9,
  className,
  as: As = "div",
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  duration?: number;
  className?: string;
  as?: keyof JSX.IntrinsicElements;
}) {
  const Tag = As as "div";
  const style: Record<string, string> = {};
  if (delay) style["--reveal-delay"] = `${delay}s`;
  if (y !== 28) style["--reveal-y"] = `${y}px`;
  if (duration !== 0.9) style["--reveal-duration"] = `${duration}s`;
  return (
    <Tag data-reveal="" className={className} style={style as CSSProperties}>
      {children}
    </Tag>
  );
}

/**
 * Word-by-word reveal: each word slides up from below a clip line. Best for
 * big display headlines. The extra bottom padding keeps italic descenders
 * from being clipped.
 */
export function RevealWords({
  text,
  className,
  as: Tag = "span",
  delayStart = 0,
}: {
  text: string;
  className?: string;
  as?: "span" | "h1" | "h2" | "h3" | "p";
  delayStart?: number;
}) {
  const words = text.split(/\s+/);
  return (
    <Tag data-reveal-words="" className={className}>
      {words.map((w, i) => (
        <span
          key={i}
          className="inline-flex overflow-hidden align-baseline"
          style={{ paddingBottom: "0.16em", marginBottom: "-0.16em" }}
        >
          <span
            className="inline-block whitespace-pre"
            style={{ transitionDelay: `${(delayStart + i * 0.08).toFixed(2)}s` }}
          >
            {w}
            {i < words.length - 1 ? " " : ""}
          </span>
        </span>
      ))}
    </Tag>
  );
}
