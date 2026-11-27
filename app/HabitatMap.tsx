"use client";

import { useEffect, useState } from "react";

type HabitatId = "cloud" | "forest" | "glacier";

/*
  모든 좌표는 원본 main.webp의 1920 x 1578을 기준으로 함.
  나중에 서식지 안쪽 페이지가 생기면 openHabitat()만 수정하면 됨.
*/
const HABITATS: {
  id: HabitatId;
  title: string;
  path: string;
  labelX: string;
  labelY: string;
}[] = [
  {
    id: "cloud",
    title: "CLOUD",
    path: "M580 0 H1340 L1370 80 L1300 150 L1245 194 L1190 270 L1130 340 L1098 425 L1045 510 L945 505 L890 407 L826 320 L770 240 L690 206 L620 165 L570 70 Z",
    labelX: "62%",
    labelY: "18%",
  },
  {
    id: "forest",
    title: "FOREST",
    path: "M1190 380 L1280 365 L1370 440 L1460 585 L1500 780 L1520 1010 L1470 1185 L1380 1275 L1290 1260 L1210 1380 L1100 1470 L1030 1380 L1000 1170 L985 1020 L1035 840 L1050 670 L1130 520 Z",
    labelX: "77%",
    labelY: "48%",
  },
  {
    id: "glacier",
    title: "GLACIER",
    path: "M630 250 L735 295 L807 460 L860 550 L825 660 L760 730 L840 815 L955 930 L1010 1110 L1000 1330 L945 1490 L770 1485 L650 1320 L545 1190 L455 1040 L440 785 L480 575 L555 410 Z",
    labelX: "23%",
    labelY: "55%",
  },
];

export default function HabitatMap() {
  const [hovered, setHovered] = useState<HabitatId | null>(null);
  const [selected, setSelected] = useState<HabitatId | null>(null);

  useEffect(() => {
    if (!selected) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [selected]);

  const openHabitat = (id: HabitatId) => {
    // 다음 단계: 각 서식지 내부 페이지로 연결할 자리
    setSelected(id);
  };

  const active = HABITATS.find((habitat) => habitat.id === hovered);
  const chosen = HABITATS.find((habitat) => habitat.id === selected);

  return (
    <>
      <div className="habitat-frame">
        <img src="/main.webp" alt="어쩜쩜 세계의 구름, 분홍 숲, 빙하" />

        <svg
          className="habitat-map"
          viewBox="0 0 1920 1578"
          preserveAspectRatio="none"
          aria-label="세 서식지 탐험"
        >
          <defs>
            <radialGradient id="uh-cloud-glow">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.34" />
              <stop offset="100%" stopColor="#d1d8ff" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="uh-forest-glow">
              <stop offset="0%" stopColor="#ffe9f5" stopOpacity="0.38" />
              <stop offset="100%" stopColor="#ffd1e6" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="uh-glacier-glow">
              <stop offset="0%" stopColor="#d9faff" stopOpacity="0.42" />
              <stop offset="100%" stopColor="#b6efff" stopOpacity="0" />
            </radialGradient>
          </defs>

          {HABITATS.map((habitat) => (
            <g
              key={habitat.id}
              className="habitat-area"
              role="button"
              tabIndex={0}
              aria-label={`${habitat.title} 서식지`}
              onMouseEnter={() => setHovered(habitat.id)}
              onMouseLeave={() => setHovered(null)}
              onFocus={() => setHovered(habitat.id)}
              onBlur={() => setHovered(null)}
              onClick={() => openHabitat(habitat.id)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  openHabitat(habitat.id);
                }
              }}
            >
              <path
                className="habitat-glow"
                d={habitat.path}
                fill={`url(#uh-${habitat.id}-glow)`}
              />
              <path className="habitat-hit" d={habitat.path} fill="transparent" />
            </g>
          ))}
        </svg>

        {active && !selected && (
          <div
            className="habitat-label"
            style={{ left: active.labelX, top: active.labelY }}
          >
            <span>HABITAT</span>
            <strong>{active.title}</strong>
          </div>
        )}
      </div>

      {chosen && (
        <div className="habitat-backdrop" onClick={() => setSelected(null)}>
          <section
            className="habitat-dialog"
            role="dialog"
            aria-modal="true"
            aria-label="서식지 안내"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="habitat-close"
              aria-label="닫기"
              onClick={() => setSelected(null)}
            >
              ×
            </button>
            <span>UH.. / HABITAT</span>
            <h2>{chosen.title}</h2>
            <p>이 서식지의 내부 공간은 다음 단계에서 연결할 예정이야.</p>
          </section>
        </div>
      )}

      <style jsx>{`
        .habitat-frame {
          position: relative;
          width: 100%;
          line-height: 0;
        }
        .habitat-frame img {
          display: block;
          width: 100%;
          height: auto;
        }
        .habitat-map {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          z-index: 15;
        }
        .habitat-area {
          cursor: url("/radio-cursor.png") 13 2, pointer;
          outline: none;
        }
        .habitat-glow {
          opacity: 0;
          pointer-events: none;
          transition: opacity 400ms ease;
        }
        .habitat-hit {
          pointer-events: all;
        }
        .habitat-area:hover .habitat-glow,
        .habitat-area:focus .habitat-glow {
          opacity: 1;
        }
        .habitat-area:focus-visible .habitat-hit {
          stroke: rgba(255, 255, 255, 0.8);
          stroke-width: 3;
        }
        .habitat-label {
          position: absolute;
          z-index: 18;
          pointer-events: none;
          display: flex;
          flex-direction: column;
          gap: 5px;
          line-height: 1.2;
          padding: 11px 15px;
          color: #fff;
          background: rgba(20, 17, 38, 0.72);
          border: 1px solid rgba(255, 255, 255, 0.22);
          backdrop-filter: blur(8px);
          font-family: Arial, sans-serif;
          animation: labelIn 180ms ease-out;
        }
        .habitat-label span {
          font-size: 9px;
          letter-spacing: 0.14em;
          color: #bbb7d5;
        }
        .habitat-label strong {
          font-size: 14px;
          letter-spacing: 0.08em;
          font-weight: 400;
        }
        .habitat-backdrop {
          position: fixed;
          inset: 0;
          z-index: 120;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 18px;
          box-sizing: border-box;
          background: rgba(5, 6, 15, 0.7);
          backdrop-filter: blur(7px);
        }
        .habitat-dialog {
          position: relative;
          width: min(370px, 100%);
          padding: 34px 30px 32px;
          box-sizing: border-box;
          background: #222234;
          color: #f3edf7;
          border: 1px solid rgba(227, 217, 246, 0.35);
          font-family: Arial, sans-serif;
        }
        .habitat-dialog > span {
          font-size: 10px;
          letter-spacing: 0.16em;
          color: #aca6c2;
        }
        .habitat-dialog h2 {
          margin: 18px 0 12px;
          font-size: 28px;
          font-weight: 400;
          letter-spacing: 0.05em;
        }
        .habitat-dialog p {
          margin: 0;
          line-height: 1.7;
          font-size: 13px;
          color: #cfc9df;
        }
        .habitat-close {
          position: absolute;
          top: 10px;
          right: 14px;
          padding: 0;
          border: 0;
          background: transparent;
          font-size: 26px;
          color: white;
          cursor: pointer;
        }
        @keyframes labelIn {
          from { opacity: 0; transform: translateY(5px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @media (prefers-reduced-motion: reduce) {
          .habitat-glow, .habitat-label {
            transition: none;
            animation: none;
          }
        }
      `}</style>
    </>
  );
}
