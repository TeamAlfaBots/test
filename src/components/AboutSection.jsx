import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, SlidersHorizontal, Sparkles } from 'lucide-react';
import LiquidGlassCard from './ui/LiquidGlassCard';
import BrandLogo from './ui/BrandLogo';

const DEFAULT_BANDS = [
  { id: 'sub', label: 'Sub Bass', hz: '60 Hz', value: 78 },
  { id: 'warmth', label: 'Warmth', hz: '250 Hz', value: 64 },
  { id: 'presence', label: 'Presence', hz: '2.4 kHz', value: 86 },
  { id: 'air', label: 'Crystal Air', hz: '12 kHz', value: 74 },
];

const PILLARS = [
  'Zero-clutter Liquid Glass surfaces tuned for effortless focus.',
  'Adaptive light refraction that echoes your current album mood.',
  'Tactile spatial controls crafted for desktop, tablet, and mobile.',
];

export default function AboutSection() {
  const [bands, setBands] = useState(DEFAULT_BANDS);

  const updateBand = (id, nextVal) => {
    setBands((prev) =>
      prev.map((band) => (band.id === id ? { ...band, value: nextVal } : band))
    );
  };

  const resetBands = () => setBands(DEFAULT_BANDS);

  return (
    <section id="about" className="relative py-24 sm:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -left-24 bottom-10 h-[380px] w-[380px] rounded-full bg-[#FF4DA6]/14 blur-[140px]" />
        <div className="absolute right-0 top-10 h-[380px] w-[380px] rounded-full bg-[#8B5CF6]/16 blur-[140px]" />
      </div>

      <div className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-16">
        {/* Left Typography Column */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <span className="liquid-pill inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/80">
            <Sparkles className="h-3.5 w-3.5 text-[#FF4DA6]" />
            About Melody
          </span>

          <h2 className="mt-5 font-display text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Designed Like an <span className="text-melody-gradient">Instrument.</span>
          </h2>

          <p className="mt-5 text-base leading-relaxed text-white/70 sm:text-lg">
            Melody Music reimagines digital listening as a calm, luminous space. Instead of
            crowded feeds and harsh panels, every surface floats with translucent depth—putting
            album art, motion, and acoustic clarity center stage.
          </p>

          <p className="mt-4 text-sm leading-relaxed text-white/55 sm:text-base">
            From silky 120Hz micro-interactions to precision acoustic tuning, every pixel is
            calibrated so listening feels tactile, personal, and unmistakably alive.
          </p>

          <ul className="mt-8 space-y-3.5">
            {PILLARS.map((item) => (
              <li key={item} className="flex items-start gap-3 text-sm text-white/80 sm:text-base">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#FF4DA6]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Right Floating Glass Interface — Interactive Spatial EQ */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <LiquidGlassCard elevated tiltStrength={7} className="p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
              <BrandLogo size="sm" />
              <button
                type="button"
                onClick={resetBands}
                className="liquid-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium text-white/80 transition hover:bg-white/15 cursor-pointer"
              >
                <SlidersHorizontal className="h-3.5 w-3.5 text-[#A855F7]" />
                <span>Reset Curve</span>
              </button>
            </div>

            {/* Live Reactive Bar Preview */}
            <div className="mt-6 rounded-2xl border border-white/10 bg-black/25 p-5">
              <div className="mb-3 flex items-center justify-between text-xs text-white/55">
                <span className="font-medium uppercase tracking-wider">
                  Acoustic Contour
                </span>
                <span className="text-[#FF4DA6]">Interactive Preview</span>
              </div>

              <div className="flex h-28 items-end justify-between gap-3">
                {bands.map((band) => (
                  <div key={band.id} className="flex flex-1 flex-col items-center gap-2">
                    <div className="relative flex h-20 w-full items-end justify-center overflow-hidden rounded-xl bg-white/[0.04] p-1.5">
                      <motion.div
                        animate={{ height: `${band.value}%` }}
                        transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                        className="w-full rounded-lg bg-gradient-to-t from-[#FF4DA6] via-[#A855F7] to-[#8B5CF6] shadow-[0_0_20px_rgba(255,77,166,0.45)]"
                      />
                    </div>
                    <span className="text-[11px] font-semibold tabular-nums text-white/80">
                      {band.value}%
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Tactile Range Controls */}
            <div className="mt-6 space-y-4">
              {bands.map((band) => (
                <div key={band.id} className="grid grid-cols-12 items-center gap-3">
                  <div className="col-span-4 sm:col-span-3">
                    <p className="text-xs font-semibold text-white">{band.label}</p>
                    <p className="text-[11px] text-white/45">{band.hz}</p>
                  </div>
                  <div className="col-span-8 sm:col-span-9">
                    <input
                      type="range"
                      min={15}
                      max={100}
                      value={band.value}
                      onChange={(e) => updateBand(band.id, Number(e.target.value))}
                      aria-label={`${band.label} level`}
                      className="melody-slider w-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </LiquidGlassCard>
        </motion.div>
      </div>
    </section>
  );
}
