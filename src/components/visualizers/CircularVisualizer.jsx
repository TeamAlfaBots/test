import React, { useEffect, useRef } from 'react';

/**
 * High-DPI Canvas circular audio visualizer surrounding the hero album artwork.
 */
export default function CircularVisualizer({
  isPlaying = true,
  bpm = 118,
  primaryColor = '#FF4DA6',
  secondaryColor = '#A855F7',
  size = 240,
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const bars = 64;
    const center = size / 2;
    const baseRadius = size * 0.34;
    let frameId = 0;
    let phase = 0;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const render = () => {
      ctx.clearRect(0, 0, size, size);
      const speed = isPlaying && !prefersReduced ? (bpm / 120) * 0.045 : 0.006;
      phase += speed;

      // Soft inner halo ring
      const halo = ctx.createRadialGradient(
        center,
        center,
        baseRadius * 0.65,
        center,
        center,
        baseRadius * 1.45
      );
      halo.addColorStop(0, 'rgba(255, 77, 166, 0.12)');
      halo.addColorStop(0.55, 'rgba(168, 85, 247, 0.08)');
      halo.addColorStop(1, 'rgba(8, 8, 13, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(center, center, baseRadius * 1.45, 0, Math.PI * 2);
      ctx.fill();

      for (let i = 0; i < bars; i++) {
        const angle = (i / bars) * Math.PI * 2 - Math.PI / 2;
        const harmonic =
          Math.sin(i * 0.45 + phase * 2.1) * 0.45 +
          Math.cos(i * 0.85 - phase * 1.5) * 0.35 +
          Math.sin(i * 0.2 + phase * 3.0) * 0.2;

        const amplitude = isPlaying
          ? 7 + Math.abs(harmonic) * 20
          : 4 + Math.abs(harmonic) * 4;

        const x1 = center + Math.cos(angle) * baseRadius;
        const y1 = center + Math.sin(angle) * baseRadius;
        const x2 = center + Math.cos(angle) * (baseRadius + amplitude);
        const y2 = center + Math.sin(angle) * (baseRadius + amplitude);

        const mix = i / bars;
        const grad = ctx.createLinearGradient(x1, y1, x2, y2);
        grad.addColorStop(0, mix > 0.5 ? secondaryColor : primaryColor);
        grad.addColorStop(1, 'rgba(255, 255, 255, 0.92)');

        ctx.strokeStyle = grad;
        ctx.lineWidth = 2.4;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }

      if (!prefersReduced) {
        frameId = requestAnimationFrame(render);
      }
    };

    render();
    return () => cancelAnimationFrame(frameId);
  }, [isPlaying, bpm, primaryColor, secondaryColor, size]);

  return (
    <canvas
      ref={canvasRef}
      style={{ width: size, height: size }}
      className="pointer-events-none select-none"
      aria-hidden="true"
    />
  );
}
