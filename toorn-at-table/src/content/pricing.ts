/**
 * Nick's own starting price, given by him on 30 December 2026: from 185 euro
 * per guest, VAT and groceries always included. `null` hides it. It drives the line
 * above the market table, the Service schema and the offer on the home page.
 * The same number is also written out in the copy: areas.ts and
 * area-guide.ts, the dictionaries (services, FAQ, terms) and llms.txt.
 * Change it there too.
 */
export const ownPricing: {
  fromPerGuestEur: number | null;
  /** Smallest group that price applies to. */
  minimumGuests: number | null;
} = {
  fromPerGuestEur: 185,
  minimumGuests: null,
};

/** The day the market prices in area-guide.ts were read from the sources. */
export const MARKET_PRICES_CHECKED = "2026-12-30";
