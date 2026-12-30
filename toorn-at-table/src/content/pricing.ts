/**
 * Nick's own starting price. Leave `null` until he has given the number:
 * the site never shows a guessed price. Once `fromPerGuestEur` is set, the
 * Marbella page shows it above the market table, the cost FAQ leads with
 * it and the Service schema carries a matching offer.
 */
export const ownPricing: {
  fromPerGuestEur: number | null;
  /** Smallest group that price applies to. */
  minimumGuests: number | null;
} = {
  fromPerGuestEur: null,
  minimumGuests: null,
};

/** The day the market prices in area-guide.ts were read from the sources. */
export const MARKET_PRICES_CHECKED = "2026-12-30";
