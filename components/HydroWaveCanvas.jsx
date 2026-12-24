"use client";
import { useEffect, useRef } from "react";

/**
 * Interactive 60fps Silk / Hydro-Wave Canvas Backdrop.
 * - Pauses rAF automatically via IntersectionObserver + visibilitychange (0% offscreen CPU)
 * - Caches bounding rect & gradients on resize (zero forced layout on pointermove)
 * - Reuses single wave coordinate buffer for fill + stroke
 * - Respects `prefers-reduced-motion`
 */
export function HydroWaveCanvas({ variant = "light", className = "" }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let rafId = null;
    let isVisible = true;
    let isTabActive = !document.hidden;
    let width = 0;
    let height = 0;
    let cachedRect = null;
    let cachedGradients = [];
    let pointerX = 0.5;
    let pointerY = 0.5;
    let targetX = 0.5;
    let targetY = 0.5;
    let time = 0;

    const palette =
      variant === "dark"
        ? [
            { stop0: "rgba(15, 82, 255, 0.30)", stop1: "rgba(16, 229, 178, 0.04)", stroke: "rgba(56, 182, 255, 0.24)" },
            { stop0: "rgba(16, 229, 178, 0.20)", stop1: "rgba(15, 82, 255, 0.02)", stroke: "rgba(16, 229, 178, 0.20)" },
            { stop0: "rgba(96, 165, 250, 0.16)", stop1: "rgba(7, 20, 46, 0.0)", stroke: "rgba(147, 197, 253, 0.14)" },
          ]
        : variant === "cobalt"
        ? [
            { stop0: "rgba(16, 229, 178, 0.22)", stop1: "rgba(255, 255, 255, 0.02)", stroke: "rgba(255, 255, 255, 0.20)" },
            { stop0: "rgba(255, 255, 255, 0.14)", stop1: "rgba(16, 229, 178, 0.02)", stroke: "rgba(16, 229, 178, 0.24)" },
          ]
        : [
            { stop0: "rgba(15, 82, 255, 0.10)", stop1: "rgba(16, 229, 178, 0.02)", stroke: "rgba(15, 82, 255, 0.16)" },
            { stop0: "rgba(16, 229, 178, 0.10)", stop1: "rgba(15, 82, 255, 0.01)", stroke: "rgba(16, 229, 178, 0.18)" },
            { stop0: "rgba(255, 179, 36, 0.07)", stop1: "rgba(250, 248, 243, 0.0)", stroke: "rgba(255, 179, 36, 0.14)" },
          ];

    const rebuildGradients = () => {
      cachedGradients = palette.map((layer) => {
        const grad = ctx.createLinearGradient(0, 0, width, height);
        grad.addColorStop(0, layer.stop0);
        grad.addColorStop(1, layer.stop1);
        return grad;
      });
    };

    const updateRect = () => {
      cachedRect = canvas.getBoundingClientRect();
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cachedRect = canvas.getBoundingClientRect();
      width = cachedRect.width;
      height = cachedRect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      rebuildGradients();
    };

    const onPointerMove = (e) => {
      if (!isVisible || !cachedRect || cachedRect.width === 0) return;
      const rx = (e.clientX - cachedRect.left) / cachedRect.width;
      const ry = (e.clientY - cachedRect.top) / cachedRect.height;
      if (rx >= -0.2 && rx <= 1.2 && ry >= -0.2 && ry <= 1.2) {
        targetX = Math.max(0, Math.min(1, rx));
        targetY = Math.max(0, Math.min(1, ry));
      }
    };

    const drawFrame = () => {
      if (!width || !height) return;
      ctx.clearRect(0, 0, width, height);

      pointerX += (targetX - pointerX) * 0.05;
      pointerY += (targetY - pointerY) * 0.05;

      const ribbonCount = palette.length;
      const step = Math.max(20, Math.floor(width / 26));

      for (let r = 0; r < ribbonCount; r++) {
        const layer = palette[r];
        const baseY = height * (0.28 + r * 0.24) + (pointerY - 0.5) * 32 * (r + 1) * 0.4;
        const amp = 24 + r * 12;
        const freq = 0.0022 + r * 0.0007;
        const phase = time * (0.7 + r * 0.25) + r * 1.9 + pointerX * 1.4;

        // Compute wave coordinates once and reuse for fill + stroke
        const pts = [];
        for (let x = 0; x <= width + step; x += step) {
          const y =
            baseY +
            Math.sin(x * freq + phase) * amp +
            Math.cos(x * freq * 0.55 - phase * 0.7) * (amp * 0.45);
          pts.push([x, y]);
        }

        ctx.beginPath();
        ctx.moveTo(0, height);
        for (let i = 0; i < pts.length; i++) {
          ctx.lineTo(pts[i][0], pts[i][1]);
        }
        ctx.lineTo(width, height);
        ctx.closePath();
        ctx.fillStyle = cachedGradients[r];
        ctx.fill();

        ctx.beginPath();
        for (let i = 0; i < pts.length; i++) {
          if (i === 0) ctx.moveTo(pts[i][0], pts[i][1]);
          else ctx.lineTo(pts[i][0], pts[i][1]);
        }
        ctx.strokeStyle = layer.stroke;
        ctx.lineWidth = 1.25;
        ctx.stroke();
      }
    };

    const loop = () => {
      if (!isVisible || !isTabActive) {
        rafId = null;
        return;
      }
      drawFrame();
      time += 0.011;
      rafId = window.requestAnimationFrame(loop);
    };

    const startLoop = () => {
      if (reducedMotion || rafId !== null || !isVisible || !isTabActive) return;
      rafId = window.requestAnimationFrame(loop);
    };

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const onVisibilityChange = () => {
      isTabActive = !document.hidden;
      if (isTabActive && isVisible) startLoop();
      else stopLoop();
    };

    const observer =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            ([entry]) => {
              isVisible = entry.isIntersecting;
              if (isVisible) {
                updateRect();
                if (reducedMotion) drawFrame();
                else startLoop();
              } else {
                stopLoop();
              }
            },
            { rootMargin: "120px 0px" }
          )
        : null;

    resize();
    drawFrame();
    if (observer) observer.observe(canvas);
    else if (!reducedMotion) startLoop();

    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("scroll", updateRect, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);

    return () => {
      stopLoop();
      if (observer) observer.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("scroll", updateRect);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("visibilitychange", onVisibilityChange);
    };
  }, [variant]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    />
  );
}
