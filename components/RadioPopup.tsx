"use client";

import { useEffect, useMemo, useRef, useState } from "react";

type Track = {
  id: number;
  title: string;
  artist: string;
  mood: string;
  note: string;
  colorA: string;
  colorB: string;
  audioSrc: string;
};

type RadioPopupProps = {
  onClose: () => void;
};

export default function RadioPopup({ onClose }: RadioPopupProps) {
  const tracks: Track[] = useMemo(
    () => [
      {
        id: 1,
        title: "Alright Okay",
        artist: "Mild Wild",
        mood: "late night comfort",
        note: "A little warmth for a quiet room.",
        colorA: "#e9d8ff",
        colorB: "#b7d8ff",
        audioSrc: "/music/01.mp3",
      },
      {
        id: 2,
        title: "Slow Wait",
        artist: "Portrayal",
        mood: "soft drifting",
        note: "For the moments that pass slowly.",
        colorA: "#d6f4ef",
        colorB: "#b8c9ff",
        audioSrc: "/music/02.mp3",
      },
      {
        id: 3,
        title: "It's Not Your Eyes",
        artist: "Benjimanji",
        mood: "small hopeful things",
        note: "A soft frequency for tender afternoons.",
        colorA: "#ffe5bf",
        colorB: "#ffd4ec",
        audioSrc: "/music/03.mp3",
      },
    ],
    []
  );

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const current = tracks[currentIndex];

  useEffect(() => {
    if (!audioRef.current) return;
    audioRef.current.pause();
    audioRef.current.load();

    if (isPlaying) {
      void audioRef.current.play().catch(() => {
        setIsPlaying(false);
      });
    }
  }, [currentIndex]);

  useEffect(() => {
    if (!audioRef.current) return;

    if (isPlaying) {
      void audioRef.current.play().catch(() => {
        setIsPlaying(false);
      });
    } else {
      audioRef.current.pause();
    }
  }, [isPlaying]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + tracks.length) % tracks.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % tracks.length);
  };

  const handleSelectTrack = (index: number) => {
    setCurrentIndex(index);
  };

  return (
    <>
      <div className="uh-radio-overlay" onClick={onClose}>
        <div className="uh-radio-window" onClick={(e) => e.stopPropagation()}>
          {/* TITLE BAR */}
          <div className="uh-titlebar">
            <div className="uh-title-left">
              <span className="uh-dot" />
              <span className="uh-title-text">UH.. FM / AUDIO ARCHIVE</span>
            </div>

            <button className="uh-close-btn" onClick={onClose} aria-label="Close">
              ×
            </button>
          </div>

          {/* CONTENT */}
          <div className="uh-content">
            {/* LEFT SIDE */}
            <div className="uh-left-panel">
              <div className="uh-cover-card">
                <div
                  className={`uh-cd-wrap ${isPlaying ? "is-playing" : ""}`}
                  style={
                    {
                      "--disc-a": current.colorA,
                      "--disc-b": current.colorB,
                    } as React.CSSProperties
                  }
                >
                  <div className="uh-cd-shadow" />
                  <div className="uh-cd-sleeve">
                    <div className="uh-cd-disc">
                      <div className="uh-cd-ring outer" />
                      <div className="uh-cd-ring middle" />
                      <div className="uh-cd-hole" />
                      <div className="uh-cd-label">
                        <div className="uh-cd-label-top">UH.. FM</div>
                        <div className="uh-cd-label-bottom">ROOM FREQUENCY</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="uh-now-playing-card">
                  <div className="uh-small-label">NOW PLAYING</div>
                  <div className="uh-track-title">{current.title}</div>
                  <div className="uh-track-artist">{current.artist}</div>
                  <div className="uh-track-mood">{current.mood}</div>
                  <p className="uh-track-note">{current.note}</p>
                </div>
              </div>

              <div className="uh-controls">
                <button onClick={handlePrev}>◁</button>
                <button onClick={() => setIsPlaying((prev) => !prev)}>
                  {isPlaying ? "PAUSE" : "PLAY"}
                </button>
                <button onClick={handleNext}>▷</button>
              </div>

              <div className="uh-status-bar">
                <span>FREQ 89.7</span>
                <span>{String(current.id).padStart(2, "0")} / {String(tracks.length).padStart(2, "0")}</span>
              </div>

              <audio
                ref={audioRef}
                src={current.audioSrc}
                onEnded={handleNext}
              />
            </div>

            {/* RIGHT SIDE */}
            <div className="uh-right-panel">
              <div className="uh-panel-header">
                <div className="uh-panel-title">TRACK LIST</div>
                <div className="uh-panel-subtitle">A little sound for you.</div>
              </div>

              <div className="uh-track-list">
                {tracks.map((track, index) => {
                  const active = index === currentIndex;

                  return (
                    <button
                      key={track.id}
                      className={`uh-track-row ${active ? "active" : ""}`}
                      onClick={() => handleSelectTrack(index)}
                    >
                      <div className="uh-track-row-index">
                        {String(track.id).padStart(2, "0")}
                      </div>

                      <div className="uh-track-row-meta">
                        <div className="uh-track-row-title">{track.title}</div>
                        <div className="uh-track-row-artist">{track.artist}</div>
                      </div>

                      <div className="uh-track-row-mood">{track.mood}</div>
                    </button>
                  );
                })}
              </div>

              <div className="uh-bottom-note">
                <div className="uh-bottom-note-label">MEMO</div>
                <p>
                  Some songs feel like forgotten objects in a room.
                  Small, quiet, and somehow still alive.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        .uh-radio-overlay {
          position: fixed;
          inset: 0;
          z-index: 3000;
          display: flex;
          align-items: center;
          justify-content: center;
          background: rgba(16, 14, 22, 0.45);
          backdrop-filter: blur(6px);
          padding: 24px;
        }

        .uh-radio-window {
          width: min(980px, 92vw);
          border-radius: 16px;
          overflow: hidden;
          border: 1px solid rgba(255, 255, 255, 0.45);
          background: linear-gradient(
            180deg,
            rgba(246, 243, 239, 0.98) 0%,
            rgba(241, 237, 232, 0.98) 100%
          );
          box-shadow:
            0 28px 80px rgba(0, 0, 0, 0.35),
            0 0 0 1px rgba(255, 255, 255, 0.35) inset;
          color: #1f1e23;
        }

        .uh-titlebar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 12px 14px;
          border-bottom: 1px solid rgba(0, 0, 0, 0.08);
          background: linear-gradient(
            180deg,
            rgba(255, 255, 255, 0.9) 0%,
            rgba(236, 232, 227, 0.9) 100%
          );
        }

        .uh-title-left {
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .uh-dot {
          width: 10px;
          height: 10px;
          border-radius: 999px;
          background: #f0b6cb;
          box-shadow: 0 0 12px rgba(240, 182, 203, 0.8);
        }

        .uh-title-text {
          font-family: "IBM Plex Mono", "Courier New", monospace;
          font-size: 12px;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #57515d;
        }

        .uh-close-btn {
          width: 28px;
          height: 28px;
          border: 1px solid rgba(0, 0, 0, 0.12);
          border-radius: 8px;
          background: rgba(255, 255, 255, 0.65);
          color: #45404a;
          cursor: pointer;
          font-size: 18px;
          line-height: 1;
        }

        .uh-content {
          display: grid;
          grid-template-columns: 1.02fr 0.98fr;
          min-height: 580px;
        }

        .uh-left-panel {
          padding: 28px;
          border-right: 1px solid rgba(0, 0, 0, 0.08);
          background:
            radial-gradient(circle at top left, rgba(236, 229, 255, 0.8), transparent 38%),
            linear-gradient(180deg, rgba(255,255,255,0.72), rgba(248,245,240,0.88));
        }

        .uh-cover-card {
          display: grid;
          grid-template-columns: 1fr;
          gap: 18px;
        }

        .uh-cd-wrap {
          position: relative;
          height: 290px;
          border-radius: 20px;
          padding: 24px;
          overflow: hidden;
          background:
            linear-gradient(135deg, rgba(255,255,255,0.95), rgba(243,237,230,0.95));
          border: 1px solid rgba(0, 0, 0, 0.07);
          box-shadow:
            0 10px 30px rgba(0,0,0,0.08),
            inset 0 1px 0 rgba(255,255,255,0.75);
        }

        .uh-cd-shadow {
          position: absolute;
          width: 190px;
          height: 190px;
          border-radius: 50%;
          top: 60px;
          right: 60px;
          background: radial-gradient(circle, rgba(0,0,0,0.12), transparent 65%);
          filter: blur(10px);
        }

        .uh-cd-sleeve {
          position: relative;
          width: 260px;
          height: 220px;
          border-radius: 18px;
          background:
            linear-gradient(140deg, rgba(253,253,253,0.95), rgba(233,227,220,0.95));
          border: 1px solid rgba(0, 0, 0, 0.08);
          overflow: visible;
          box-shadow:
            0 10px 24px rgba(0,0,0,0.1),
            inset 0 1px 0 rgba(255,255,255,0.85);
        }

        .uh-cd-disc {
          position: absolute;
          top: 18px;
          right: -42px;
          width: 180px;
          height: 180px;
          border-radius: 50%;
          background:
            radial-gradient(circle at 30% 30%, rgba(255,255,255,0.88), transparent 20%),
            linear-gradient(135deg, var(--disc-a), var(--disc-b));
          border: 1px solid rgba(0,0,0,0.08);
          box-shadow:
            0 16px 28px rgba(0, 0, 0, 0.18),
            inset 0 2px 10px rgba(255,255,255,0.65);
          transition: transform 0.3s ease;
        }

        .uh-cd-wrap.is-playing .uh-cd-disc {
          animation: uhSpin 7s linear infinite;
        }

        .uh-cd-ring {
          position: absolute;
          border-radius: 50%;
          left: 50%;
          top: 50%;
          transform: translate(-50%, -50%);
          border: 1px solid rgba(255,255,255,0.35);
        }

        .uh-cd-ring.outer {
          width: 132px;
          height: 132px;
        }

        .uh-cd-ring.middle {
          width: 82px;
          height: 82px;
        }

        .uh-cd-hole {
          position: absolute;
          width: 24px;
          height: 24px;
          border-radius: 50%;
          left: 50%;
          top: 50%;
          transform: translate(-50%, -50%);
          background: rgba(245, 243, 239, 0.95);
          box-shadow: inset 0 0 0 2px rgba(0,0,0,0.08);
        }

        .uh-cd-label {
          position: absolute;
          left: 26px;
          bottom: 28px;
          color: rgba(34, 29, 38, 0.8);
        }

        .uh-cd-label-top,
        .uh-cd-label-bottom {
          font-family: "IBM Plex Mono", "Courier New", monospace;
          font-size: 10px;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }

        .uh-now-playing-card {
          padding: 18px 18px 16px;
          border-radius: 16px;
          border: 1px solid rgba(0,0,0,0.07);
          background: rgba(255,255,255,0.72);
          box-shadow: inset 0 1px 0 rgba(255,255,255,0.7);
        }

        .uh-small-label {
          font-family: "IBM Plex Mono", "Courier New", monospace;
          font-size: 11px;
          letter-spacing: 0.1em;
          color: #867f89;
          margin-bottom: 8px;
        }

        .uh-track-title {
          font-size: 28px;
          line-height: 1.1;
          font-weight: 600;
          color: #242128;
          margin-bottom: 6px;
        }

        .uh-track-artist {
          font-size: 15px;
          color: #5f5863;
          margin-bottom: 12px;
        }

        .uh-track-mood {
          display: inline-block;
          font-family: "IBM Plex Mono", "Courier New", monospace;
          font-size: 11px;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #6b6470;
          padding: 6px 10px;
          border-radius: 999px;
          background: rgba(255,255,255,0.8);
          border: 1px solid rgba(0,0,0,0.08);
          margin-bottom: 12px;
        }

        .uh-track-note {
          margin: 0;
          font-size: 14px;
          line-height: 1.65;
          color: #514b56;
        }

        .uh-controls {
          display: flex;
          gap: 10px;
          margin-top: 18px;
        }

        .uh-controls button {
          min-width: 92px;
          height: 42px;
          border-radius: 12px;
          border: 1px solid rgba(0,0,0,0.09);
          background: linear-gradient(
            180deg,
            rgba(255,255,255,0.96),
            rgba(234,229,224,0.96)
          );
          color: #3d3941;
          cursor: pointer;
          font-family: "IBM Plex Mono", "Courier New", monospace;
          font-size: 12px;
          letter-spacing: 0.06em;
        }

        .uh-status-bar {
          margin-top: 14px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          font-family: "IBM Plex Mono", "Courier New", monospace;
          font-size: 11px;
          letter-spacing: 0.06em;
          color: #7b7480;
          padding: 0 2px;
        }

        .uh-right-panel {
          padding: 28px 24px 24px;
          background:
            linear-gradient(180deg, rgba(245,241,236,0.9), rgba(238,233,228,0.96));
        }

        .uh-panel-header {
          margin-bottom: 16px;
        }

        .uh-panel-title {
          font-size: 20px;
          font-weight: 600;
          color: #2b2730;
          margin-bottom: 4px;
        }

        .uh-panel-subtitle {
          font-size: 14px;
          color: #736b76;
        }

        .uh-track-list {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .uh-track-row {
          width: 100%;
          text-align: left;
          display: grid;
          grid-template-columns: 42px 1fr auto;
          gap: 14px;
          align-items: center;
          padding: 14px 14px;
          border-radius: 14px;
          border: 1px solid rgba(0,0,0,0.08);
          background: rgba(255,255,255,0.62);
          cursor: pointer;
          transition: transform 0.18s ease, box-shadow 0.18s ease, background 0.18s ease;
        }

        .uh-track-row:hover {
          transform: translateY(-1px);
          box-shadow: 0 8px 18px rgba(0,0,0,0.06);
          background: rgba(255,255,255,0.84);
        }

        .uh-track-row.active {
          background: linear-gradient(
            135deg,
            rgba(233, 216, 255, 0.62),
            rgba(220, 235, 255, 0.72)
          );
          box-shadow: 0 10px 18px rgba(0,0,0,0.06);
        }

        .uh-track-row-index {
          font-family: "IBM Plex Mono", "Courier New", monospace;
          font-size: 12px;
          color: #69616e;
        }

        .uh-track-row-title {
          font-size: 15px;
          color: #252128;
          font-weight: 600;
          margin-bottom: 3px;
        }

        .uh-track-row-artist {
          font-size: 13px;
          color: #6d6571;
        }

        .uh-track-row-mood {
          font-family: "IBM Plex Mono", "Courier New", monospace;
          font-size: 11px;
          color: #7b7280;
          white-space: nowrap;
        }

        .uh-bottom-note {
          margin-top: 18px;
          padding: 16px;
          border-radius: 14px;
          border: 1px solid rgba(0,0,0,0.08);
          background: rgba(255,255,255,0.56);
        }

        .uh-bottom-note-label {
          font-family: "IBM Plex Mono", "Courier New", monospace;
          font-size: 11px;
          letter-spacing: 0.08em;
          color: #8a828d;
          margin-bottom: 8px;
        }

        .uh-bottom-note p {
          margin: 0;
          font-size: 13px;
          line-height: 1.7;
          color: #5a535e;
        }

        @keyframes uhSpin {
          from {
            transform: rotate(0deg);
          }
          to {
            transform: rotate(360deg);
          }
        }

        @media (max-width: 860px) {
          .uh-radio-window {
            width: min(94vw, 720px);
          }

          .uh-content {
            grid-template-columns: 1fr;
          }

          .uh-left-panel {
            border-right: none;
            border-bottom: 1px solid rgba(0,0,0,0.08);
          }

          .uh-cd-sleeve {
            width: 100%;
            max-width: 280px;
          }

          .uh-cd-disc {
            right: -24px;
          }
        }

        @media (max-width: 560px) {
          .uh-radio-overlay {
            padding: 12px;
          }

          .uh-left-panel,
          .uh-right-panel {
            padding: 18px;
          }

          .uh-track-title {
            font-size: 22px;
          }

          .uh-track-row {
            grid-template-columns: 34px 1fr;
          }

          .uh-track-row-mood {
            display: none;
          }

          .uh-controls {
            flex-wrap: wrap;
          }

          .uh-controls button {
            flex: 1 1 calc(33.333% - 8px);
            min-width: 0;
          }
        }
      `}</style>
    </>
  );
}