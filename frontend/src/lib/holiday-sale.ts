// Holiday sale — shapes from GET /api/promotions/holiday plus cart helpers.
// Prices always come from the API (USD cents), so the page shows what checkout charges.
import type { CartProduct } from "@/store/cart";

export const HOLIDAY_PATH = "/holiday-sale";
/** Cart line ids of holiday bundles and gift sets (must match backend promo.BUNDLE_PREFIX). */
export const HOLIDAY_SET_PREFIX = "holiday-set:";

export type DealProduct = {
  id: string;
  slug: string;
  name: string;
  image: string;
  regularPrice: number; // USD cents
  price: number; // holiday price, USD cents
  stock: number;
};

export type DealBundle = {
  id: string; // cart line id: "holiday-set:<key>"
  key: string;
  kind: "bundle" | "gift";
  name: string;
  subtitle: string;
  image: string;
  badge: string | null;
  items: DealProduct[];
  regularPrice: number;
  price: number;
  stock: number;
};

export type HolidaySale = {
  live: boolean;
  startsAt: string;
  endsAt: string;
  singlePct: number;
  bundlePct: number;
  products: DealProduct[];
  bundles: DealBundle[];
};

export const shortName = (name: string) => name.replace(/^Dermisque\s+/i, "");

export const productCartItem = (p: DealProduct, image = p.image): CartProduct => ({
  id: p.id,
  slug: p.slug,
  name: p.name,
  price: p.price,
  image,
  stock: p.stock,
});

export const bundleCartItem = (b: DealBundle): CartProduct => ({
  id: b.id,
  slug: b.key,
  name: `${b.name} (Holiday ${b.kind === "gift" ? "gift set" : "bundle"})`,
  price: b.price,
  image: b.image,
  stock: b.stock,
});

/** Where a bag line links to: holiday sets live on the sale page, everything else on its product page. */
export const cartItemHref = (item: { id: string; slug: string }) =>
  item.id.startsWith(HOLIDAY_SET_PREFIX) ? `${HOLIDAY_PATH}#bundles` : `/product/${item.slug}`;
