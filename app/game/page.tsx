"use client";

import GameBoard from "./GameBoard";
import "./game.css";

export default function GamePage() {
  return (
    <div className="game-page">
      <h1 className="game-title">PORTAL GAME</h1>

      {/* 🔙 월드로 돌아가는 포털 */}
      <div
        onClick={() => {
          localStorage.setItem("skipLanding", "true");
          window.location.href = "/";
        }}
        style={{
          position: "fixed",
          top: 30,
          left: 30,

          width: 60,
          height: 60,
          borderRadius: "50%",

          background: "rgba(255,255,255,0.08)",
          border: "2px solid rgba(255,255,255,0.4)",
          backdropFilter: "blur(6px)",

          cursor: "pointer",
          zIndex: 999,

          display: "flex",
          alignItems: "center",
          justifyContent: "center",

          color: "white",
          fontSize: 12,
          userSelect: "none",
        }}
      >
        EXIT
      </div>

      <GameBoard />
    </div>
  );
}
