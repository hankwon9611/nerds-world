// Single source of truth for temporary TEST checkout prices.
// Update prices here when the real selling price is confirmed.
export const PRODUCT_CATALOG = {
  hoom: { name: "HOOM OBJECTS", price: 100_000, image: "/shop/hoom/hoom01.webp", color: "#a2a9e0" },
  zizi: { name: "ZIZI OBJECTS", price: 100_000, image: "/shop/zizi/zizi01.webp", color: "#e0add1" },
  woom: { name: "WOOM OBJECTS", price: 100_000, image: "/shop/woom/woom01.webp", color: "#9ad0e7" },
} as const;

export type ProductId = keyof typeof PRODUCT_CATALOG;
export const MIN_QUANTITY = 1;
export const MAX_QUANTITY = 99;

export function isProductId(value: unknown): value is ProductId {
  return typeof value === "string" && Object.prototype.hasOwnProperty.call(PRODUCT_CATALOG, value);
}

export function isValidQuantity(value: unknown): value is number {
  return typeof value === "number" && Number.isInteger(value) && value >= MIN_QUANTITY && value <= MAX_QUANTITY;
}

export function calculateAmount(productId: ProductId, quantity: number): number {
  return PRODUCT_CATALOG[productId].price * quantity;
}

export function won(value: number): string {
  return `₩${value.toLocaleString("ko-KR")}`;
}
