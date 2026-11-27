// SERVER ONLY. Tamper-evident temporary order IDs for test payments.
// Not a substitute for persistent DB order tracking in a production store.
import { createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { calculateAmount, isProductId, isValidQuantity, type ProductId } from "./shop-pricing";

const ORDER_TTL_SECONDS = 20 * 60;

function signingSecret(): string {
  const secret = process.env.ORDER_SIGNING_SECRET || "";
  if (secret.length < 32) throw new Error("ORDER_SIGNING_SECRET must contain at least 32 characters.");
  return secret;
}

function signature(payload: string): string {
  return createHmac("sha256", signingSecret()).update(payload).digest("hex").slice(0, 20);
}

export function createSignedOrder(productId: ProductId, quantity: number) {
  if (!isValidQuantity(quantity)) throw new Error("Invalid quantity");
  const issuedAt = Math.floor(Date.now() / 1000).toString(36);
  const nonce = randomBytes(6).toString("hex");
  const unsigned = `uw-${productId}-${quantity.toString(36)}-${issuedAt}-${nonce}`;
  const orderId = `${unsigned}-${signature(unsigned)}`;
  return {
    orderId,
    productId,
    quantity,
    amount: calculateAmount(productId, quantity),
  };
}

export function verifySignedOrder(orderId: unknown) {
  if (typeof orderId !== "string") return null;
  const match = /^uw-(hoom|zizi|woom)-([0-9a-z]+)-([0-9a-z]+)-([0-9a-f]{12})-([0-9a-f]{20})$/.exec(orderId);
  if (!match) return null;

  const productId = match[1];
  const quantity = Number.parseInt(match[2], 36);
  const issuedAt = Number.parseInt(match[3], 36);
  if (!isProductId(productId) || !isValidQuantity(quantity) || !Number.isSafeInteger(issuedAt)) return null;
  const age = Math.floor(Date.now() / 1000) - issuedAt;
  if (age < -60 || age > ORDER_TTL_SECONDS) return null;

  const unsigned = orderId.slice(0, -(match[5].length + 1));
  const expected = Buffer.from(signature(unsigned), "hex");
  const actual = Buffer.from(match[5], "hex");
  if (expected.length !== actual.length || !timingSafeEqual(expected, actual)) return null;
  return { orderId, productId, quantity, amount: calculateAmount(productId, quantity) };
}

export function assertTestPaymentConfigured() {
  const client = process.env.NEXT_PUBLIC_TOSS_CLIENT_KEY ?? "";
  const secret = process.env.TOSS_SECRET_KEY ?? "";
  if (!client.startsWith("test_gck_") || !secret.startsWith("test_gsk_")) {
    throw new Error("TEST PAYMENT ONLY: both Toss client and secret test keys are required.");
  }
  signingSecret();
  return secret;
}
