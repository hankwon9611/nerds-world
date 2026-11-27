"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";

const CLOUD_COLORS = ["#CFE9FF", "#F4C2D7", "#CDECCF"];
const POOP_COLOR = "#111";
const MAX_POOPS = 20;

type Bird = {
  x: number;
  y: number;
  speed: number;
  color: string;
  scored: boolean;
  blink: number;
};

type Poop = {
  x: number;
  y: number;
  vy: number;
  state: "falling" | "stacked";
  stackIndex?: number;
};

export default function HoomGame() {
  const router = useRouter();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const gameOver = useRef(false);
  const birds = useRef<Bird[]>([]);
  const poops = useRef<Poop[]>([]);
  const cloud = useRef<any>(null);

  const hoom = useRef({ x: 0, speed: 6 });
  const keys = useRef<{ [key: string]: boolean }>({});

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d")!;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    hoom.current.x = canvas.width / 2;

    const hoomImg = new Image();
    hoomImg.src = "/characters/hoom.png";

    /* ===== INPUT ===== */
    function shoot() {
      if (cloud.current || gameOver.current) return;
      cloud.current = {
        x: hoom.current.x - 16,
        y: canvas.height - 190,
        size: 32,
        color:
          CLOUD_COLORS[Math.floor(Math.random() * CLOUD_COLORS.length)],
        speed: 8,
      };
    }

    function keyDown(e: KeyboardEvent) {
      keys.current[e.code] = true;
      if (e.code === "Space") shoot();
      if (e.code === "Escape") router.push("/");
    }
    function keyUp(e: KeyboardEvent) {
      keys.current[e.code] = false;
    }

    window.addEventListener("keydown", keyDown);
    window.addEventListener("keyup", keyUp);
    window.addEventListener("click", shoot);

    /* ===== DRAW ===== */
    function drawCube(x: number, y: number, s: number, c: string) {
      ctx.fillStyle = c;
      ctx.fillRect(x, y, s, s);
    }

    function drawBird(b: Bird) {
      ctx.fillStyle =
        b.blink > 0
          ? b.blink-- % 2 === 0
            ? b.color
            : "#fff"
          : b.color;

      ctx.beginPath();
      ctx.ellipse(b.x, b.y, 20, 14, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    function spawnBird() {
      if (birds.current.length >= 3 || gameOver.current) return;
      if (Math.random() < 0.02) {
        birds.current.push({
          x: -40,
          y: 80 + Math.random() * 260,
          speed: 1.6 + Math.random() * 2,
          color: "#fff",
          scored: false,
          blink: 0,
        });
      }
    }

    /* ===== LOOP ===== */
    function loop() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (gameOver.current) {
        ctx.fillStyle = "rgba(0,0,0,0.6)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = "white";
        ctx.font = "24px sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("game over", canvas.width / 2, canvas.height / 2);
        return;
      }

      /* HOOM MOVE */
      if (keys.current["ArrowLeft"]) hoom.current.x -= hoom.current.speed;
      if (keys.current["ArrowRight"]) hoom.current.x += hoom.current.speed;
      hoom.current.x = Math.max(80, Math.min(canvas.width - 80, hoom.current.x));

      spawnBird();

      /* BIRDS */
      for (let i = birds.current.length - 1; i >= 0; i--) {
        const b = birds.current[i];
        b.x += b.speed;
        drawBird(b);

        if (b.x > canvas.width + 40) {
          if (!b.scored) {
            poops.current.push({
              x: b.x - 20,
              y: b.y,
              vy: 2,
              state: "falling",
            });
          }
          birds.current.splice(i, 1);
        }
      }

      /* CLOUD */
      if (cloud.current) {
        cloud.current.y -= cloud.current.speed;
        drawCube(
          cloud.current.x,
          cloud.current.y,
          cloud.current.size,
          cloud.current.color
        );

        for (const b of birds.current) {
          if (
            !b.scored &&
            cloud.current &&
            cloud.current.y < b.y + 16 &&
            cloud.current.y > b.y - 16 &&
            cloud.current.x > b.x - 32 &&
            cloud.current.x < b.x + 32
          ) {
            b.scored = true;
            b.color = cloud.current.color;
            b.blink = 8;
            cloud.current = null;
            break;
          }
        }

        if (cloud.current && cloud.current.y < -50) cloud.current = null;
      }

      /* POOPS */
      poops.current.forEach((p) => {
        if (p.state === "falling") {
          p.y += p.vy;
          p.vy += 0.4;

          if (p.y >= canvas.height - 30) {
            p.state = "stacked";
            p.stackIndex =
              poops.current.filter((pp) => pp.state === "stacked").length;
            p.x = canvas.width - 40;
            p.y = canvas.height - 30 - p.stackIndex * 22;
          }
        }

        drawCube(p.x, p.y, 20, POOP_COLOR);
      });

      if (
        poops.current.filter((p) => p.state === "stacked").length >=
        MAX_POOPS
      ) {
        gameOver.current = true;
      }

      /* HOOM */
      ctx.drawImage(
        hoomImg,
        hoom.current.x - 80,
        canvas.height - 160,
        160,
        160
      );

      requestAnimationFrame(loop);
    }

    loop();

    return () => {
      window.removeEventListener("keydown", keyDown);
      window.removeEventListener("keyup", keyUp);
      window.removeEventListener("click", shoot);
    };
  }, [router]);

  return (
    <>
      <div
        onClick={() => router.push("/")}
        style={{
          position: "fixed",
          top: 24,
          left: 32,
          fontSize: 14,
          color: "white",
          opacity: 0.7,
          cursor: "pointer",
          zIndex: 50,
        }}
      >
        back
      </div>
      <canvas ref={canvasRef} />
    </>
  );
}
