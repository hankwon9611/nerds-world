"use client";

import { Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";

function FailContent() {
  const router = useRouter();
  const params = useSearchParams();
  const message = params.get("message") || "결제가 완료되지 않았어요.";
  return <main className="result-page"><div className="result-card">
    <p className="eyebrow">UH.. WORLD / PAYMENT</p>
    <h1>NOT THIS TIME<span>.</span></h1>
    <p role="alert">{message}</p>
    <p>카드 결제를 취소했거나 인증이 완료되지 않았을 수 있어요. 다시 시도하려면 상품 페이지로 돌아가 주세요.</p>
    <button type="button" onClick={() => router.push("/")}>BACK TO WORLD ↗</button>
  </div><style jsx>{`
    *{box-sizing:border-box}.result-page{min-height:100dvh;background:linear-gradient(120deg,#a7b3df,#dfb7d8);padding:24px;display:grid;place-items:center;color:#302c4c;font-family:Arial,sans-serif}.result-card{width:min(100%,570px);padding:clamp(30px,6vw,65px);background:rgba(255,255,255,.83);box-shadow:0 25px 75px rgba(26,23,67,.13)}.eyebrow{font-size:10px;letter-spacing:.17em;color:#777188}h1{font-size:clamp(31px,5vw,52px);font-weight:400;letter-spacing:.06em}h1 span{color:#af8aba}p{font-size:13px;line-height:1.8;color:#67637a}button{padding:16px 25px;margin-top:25px;background:#2c2946;color:white;letter-spacing:.1em;border:0;cursor:pointer}
  `}</style></main>;
}

export default function CheckoutFailPage() {
  return <Suspense fallback={<p>Loading payment result...</p>}><FailContent /></Suspense>;
}
