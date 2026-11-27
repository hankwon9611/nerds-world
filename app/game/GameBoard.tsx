"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Hole from "./Hole";

export type Character = "woom" | "hoom";

type Popup = {
  id: number;
  character: Character;
  x: number;
  y: number;
};

type Effect = {
  id: number;
  x: number;
  y: number;
  type: "good" | "bad";
};

const GAME_DURATION = 10;

export default function GameBoard() {
  const router = useRouter();

  const [popups, setPopups] = useState<Popup[]>([]);
  const [effects, setEffects] = useState<Effect[]>([]);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION);
  const [isOver, setIsOver] = useState(false);

  const startTimeRef = useRef<number>(Date.now());

  /* ================= TIMER ================= */
  useEffect(() => {
    if (isOver) return;

    const timer = setInterval(() => {
      const elapsed = Math.floor(
        (Date.now() - startTimeRef.current) / 1000
      );
      const remain = GAME_DURATION - elapsed;

      if (remain <= 0) {
        setTimeLeft(0);
        setIsOver(true);
        clearInterval(timer);
      } else {
        setTimeLeft(remain);
      }
    }, 200);

    return () => clearInterval(timer);
  }, [isOver]);

  /* ================= RANDOM POPUPS ================= */
  useEffect(() => {
    if (isOver) return;

    const interval = setInterval(() => {
      const elapsed = Date.now() - startTimeRef.current;

      let hoomRate = 0.2;
      if (elapsed > 5000 && elapsed <= 10000) hoomRate = 0.4;
      if (elapsed > 10000) hoomRate = 0.6;

      const character: Character =
        Math.random() < hoomRate ? "hoom" : "woom";

      const id = Date.now() + Math.random();

      setPopups((prev) => [
        ...prev,
        {
          id,
          character,
          x: Math.random() * 80 + 10,
          y: Math.random() * 70 + 15,
        },
      ]);

      setTimeout(() => {
        setPopups((prev) => prev.filter((p) => p.id !== id));
      }, 900);
    }, 700);

    return () => clearInterval(interval);
  }, [isOver]);

  /* ================= HIT ================= */
  const handleHit = (
    id: number,
    character: Character,
    x: number,
    y: number
  ) => {
    if (isOver) return;

    if (character === "woom") {
      setScore((s) => s + 1);
      spawnEffect("good", x, y);
    } else {
      setScore((s) => Math.max(0, s - 2));
      spawnEffect("bad", x, y);
    }

    setPopups((prev) => prev.filter((p) => p.id !== id));
  };

  /* ================= EFFECT ================= */
  const spawnEffect = (
    type: "good" | "bad",
    x: number,
    y: number
  ) => {
    const id = Date.now() + Math.random();
    setEffects((prev) => [...prev, { id, x, y, type }]);

    setTimeout(() => {
      setEffects((prev) => prev.filter((e) => e.id !== id));
    }, 300);
  };

  /* ================= RESTART ================= */
  const restartGame = () => {
    setPopups([]);
    setEffects([]);
    setScore(0);
    setTimeLeft(GAME_DURATION);
    setIsOver(false);
    startTimeRef.current = Date.now();
  };

  return (
    <>
      <div className="score">Score {score}</div>
      <div className="timer">{timeLeft}s</div>

      {/* GAME OVER */}
      {isOver && (
        <div className="game-over">
          <div className="game-over-inner">
            <p>TIME OVER</p>
            <strong>{score}</strong>

            <div className="game-over-actions">
              <button onClick={restartGame}>Play Again</button>
              <button onClick={() => router.push("/?enter=1")}>
                Back to World
              </button>
            </div>
          </div>
        </div>
      )}

      {/* GAME */}
      {!isOver &&
        popups.map((p) => (
          <Hole
            key={p.id}
            id={p.id}
            character={p.character}
            x={p.x}
            y={p.y}
            onHit={(id, character) =>
              handleHit(id, character, p.x, p.y)
            }
          />
        ))}

      {/* EFFECT */}
      {effects.map((e) => (
        <div
          key={e.id}
          className={`hit-effect ${e.type}`}
          style={{
            left: `${e.x}%`,
            top: `${e.y}%`,
          }}
        />
      ))}
    </>
  );
}
