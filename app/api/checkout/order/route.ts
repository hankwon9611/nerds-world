import { NextResponse } from "next/server";
import { isProductId, isValidQuantity, PRODUCT_CATALOG } from "../../../../lib/shop-pricing";
import { assertTestPaymentConfigured, createSignedOrder } from "../../../../lib/signed-order";

export const runtime = "nodejs";

export async function POST(request: Request) {
  try {
    assertTestPaymentConfigured(); // Refuse live keys. Explicitly test-only.
    const body: unknown = await request.json();
    if (!body || typeof body !== "object") {
      return NextResponse.json({ message: "잘못된 요청입니다." }, { status: 400 });
    }
    const { productId, quantity } = body as Record<string, unknown>;
    if (!isProductId(productId) || !isValidQuantity(quantity)) {
      return NextResponse.json({ message: "상품 또는 수량을 확인해 주세요." }, { status: 400 });
    }
    const order = createSignedOrder(productId, quantity);
    return NextResponse.json({ ...order, orderName: `${PRODUCT_CATALOG[productId].name} x ${quantity}` }, {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (error) {
    console.error("Test order setup error:", error instanceof Error ? error.message : "unknown");
    return NextResponse.json({ message: "테스트 결제 키와 환경 설정을 확인해 주세요." }, { status: 503 });
  }
}
