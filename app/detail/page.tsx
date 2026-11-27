"use client";

import { useRouter } from "next/navigation";

export default function DetailPage() {
  const router = useRouter();

  return (
    <>
      {/* ===== HERO ZONE ===== */}
      <section className="hero">
        {/* background image */}
        <div className="hero-bg" />

        {/* overlay grid */}
        <div className="hero-grid">
          <div className="hero-left">
            LEFT<br />
            product photos
          </div>

          <div className="hero-center">
            {/* intentionally empty or hit area */}
          </div>

          <div className="hero-right">
            RIGHT<br />
            purchase / price / qty
          </div>
        </div>
      </section>

      {/* ===== DETAIL ZONE ===== */}
      <section className="detail">
        <div className="detail-inner">
          DETAIL ZONE<br />
          description / Q&A / etc
        </div>
      </section>

      {/* ===== BACK ===== */}
      <div className="back-text" onClick={() => router.push("/")}>
        back to main
      </div>

      <style jsx global>{`
        html,
        body {
          margin: 0;
          padding: 0;
          background: black;
          color: white;
        }

        /* ===== HERO ZONE ===== */
        .hero {
          position: relative;
          width: 100vw;
          min-height: 100vh;
          overflow: hidden;
        }

        /* background image */
        .hero-bg {
          position: absolute;
          inset: 0;
          background-image: url("/detailworld.png");
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
          z-index: 1;
        }

        /* overlay grid */
        .hero-grid {
          position: relative;
          z-index: 2;
          display: grid;
          grid-template-columns: 1fr 4fr 2fr;
          width: 100%;
          height: 100%;
          min-height: 100vh;
        }

        .hero-left,
        .hero-center,
        .hero-right {
          padding: 16px; /* 나중에 0까지 줄일 수 있음 */
          box-sizing: border-box;
          font-size: 14px;
          letter-spacing: 0.04em;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        /* optional: side dimming */
        .hero-left,
        .hero-right {
          background: rgba(0, 0, 0, 0.25);
        }

        /* ===== DETAIL ZONE ===== */
        .detail {
          padding: 120px 80px;
          box-sizing: border-box;
          border-top: 1px solid rgba(255, 255, 255, 0.15);
        }

        .detail-inner {
          max-width: 1200px;
          margin: 0 auto;
          font-size: 14px;
          opacity: 0.7;
        }

        /* ===== BACK ===== */
        .back-text {
          position: fixed;
          top: 24px;
          right: 32px;
          font-size: 14px;
          letter-spacing: 0.04em;
          opacity: 0.8;
          cursor: pointer;
          z-index: 50;
        }

        .back-text:hover {
          opacity: 1;
        }
      `}</style>
    </>
  );
}
