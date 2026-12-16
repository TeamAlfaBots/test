import React, { useEffect, useRef } from 'react';

/**
 * Multi-layered harmonic waveform canvas for the Immersive Experience stage.
 */
export default function WaveformCanvas({
  isPlaying = true,
  primaryColor = '#FF4DA6',
  secondaryColor = '#A855F7',
  frequencyProfile = [0.85, 0.65, 0.92, 0.72, 0.88],
  height = 170,
}) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = container.clientWidth || 640;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = container.clientWidth || 640;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(container);

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let phase = 0;
    let frameId = 0;

    const layers = [
      { freq: 0.014, ampScale: 1.0, speed: 0.036, alpha: 0.95, width: 2.5, color: primaryColor },
      { freq: 0.02, ampScale: 0.74, speed: -0.028, alpha: 0.75, width: 2.0, color: secondaryColor },
      { freq: 0.009, ampScale: 0.56, speed: 0.02, alpha: 0.45, width: 1.5, color: '#C084FC' },
    ];

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      const midY = height / 2;
      phase += isPlaying && !prefersReduced ? 1 : 0.15;

      // Subtle center horizon line
      ctx.strokeStyle = 'rgba(255,255,255,0.08)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, midY);
      ctx.lineTo(width, midY);
      ctx.stroke();

      layers.forEach((layer, layerIdx) => {
        ctx.save();
        ctx.globalAlpha = layer.alpha;
        ctx.strokeStyle = layer.color;
        ctx.lineWidth = layer.width;
        ctx.shadowColor = layer.color;
        ctx.shadowBlur = layerIdx === 0 ? 18 : 10;

        ctx.beginPath();
        const step = 4;
        for (let x = 0; x <= width; x += step) {
          const norm = x / width;
          const envelope = Math.sin(norm * Math.PI);
          const profileIdx = Math.min(
            frequencyProfile.length - 1,
            Math.floor(norm * frequencyProfile.length)
          );
          const profileBoost = frequencyProfile[profileIdx] ?? 0.8;
          const motionScale = isPlaying ? 1 : 0.25;

          const yOffset =
            (Math.sin(x * layer.freq + phase * layer.speed) * 28 +
              Math.cos(x * layer.freq * 1.9 - phase * layer.speed * 1.4) * 14) *
            envelope *
            layer.ampScale *
            profileBoost *
            motionScale;

          const y = midY + yOffset;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
        ctx.restore();
      });

      if (!prefersReduced) {
        frameId = requestAnimationFrame(draw);
      }
    };

    draw();
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frameId);
    };
  }, [isPlaying, primaryColor, secondaryColor, frequencyProfile, height]);

  return (
    <div ref={containerRef} className="w-full overflow-hidden">
      <canvas
        ref={canvasRef}
        style={{ height }}
        className="block w-full"
        aria-hidden="true"
      />
    </div>
  );
}
