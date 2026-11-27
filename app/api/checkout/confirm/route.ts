import { NextResponse } from "next/server";
import { assertTestPaymentConfigured, verifySignedOrder } from "../../../../lib/signed-order";
import { PRODUCT_CATALOG } from "../../../../lib/shop-pricing";

export const runtime = "nodejs";

type TossPayment = {
  status?: string;
  orderId?: string;
  totalAmount?: number;
  paymentKey?: string;
  approvedAt?: string;
  method?: string;
  code?: string;
  message?: string;
};

export async function POST(request: Request) {
  let secret: string;
  try {
    secret = assertTestPaymentConfigured();
  } catch {
    return NextResponse.json({ message: "테스트 결제 설정이 필요합니다." }, { status: 503 });
  }

  let body: unknown;
  try { body = await request.json(); }
  catch { return NextResponse.json({ message: "잘못된 요청입니다." }, { status: 400 }); }
  if (!body || typeof body !== "object") {
    return NextResponse.json({ message: "잘못된 결제 데이터입니다." }, { status: 400 });
  }
  const { paymentKey, orderId, amount } = body as Record<string, unknown>;
  const order = verifySignedOrder(orderId);
  if (!order || typeof paymentKey !== "string" || !paymentKey || typeof amount !== "number" || amount !== order.amount) {
    return NextResponse.json({ message: "주문번호 또는 결제금액이 일치하지 않습니다." }, { status: 400 });
  }

  try {
    const response = await fetch("https://api.tosspayments.com/v1/payments/confirm", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Basic ${Buffer.from(`${secret}:`).toString("base64")}`,
      },
      body: JSON.stringify({ paymentKey, orderId, amount: order.amount }),
      cache: "no-store",
      signal: AbortSignal.timeout(15000),
    });
    const payment = (await response.json()) as TossPayment;
    if (!response.ok) {
      console.error("Toss approval rejected:", payment.code || response.status);
      return NextResponse.json({ message: payment.message || "결제 승인에 실패했습니다." }, { status: 502 });
    }
    if (payment.status !== "DONE" || payment.orderId !== order.orderId || payment.totalAmount !== order.amount) {
      console.error("Payment confirmation payload mismatch");
      return NextResponse.json({ message: "결제 승인 결과 확인에 실패했습니다. 고객센터에서 결제 내역을 확인해 주세요." }, { status: 502 });
    }
    // TEST ONLY: for real sales, persist verified paymentKey, orderId, buyer,
    // shipping address, payment status and fulfillment state in a database.
    return NextResponse.json({
      confirmed: true,
      productName: PRODUCT_CATALOG[order.productId].name,
      quantity: order.quantity,
      totalAmount: order.amount,
      orderId: order.orderId,
      approvedAt: payment.approvedAt ?? null,
      method: payment.method ?? null,
    }, { headers: { "Cache-Control": "no-store" } });
  } catch (error) {
    console.error("Toss approval request failed:", error instanceof Error ? error.message : "unknown");
    return NextResponse.json({ message: "결제 확인 중 연결 오류가 발생했습니다. 결제 내역을 확인해 주세요." }, { status: 502 });
  }
}
