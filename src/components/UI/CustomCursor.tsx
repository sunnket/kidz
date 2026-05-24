"use client";

import React, { useEffect, useRef } from "react";

export const CustomCursor: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const pointsRef = useRef<{ x: number; y: number; age: number }[]>([]);

  useEffect(() => {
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

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;

      // Add trail point
      pointsRef.current.push({
        x: e.clientX,
        y: e.clientY,
        age: 0,
      });
    };

    window.addEventListener("mousemove", handleMouseMove);

    // Hide default cursor
    document.body.style.cursor = "none";

    let animationId: number;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw trail points
      const points = pointsRef.current;
      const maxAge = 25; // Length of the tail

      ctx.lineWidth = 1;
      
      for (let i = 0; i < points.length; i++) {
        const pt = points[i];
        pt.age += 1;

        if (pt.age > maxAge) {
          points.splice(i, 1);
          i--;
          continue;
        }

        const opacity = 1 - pt.age / maxAge;
        const radius = 3 * opacity;

        ctx.beginPath();
        ctx.arc(pt.x, pt.y, radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 255, 136, ${opacity * 0.4})`;
        ctx.shadowBlur = 10;
        ctx.shadowColor = "#00ff88";
        ctx.fill();
      }

      // Draw lead cursor dot
      ctx.shadowBlur = 15;
      ctx.shadowColor = "#00ff88";
      ctx.fillStyle = "#00ff88";
      ctx.beginPath();
      ctx.arc(mouseRef.current.x, mouseRef.current.y, 4, 0, Math.PI * 2);
      ctx.fill();

      // Reset shadows
      ctx.shadowBlur = 0;

      animationId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      window.removeEventListener("mousemove", handleMouseMove);
      document.body.style.cursor = "auto";
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-50 mix-blend-screen"
    />
  );
};
