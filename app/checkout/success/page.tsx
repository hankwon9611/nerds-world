"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { won } from "../../../lib/shop-pricing";

type Confirmation = {
  confirmed: true;
  productName: string;
  quantity: number;
  totalAmount: number;
  orderId: string;
  approvedAt: string | null;
  method: string | null;
};

function SuccessContent() {
  const params = useSearchParams();
  const router = useRouter();
  const paymentKey = params.get("paymentKey");
  const orderId = params.get("orderId");
  const rawAmount = params.get("amount");
  const amount = rawAmount && /^\d+$/.test(rawAmount) ? Number(rawAmount) : NaN;
  const [confirmation, setConfirmation] = useState<Confirmation | null>(null);
  const [error, setError] = useState("");
  const requestedRef = useRef(false);

  useEffect(() => {
    if (requestedRef.current) return;
    requestedRef.current = true;
    if (!paymentKey || !orderId || !Number.isSafeInteger(amount) || amount < 1) {
      setError("결제 승인 정보가 올바르지 않습니다.");
      return;
    }
    (async () => {
      try {
        const response = await fetch("/api/checkout/confirm", {
          method: "POST", headers: { "Content-Type": "application/json" }, cache: "no-store",
          body: JSON.stringify({ paymentKey, orderId, amount }),
        });
        const result = await response.json() as Confirmation & { message?: string };
        if (!response.ok || !result.confirmed) throw new Error(result.message || "결제 승인에 실패했습니다.");
        setConfirmation(result);
      } catch (cause) {
        setError(cause instanceof Error ? cause.message : "결제 승인 결과를 확인할 수 없습니다.");
      }
    })();
  }, [paymentKey, orderId, amount]);

  return <main className="result-page">
    <div className="result-card">
      <p className="eyebrow">UH.. WORLD / PAYMENT</p>
      {!error && !confirmation && <><h1>CONFIRMING<span>.</span></h1><p>테스트 결제 승인 결과를 확인하고 있어요.</p></>}
      {!!error && <><h1>CHECK NEEDED<span>.</span></h1><p role="alert">{error}</p><p>결제가 실제로 승인되었는지는 토스페이먼츠 테스트 결제내역에서 확인해 주세요. 무작정 다시 결제하지 마세요.</p></>}
      {!!confirmation && <>
        <h1>THANK YOU<span>.</span></h1><p>테스트 결제 승인이 확인되었어요. 실제 돈은 출금되지 않았습니다.</p>
        <div className="line" />
        <div className="detail"><span>OBJECT</span><strong>{confirmation.productName}</strong></div>
        <div className="detail"><span>QTY</span><strong>{confirmation.quantity}</strong></div>
        <div className="detail"><span>AMOUNT</span><strong>{won(confirmation.totalAmount)}</strong></div>
        <div className="detail"><span>TEST ORDER ID</span><code>{confirmation.orderId}</code></div>
        <p className="note">이 페이지는 테스트 결과입니다. 실제 주문 저장·배송 처리는 아직 연결되지 않았어요.</p>
      </>}
      <button type="button" onClick={() => router.push("/")}>BACK TO WORLD ↗</button>
    </div>
    <style jsx>{`
      *{box-sizing:border-box}.result-page{min-height:100dvh;background:linear-gradient(120deg,#a8b5df,#ded2ee);padding:24px;display:grid;place-items:center;color:#302c4c;font-family:Arial,sans-serif}
      .result-card{width:min(100%,580px);background:rgba(255,255,255,.81);border:1px solid rgba(255,255,255,.75);padding:clamp(30px,6vw,65px);box-shadow:0 25px 75px rgba(26,23,67,.13)}
      .eyebrow{font-size:10px;letter-spacing:.19em;color:#6b6882}.result-card h1{font-size:clamp(32px,5vw,53px);font-weight:400;letter-spacing:.05em}.result-card h1 span{color:#9b9fd7}
      .result-card p{font-size:13px;line-height:1.8;color:#67637a}.line{height:1px;background:#d8d0e5;margin:25px 0}.detail{display:flex;justify-content:space-between;gap:14px;padding:12px 0;border-bottom:1px solid #e2ddeb;font-size:12px}
      .detail span{font-size:10px;color:#777188;letter-spacing:.12em}.detail strong{font-weight:400}.detail code{word-break:break-all;font-size:10px}.note{margin-top:22px}
      button{margin-top:20px;padding:16px 25px;color:white;background:#2b2948;border:0;cursor:pointer;letter-spacing:.1em}
    `}</style>
  </main>;
}

export default function CheckoutSuccessPage() {
  return <Suspense fallback={<p>Confirming payment...</p>}><SuccessContent /></Suspense>;
}
