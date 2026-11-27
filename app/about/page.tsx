"use client";

import { useRouter } from "next/navigation";

export default function AboutPage() {
  const router = useRouter();

  return (
    <main className="about">
      <img src="/about.webp" alt="about" />

      {/* MAIN 복귀 */}
      <div
        className="main-text"
        onClick={() => router.push("/")}
      >
        main
      </div>

      <style jsx global>{`
        html,
        body {
          margin: 0;
          padding: 0;
        }

        .about {
          position: relative;
          width: 100%;
        }

        .about img {
          width: 100%;
          height: auto;
          display: block;
        }

        .main-text {
          position: fixed;
          top: 24px;
          left: 32px;

          font-size: 14px;
          letter-spacing: 0.04em;
          color: white;
          opacity: 0.8;

          cursor: pointer;
          z-index: 30;
        }

        .main-text:hover {
          opacity: 1;
        }
      `}</style>
    </main>
  );
}
