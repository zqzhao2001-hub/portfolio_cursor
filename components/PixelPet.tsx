"use client";

import { useEffect, useRef } from "react";

const SCALE = 5;
const SPRITE_W = 12;
const SPRITE_H = 10;

const P = "#F97316";
const D = "#C2410C";
const W = "#FFFFFF";
const K = "#1c1917";
const _ = "";

function frame(legPhase: number) {
  const legL = legPhase === 0 ? 7 : 8;
  const legR = legPhase === 0 ? 9 : 8;
  const g: string[][] = [];
  for (let y = 0; y < SPRITE_H; y++) g.push(new Array(SPRITE_W).fill(_));
  const put = (x: number, y: number, c: string) => {
    if (y >= 0 && y < SPRITE_H && x >= 0 && x < SPRITE_W) g[y][x] = c;
  };
  put(2, 0, P); put(3, 0, P);
  put(8, 0, P); put(9, 0, P);
  put(2, 1, D); put(3, 1, P);
  put(8, 1, P); put(9, 1, D);
  for (let x = 2; x <= 9; x++) put(x, 2, P);
  for (let x = 1; x <= 10; x++) put(x, 3, P);
  put(3, 3, W); put(8, 3, W);
  for (let x = 1; x <= 10; x++) put(x, 4, P);
  put(3, 4, K); put(8, 4, K);
  put(5, 4, D); put(6, 4, D);
  for (let x = 1; x <= 10; x++) put(x, 5, P);
  for (let x = 2; x <= 9; x++) put(x, 6, P);
  put(10, 5, P); put(11, 4, P); put(11, 3, D);
  for (let x = 3; x <= 8; x++) put(x, 7, D);
  put(legL, 8, P); put(legL, 9, K);
  put(legR, 8, P); put(legR, 9, K);
  put(4, 8, P); put(4, 9, K);
  return g;
}

export default function PixelPet() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouse = useRef({ x: -999, y: -999 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let width = window.innerWidth;
    const resize = () => {
      width = window.innerWidth;
      canvas.width = width;
      canvas.height = 80;
    };
    resize();
    window.addEventListener("resize", resize);

    const onMove = (e: MouseEvent) => {
      mouse.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener("mousemove", onMove);

    const spriteW = SPRITE_W * SCALE;
    let x = 40;
    let dir = 1;
    let speed = 0.7;
    let legPhase = 0;
    let tick = 0;
    let paused = 0;

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const petScreenX = x + spriteW / 2;
      const petScreenY = window.innerHeight - 40;
      const dx = mouse.current.x - petScreenX;
      const dy = mouse.current.y - petScreenY;
      const near = Math.hypot(dx, dy) < 140;

      if (near) {
        paused = 30;
        dir = dx >= 0 ? 1 : -1;
      }

      if (paused > 0) {
        paused--;
      } else {
        x += speed * dir;
        if (x < 10) {
          x = 10;
          dir = 1;
        }
        if (x > width - spriteW - 10) {
          x = width - spriteW - 10;
          dir = -1;
        }
        tick++;
        if (tick % 10 === 0) legPhase = legPhase === 0 ? 1 : 0;
      }

      const g = frame(paused > 0 ? 0 : legPhase);
      const baseY = 80 - SPRITE_H * SCALE - 4;

      ctx.save();
      if (dir === -1) {
        ctx.translate(x + spriteW, 0);
        ctx.scale(-1, 1);
        ctx.translate(-x, 0);
      }
      for (let py = 0; py < SPRITE_H; py++) {
        for (let px = 0; px < SPRITE_W; px++) {
          const c = g[py][px];
          if (!c) continue;
          ctx.fillStyle = c;
          ctx.fillRect(x + px * SCALE, baseY + py * SCALE, SCALE, SCALE);
        }
      }
      ctx.restore();

      if (near) {
        ctx.fillStyle = "rgba(249,115,22,0.9)";
        ctx.font = "12px monospace";
        ctx.fillText("?", x + spriteW / 2 - 3, baseY - 4);
      }

      raf = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed bottom-0 left-0 z-40 pointer-events-none"
      style={{ imageRendering: "pixelated" }}
    />
  );
}
