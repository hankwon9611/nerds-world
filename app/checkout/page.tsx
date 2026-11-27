"use client";

import Script from "next/script";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";
import { calculateAmount, isProductId, isValidQuantity, PRODUCT_CATALOG, won } from "../../lib/shop-pricing";

type TossWidgets = {
  setAmount: (amount: { currency: "KRW"; value: number }) => Promise<void>;
  renderPaymentMethods: (options: { selector: string; variantKey: string }) => Promise<unknown>;
  renderAgreement: (options: { selector: string; variantKey: string }) => Promise<unknown>;
  requestPayment: (options: {
    orderId: string;
    orderName: string;
    successUrl: string;
    failUrl: string;
    customerName?: string;
    customerEmail?: string;
  }) => Promise<unknown>;
};
type TossJs = ((clientKey: string) => {
  widgets: (options: { customerKey: string }) => TossWidgets;
}) & { ANONYMOUS: string };

declare global { interface Window { TossPayments?: TossJs } }

function CheckoutContent() {
  const router = useRouter();
  const params = useSearchParams();
  const candidate = params.get("habitat");
  const quantityCandidate = Number(params.get("quantity"));
  const valid = isProductId(candidate) && isValidQuantity(quantityCandidate);
  const productId = valid ? candidate : "hoom";
  const quantity = valid ? quantityCandidate : 1;
  const product = PRODUCT_CATALOG[productId];
  const total = calculateAmount(productId, quantity);
  const clientKey = process.env.NEXT_PUBLIC_TOSS_CLIENT_KEY || "";
  const isTestKey = clientKey.startsWith("test_gck_");

  const [scriptReady, setScriptReady] = useState(false);
  const [widgetReady, setWidgetReady] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const widgetsRef = useRef<TossWidgets | null>(null);
  const initPromiseRef = useRef<Promise<void> | null>(null);

  useEffect(() => {
    if (!scriptReady || !valid || !isTestKey || !window.TossPayments) return;
    if (!initPromiseRef.current) {
      initPromiseRef.current = (async () => {
        const api = window.TossPayments!(clientKey);
        const widgets = api.widgets({ customerKey: window.TossPayments!.ANONYMOUS });
        widgetsRef.current = widgets;
        await widgets.setAmount({ currency: "KRW", value: total });
        await Promise.all([
          widgets.renderPaymentMethods({ selector: "#uh-payment-methods", variantKey: "DEFAULT" }),
          widgets.renderAgreement({ selector: "#uh-payment-agreement", variantKey: "DEFAULT" }),
        ]);
      })();
    }
    // Shared init promise avoids duplicate SDK rendering in React StrictMode.
    let active = true;
    initPromiseRef.current.then(
      () => { if (active) setWidgetReady(true); },
      (cause) => {
        console.error("Payment widget render failed", cause);
        if (active) setError("결제 UI를 불러오지 못했어요. 토스 테스트 키와 연동 방식을 확인해 주세요.");
      },
    );
    return () => { active = false; };
  }, [scriptReady, valid, isTestKey, clientKey, total]);

  async function handlePayment() {
    if (!valid || !widgetReady || !widgetsRef.current || loading) return;
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/checkout/order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        cache: "no-store",
        body: JSON.stringify({ productId, quantity }),
      });
      const result = await response.json() as { amount?: number; orderId?: string; orderName?: string; message?: string };
      if (!response.ok || typeof result.amount !== "number" || !result.orderId || !result.orderName) {
        throw new Error(result.message || "주문을 준비하지 못했어요.");
      }
      if (result.amount !== total) throw new Error("표시된 금액과 서버의 주문 금액이 다릅니다.");
      await widgetsRef.current.requestPayment({
        orderId: result.orderId,
        orderName: result.orderName,
        successUrl: `${window.location.origin}/checkout/success`,
        failUrl: `${window.location.origin}/checkout/fail`,
        ...(customerName.trim() ? { customerName: customerName.trim() } : {}),
        ...(customerEmail.trim() ? { customerEmail: customerEmail.trim() } : {}),
      });
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "결제 요청에 실패했어요.");
      setLoading(false);
    }
  }

  if (!valid) {
    return (
      <main className="invalid-order">
        <h1>INVALID ORDER</h1>
        <p>상품이나 수량 정보가 올바르지 않아요.</p>
        <button type="button" onClick={() => router.push("/")}>BACK TO WORLD ↗</button>
        <style jsx>{`.invalid-order{min-height:100dvh;display:grid;place-content:center;text-align:center;background:#24233e;color:white;font-family:Arial,sans-serif;gap:14px}.invalid-order h1{font-weight:400}.invalid-order button{background:white;color:#28233e;border:0;padding:15px;cursor:pointer}`}</style>
      </main>
    );
  }

  return (
    <main className="checkout-page" style={{ background: product.color }}>
      <Script src="https://js.tosspayments.com/v2/standard" strategy="afterInteractive"
        onLoad={() => setScriptReady(true)}
        onError={() => setError("결제 서비스를 불러오지 못했어요. 네트워크를 확인해 주세요.")}
      />
      <header className="checkout-header">
        <button type="button" onClick={() => router.push(`/shop/${productId}`)}>← BACK TO {productId.toUpperCase()}</button>
        <span>UH.. WORLD / CHECKOUT</span>
      </header>
      <div className="checkout-grid">
        <section className="product-side">
          <div className="ambient" aria-hidden="true" />
          <div className="product-side-inner">
            <p className="eyebrow">01 / AN OBJECT FROM ANOTHER WORLD</p>
            <div className="image-wrap"><img src={product.image} alt={`${product.name} product`} /></div>
            <h1>{product.name}</h1>
            <p>A little piece of this world, for yours.</p>
            <div className="line" />
            <div className="money-row"><span>UNIT PRICE</span><strong>{won(product.price)}</strong></div>
            <div className="money-row"><span>QUANTITY</span><strong>{quantity}</strong></div>
            <div className="money-row total"><span>TOTAL</span><strong>{won(total)}</strong></div>
            <small>테스트용 임시 가격입니다. 실제 배송비·세금·판매 조건은 판매 시작 전에 확정해야 합니다.</small>
          </div>
        </section>
        <section className="payment-side">
          <div className="payment-inner">
            <p className="eyebrow">02 / BRING IT HOME</p>
            <h2>CHECKOUT<span>.</span></h2>
            <p className="payment-intro">카드 결제 단계입니다. 카드번호는 토스페이먼츠의 보안 결제창에서 입력합니다.</p>
            <div className="test-badge">TEST PAYMENT · 실제 금액 출금 없음</div>
            <div className="field-grid">
              <label>NAME <span>(optional)</span><input value={customerName} onChange={e => setCustomerName(e.target.value)} maxLength={40} placeholder="이름" autoComplete="name" /></label>
              <label>EMAIL <span>(optional)</span><input value={customerEmail} onChange={e => setCustomerEmail(e.target.value)} type="email" maxLength={100} placeholder="이메일" autoComplete="email" /></label>
            </div>
            <div className="method-heading">PAYMENT METHOD</div>
            {!isTestKey && <p className="config-alert">토스 테스트 클라이언트 키가 아직 없어요. README의 .env.local 설정을 먼저 완료해 주세요.</p>}
            <div id="uh-payment-methods" className="toss-methods" />
            <div id="uh-payment-agreement" className="toss-agreement" />
            {isTestKey && !widgetReady && !error && <p className="loading-text">결제 수단 불러오는 중...</p>}
            {error && <p className="config-alert" role="alert">{error}</p>}
            <button className="pay-button" type="button" onClick={handlePayment}
              disabled={!isTestKey || !widgetReady || loading || !!customerEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customerEmail)}>
              {loading ? "PROCESSING..." : `PAY ${won(total)} ↗`}
            </button>
            <p className="small-print">이 페이지는 테스트 결제 전용입니다. 카드 정보는 이 사이트에 저장되지 않습니다. 실제 판매 기능, 주문 DB, 배송지 수집, 영수증·환불 관리는 아직 미구현입니다.</p>
          </div>
        </section>
      </div>
      <style jsx>{`
        *{box-sizing:border-box} .checkout-page{min-height:100dvh;font-family:Arial,sans-serif;color:#fff}
        .checkout-header{position:absolute;z-index:10;left:0;right:0;top:0;padding:27px clamp(22px,4vw,66px);display:flex;justify-content:space-between;align-items:center;gap:16px;pointer-events:none}
        .checkout-header button,.checkout-header span{pointer-events:auto;font-size:11px;letter-spacing:.14em;color:white;text-shadow:0 2px 9px rgba(0,0,0,.25)}
        .checkout-header button{cursor:pointer;border:0;background:none;padding:8px 0}.checkout-grid{min-height:100dvh;display:grid;grid-template-columns:minmax(330px,46%) minmax(400px,54%)}
        .product-side{position:relative;isolation:isolate;overflow:hidden;padding:115px clamp(24px,7vw,110px) 80px;background:rgba(24,22,58,.28)}
        .ambient{position:absolute;z-index:-1;inset:-5%;background:radial-gradient(ellipse at 75% 25%,rgba(255,255,255,.22),transparent 65%),linear-gradient(120deg,rgba(14,16,52,.35),rgba(255,255,255,.06));filter:blur(8px)}
        .product-side-inner{max-width:420px;margin:auto}.eyebrow{font-size:10px;letter-spacing:.18em;opacity:.82;margin:0 0 28px}
        .image-wrap{width:100%;max-width:410px;aspect-ratio:1;background:rgba(255,255,255,.12);overflow:hidden}.image-wrap img{display:block;width:100%;height:100%;object-fit:cover}
        .product-side h1{font-weight:400;font-size:clamp(28px,3vw,43px);letter-spacing:.09em;margin:30px 0 8px}
        .product-side-inner>p:not(.eyebrow){font-size:12px;line-height:1.7;opacity:.88}.line{height:1px;background:rgba(255,255,255,.35);margin:28px 0}
        .money-row{display:flex;justify-content:space-between;align-items:center;gap:14px;margin:0 0 19px;font-size:12px;letter-spacing:.09em}.money-row span{font-size:10px;letter-spacing:.14em;opacity:.85}.money-row strong{font-weight:400;font-variant-numeric:tabular-nums}
        .money-row.total{padding-top:19px;border-top:1px solid rgba(255,255,255,.35)}.money-row.total strong{font-size:23px}.product-side-inner>small{display:block;font-size:10px;line-height:1.7;opacity:.8}
        .payment-side{padding:118px clamp(26px,7vw,100px) 90px;background:#f8f5fa;color:#262443;min-width:0}
        .payment-inner{max-width:510px;margin:0 auto}.payment-side .eyebrow{color:#77718e}.payment-side h2{font-weight:400;font-size:clamp(37px,5vw,68px);letter-spacing:.05em;margin:0 0 12px}.payment-side h2 span{color:#9da4df}
        .payment-intro{font-size:13px;line-height:1.75;color:#67627a;max-width:430px}.test-badge{display:inline-block;color:#69658b;background:#eae6f3;padding:9px 13px;border-radius:3px;font-size:10px;letter-spacing:.11em;margin:13px 0 23px}
        .field-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}.field-grid label{font-size:10px;letter-spacing:.09em;color:#67627a}.field-grid label span{font-size:9px;letter-spacing:0;color:#9590a2}
        .field-grid input{display:block;margin-top:8px;background:white;border:1px solid #ddd7e7;color:#262443;padding:13px 11px;width:100%;font:13px Arial,sans-serif;border-radius:0;min-width:0}.field-grid input:focus{outline:2px solid #9ba3da;outline-offset:1px}
        .method-heading{font-size:11px;letter-spacing:.13em;color:#67627a;border-top:1px solid #e2dce9;padding-top:27px;margin-top:30px}
        .toss-methods,.toss-agreement{background:white;border-radius:6px;min-height:8px;margin-top:12px;overflow:hidden}.toss-agreement{background:transparent}
        .pay-button{width:100%;background:#282542;color:white;border:0;padding:19px 18px;cursor:pointer;letter-spacing:.12em;font-size:13px;margin:22px 0 8px}.pay-button:disabled{opacity:.44;cursor:not-allowed}.small-print{font-size:10px;line-height:1.8;color:#837d90}.loading-text{font-size:12px;color:#746f82}
        .config-alert{background:#fff0ed;color:#9b463f;border:1px solid #efd1cb;padding:12px;font-size:12px;line-height:1.6}
        @media(max-width:850px){.checkout-grid{grid-template-columns:1fr}.checkout-header{position:relative;background:#2c2a48;padding:17px 24px}.product-side{padding:42px 24px 48px}.product-side-inner{max-width:520px}.image-wrap{max-width:320px}.payment-side{padding:55px 24px 70px}.payment-inner{max-width:520px}}
        @media(max-width:470px){.checkout-header span{font-size:9px}.field-grid{grid-template-columns:1fr}.product-side h1{font-size:31px}}
      `}</style>
    </main>
  );
}

export default function CheckoutPage() {
  return <Suspense fallback={<div style={{ padding: 60, fontFamily: "Arial,sans-serif" }}>Loading checkout...</div>}><CheckoutContent /></Suspense>;
}
