"use client";

import React, { useEffect, useRef } from "react";
import { usePortfolio } from "@/context/PortfolioContext";

export const MatrixRain: React.FC = () => {
  const { konamiTriggered, setKonamiTriggered } = usePortfolio();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Konami Code sequence listener
  useEffect(() => {
    const konamiCode = [
      "ArrowUp",
      "ArrowUp",
      "ArrowDown",
      "ArrowDown",
      "ArrowLeft",
      "ArrowRight",
      "ArrowLeft",
      "ArrowRight",
      "b",
      "a",
    ];
    let codeIndex = 0;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (!e.key) return;
      const key = e.key.toLowerCase();
      const expected = konamiCode[codeIndex];
      if (!expected) return;
      const expectedKey = expected.toLowerCase();

      if (key === expectedKey) {
        codeIndex++;
        if (codeIndex === konamiCode.length) {
          // Trigger matrix rain
          setKonamiTriggered(true);
          codeIndex = 0;
          // Auto disable after 5 seconds
          setTimeout(() => {
            setKonamiTriggered(false);
          }, 5000);
        }
      } else {
        codeIndex = 0; // reset
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [setKonamiTriggered]);

  // Matrix Rain Canvas rendering
  useEffect(() => {
    if (!konamiTriggered) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();

    const chars = "010110AI/MLFULLSTACKSANKETSHARMASUPERINTELMATRIX0101";
    const charArray = chars.split("");

    const fontSize = 14;
    const columns = canvas.width / fontSize;

    const rainDrops: number[] = [];
    for (let x = 0; x < columns; x++) {
      rainDrops[x] = Math.random() * -100; // staggered entry
    }

    let animationId: number;

    const draw = () => {
      // Semi-transparent black background to create tail effect
      ctx.fillStyle = "rgba(10, 10, 10, 0.1)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      ctx.fillStyle = "#00ff88";
      ctx.font = `${fontSize}px monospace`;

      for (let i = 0; i < rainDrops.length; i++) {
        const text = charArray[Math.floor(Math.random() * charArray.length)];
        const x = i * fontSize;
        const y = rainDrops[i] * fontSize;

        // Draw the character
        ctx.fillText(text, x, y);

        // Reset drop back to top after passing screen height, with probability
        if (y > canvas.height && Math.random() > 0.975) {
          rainDrops[i] = 0;
        }

        rainDrops[i]++;
      }
      animationId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      cancelAnimationFrame(animationId);
    };
  }, [konamiTriggered]);

  if (!konamiTriggered) return null;

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-50 pointer-events-none bg-black/85"
    />
  );
};
