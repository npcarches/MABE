// Package prices and photo counts, used by the pricing tables, home teasers and the estimator.
// Prices are in VND, excluding VAT. Package names and labels live in the messages (pricing.tiers).

export type PricedService = "look" | "cat";
export type Tier = "standard" | "advanced";

export interface Package {
  /** Price per look (lookbook) or per SKU (catalog). */
  price: number;
  /** Photos delivered per look / SKU. */
  photos: number;
}

export const PACKAGES: Record<PricedService, Record<Tier, Package>> = {
  look: {
    standard: { price: 600_000, photos: 4 },
    advanced: { price: 750_000, photos: 6 },
  },
  cat: {
    standard: { price: 400_000, photos: 4 },
    advanced: { price: 500_000, photos: 6 },
  },
};

/** Volume discount per shoot (lookbook and catalog): the highest tier whose `min` number of looks / SKUs is reached. */
export const VOLUME_DISCOUNTS = [
  { min: 15, rate: 0.05 },
  { min: 20, rate: 0.1 },
] as const;

/** Long-term subscription discount (any service): contracts of at least `months` months. */
export const LONG_TERM_DISCOUNT = { months: 3, rate: 0.15 } as const;

export type DiscountKind = "volume" | "longTerm";

/** Volume discount rate for a number of looks (0 below the first tier). */
export const volumeRate = (looks: number) =>
  VOLUME_DISCOUNTS.reduce(
    (rate, t) => (looks >= t.min ? Math.max(rate, t.rate) : rate),
    0,
  );

/**
 * Discount on the list price. Volume and long-term discounts do not stack: the higher one applies.
 * total = count × price × (1 − rate)
 */
export function discount(
  _service: PricedService,
  count: number,
  longTerm: boolean,
): { rate: number; kind: DiscountKind | null } {
  const volume = volumeRate(count);
  const term = longTerm ? LONG_TERM_DISCOUNT.rate : 0;
  if (term === 0 && volume === 0) return { rate: 0, kind: null };
  return term >= volume
    ? { rate: term, kind: "longTerm" }
    : { rate: volume, kind: "volume" };
}

/** Smallest booking we accept, in looks (lookbook) or SKUs (catalog). The estimator never goes below it. */
export const MIN_QTY: Record<PricedService, number> = { look: 5, cat: 5 };

/** Share of the total paid upfront to hold the shoot date. */
export const DEPOSIT_RATE = 0.5;
