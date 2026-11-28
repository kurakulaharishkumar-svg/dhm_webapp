"use client";

import { useEffect, useRef } from "react";

interface DustParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  baseAlpha: number;
  phase: number;
  speed: number;
  glow: boolean;
}

interface OrbitNode {
  ringIndex: number;
  angle: number;
  angularSpeed: number;
  size: number;
  alpha: number;
}

/**
 * Subtle animated orbital structure and golden dust particle field
 * tailored for the DHM Solutions hero backdrop.
 */
export default function HeroOrbitalCanvas({
  density = "hero",
}: {
  density?: "hero" | "subtle";
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let animId = 0;
    let width = 0;
    let height = 0;
    let particles: DustParticle[] = [];
    let orbitNodes: OrbitNode[] = [];

    const seed = (i: number) => {
      const s = Math.sin(i * 12.9898 + 78.233) * 43758.5453;
      return s - Math.floor(s);
    };

    const initScene = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count =
        density === "hero"
          ? Math.min(95, Math.max(42, Math.floor((width * height) / 14500)))
          : Math.min(45, Math.max(24, Math.floor((width * height) / 24000)));

      particles = Array.from({ length: count }, (_, i) => {
        const s1 = seed(i * 3 + 1);
        const s2 = seed(i * 3 + 2);
        const s3 = seed(i * 3 + 3);
        const s4 = seed(i * 3 + 4);
        return {
          x: s1 * width,
          y: s2 * height,
          vx: (s3 - 0.5) * 0.14,
          vy: -0.06 - s4 * 0.14,
          radius: 0.7 + s3 * 1.6,
          baseAlpha: 0.12 + s4 * 0.42,
          phase: s1 * Math.PI * 2,
          speed: 0.008 + s2 * 0.015,
          glow: s4 > 0.62,
        };
      });

      orbitNodes = [
        { ringIndex: 0, angle: 0.4, angularSpeed: 0.0011, size: 2.2, alpha: 0.65 },
        { ringIndex: 0, angle: 3.5, angularSpeed: 0.0011, size: 1.6, alpha: 0.4 },
        { ringIndex: 1, angle: 1.8, angularSpeed: -0.0008, size: 2.4, alpha: 0.7 },
        { ringIndex: 1, angle: 5.0, angularSpeed: -0.0008, size: 1.8, alpha: 0.45 },
        { ringIndex: 2, angle: 2.6, angularSpeed: 0.00055, size: 2.0, alpha: 0.5 },
      ];
    };

    const drawFrame = (time: number, animate: boolean) => {
      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = density === "hero" ? height * 0.49 : height * 0.5;
      const baseUnit = Math.min(width, height);

      // Faint concentric orbital rings & geometric arcs (matching reference aesthetic)
      if (density === "hero") {
        const ringRadii = [
          baseUnit * 0.24,
          baseUnit * 0.36,
          baseUnit * 0.5,
          baseUnit * 0.66,
        ];

        ringRadii.forEach((r, idx) => {
          ctx.beginPath();
          ctx.arc(cx, cy, r, 0, Math.PI * 2);
          ctx.strokeStyle =
            idx === 1
              ? "rgba(242, 183, 5, 0.075)"
              : "rgba(255, 255, 255, 0.032)";
          ctx.lineWidth = 1;
          ctx.stroke();

          // Subtle rotating partial gold arc on middle orbital rings
          if (idx === 0 || idx === 1 || idx === 2) {
            const rot = time * (idx % 2 === 0 ? 0.00012 : -0.00009) + idx * 1.4;
            ctx.beginPath();
            ctx.arc(cx, cy, r, rot, rot + Math.PI * 0.36);
            ctx.strokeStyle = "rgba(242, 183, 5, 0.16)";
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        });

        // Ultra-faint architectural crosshair lines
        ctx.strokeStyle = "rgba(255, 255, 255, 0.022)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(cx - baseUnit * 0.58, cy);
        ctx.lineTo(cx + baseUnit * 0.58, cy);
        ctx.moveTo(cx, cy - baseUnit * 0.48);
        ctx.lineTo(cx, cy + baseUnit * 0.48);
        ctx.stroke();

        // Subtle orbital nodes + faint tether between two inner nodes
        const nodeCoords: Array<{ x: number; y: number }> = [];
        orbitNodes.forEach((node) => {
          if (animate) node.angle += node.angularSpeed;
          const r = ringRadii[node.ringIndex] ?? baseUnit * 0.36;
          const nx = cx + Math.cos(node.angle) * r;
          const ny = cy + Math.sin(node.angle) * r;
          nodeCoords.push({ x: nx, y: ny });

          const glow = ctx.createRadialGradient(nx, ny, 0, nx, ny, node.size * 6);
          glow.addColorStop(0, `rgba(242, 183, 5, ${node.alpha * 0.55})`);
          glow.addColorStop(1, "rgba(242, 183, 5, 0)");
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(nx, ny, node.size * 6, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = `rgba(242, 183, 5, ${node.alpha})`;
          ctx.beginPath();
          ctx.arc(nx, ny, node.size, 0, Math.PI * 2);
          ctx.fill();
        });

        // Faint golden network connection line between orbital nodes 0 & 2
        if (nodeCoords.length >= 3) {
          ctx.beginPath();
          ctx.moveTo(nodeCoords[0].x, nodeCoords[0].y);
          ctx.lineTo(nodeCoords[2].x, nodeCoords[2].y);
          ctx.strokeStyle = "rgba(242, 183, 5, 0.08)";
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }

      // Soft golden floating particles
      particles.forEach((p) => {
        if (animate) {
          p.phase += p.speed;
          p.x += p.vx;
          p.y += p.vy;

          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;
          if (p.y < -10) p.y = height + 10;
          if (p.y > height + 10) p.y = -10;
        }

        const alpha = p.baseAlpha * (0.65 + 0.35 * Math.sin(p.phase));

        if (p.glow) {
          const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius * 5.5);
          g.addColorStop(0, `rgba(242, 183, 5, ${alpha * 0.65})`);
          g.addColorStop(1, "rgba(242, 183, 5, 0)");
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.radius * 5.5, 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.fillStyle = `rgba(242, 183, 5, ${alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      });
    };

    initScene();

    if (prefersReducedMotion) {
      drawFrame(0, false);
    } else {
      const loop = (time: number) => {
        drawFrame(time, true);
        animId = requestAnimationFrame(loop);
      };
      animId = requestAnimationFrame(loop);
    }

    const ro = new ResizeObserver(() => {
      initScene();
      if (prefersReducedMotion) drawFrame(0, false);
    });
    ro.observe(canvas);

    return () => {
      cancelAnimationFrame(animId);
      ro.disconnect();
    };
  }, [density]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
