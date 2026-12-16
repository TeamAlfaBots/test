import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Disc3, Layers, Pause, Play, Radio, Waves } from 'lucide-react';
import WaveformCanvas from './visualizers/WaveformCanvas';
import { EXPERIENCE_LAYERS, SOUNDSTAGE_MODES } from '../data/melodyData';

export default function ExperienceSection({ isPlaying, setIsPlaying }) {
  const sectionRef = useRef(null);
  const [activeModeIndex, setActiveModeIndex] = useState(0);
  const [activeLayerIndex, setActiveLayerIndex] = useState(0);

  const activeMode = SOUNDSTAGE_MODES[activeModeIndex];

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const depthY = useTransform(scrollYProgress, [0, 1], [32, -32]);
  const deckScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.96, 1, 0.98]);

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#101018]/75 py-24 sm:py-32"
    >
      {/* Ambient Stage Lighting */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div
          className="absolute left-1/4 top-1/4 h-[440px] w-[440px] rounded-full blur-[160px] transition-colors duration-700"
          style={{ background: `${activeMode.primary}2B` }}
        />
        <div
          className="absolute bottom-10 right-1/4 h-[440px] w-[440px] rounded-full blur-[160px] transition-colors duration-700"
          style={{ background: `${activeMode.secondary}2B` }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="liquid-pill inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/80">
            <Waves className="h-3.5 w-3.5 text-[#A855F7]" />
            Immersive Spatial Stage
          </span>

          <h2 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Music Beyond <span className="text-melody-gradient">Boundaries.</span>
          </h2>

          <p className="mt-5 text-base leading-relaxed text-white/65 sm:text-lg">
            Switch acoustic environments on the fly and feel multi-layered artwork, spatial
            waveforms, and translucent glass planes respond in perfect harmony.
          </p>

          {/* Interactive Soundstage Mode Pills */}
          <div className="mt-8 inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-white/10 bg-white/[0.04] p-1.5 backdrop-blur-xl">
            {SOUNDSTAGE_MODES.map((mode, idx) => {
              const selected = idx === activeModeIndex;
              return (
                <button
                  key={mode.id}
                  type="button"
                  onClick={() => setActiveModeIndex(idx)}
                  className={`relative rounded-full px-4 py-2 text-xs font-semibold transition sm:px-5 sm:text-sm cursor-pointer ${
                    selected ? 'text-white' : 'text-white/60 hover:text-white'
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="soundstage-pill"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="bg-melody-gradient absolute inset-0 -z-10 rounded-full shadow-[0_6px_20px_rgba(255,77,166,0.4)]"
                    />
                  )}
                  {mode.label}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Full-Width 3D Spatial Visualization Deck */}
        <motion.div
          style={{ scale: deckScale }}
          className="perspective-1200 relative mt-14"
        >
          <div className="liquid-glass-elevated relative overflow-hidden rounded-[36px] p-6 sm:p-10 lg:p-12">
            {/* Top Specular Edge */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent"
            />

            <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              {/* Layered 3D Album Artwork Stack */}
              <motion.div
                style={{ y: depthY }}
                className="relative flex min-h-[290px] items-center justify-center lg:col-span-5"
              >
                <div className="relative h-[240px] w-[240px] sm:h-[265px] sm:w-[265px]">
                  {EXPERIENCE_LAYERS.map((layer, idx) => {
                    const offset = (idx - activeLayerIndex + EXPERIENCE_LAYERS.length) % EXPERIENCE_LAYERS.length;
                    const zIndex = EXPERIENCE_LAYERS.length - offset;
                    const translateX = offset * 22;
                    const translateY = offset * -14;
                    const scale = 1 - offset * 0.08;
                    const opacity = 1 - offset * 0.22;

                    return (
                      <motion.button
                        key={layer.id}
                        type="button"
                        onClick={() => setActiveLayerIndex(idx)}
                        animate={{
                          x: translateX,
                          y: translateY,
                          scale,
                          opacity,
                        }}
                        transition={{ type: 'spring', stiffness: 240, damping: 24 }}
                        style={{ zIndex }}
                        aria-label={`Focus ${layer.title} album layer`}
                        className={`absolute inset-0 flex flex-col justify-between overflow-hidden rounded-[28px] border border-white/25 bg-gradient-to-br ${layer.gradient} p-5 text-left shadow-[0_24px_60px_rgba(0,0,0,0.7)] cursor-pointer`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="rounded-full bg-black/30 px-3 py-1 text-[11px] font-medium text-white/90 backdrop-blur-md">
                            {layer.mood}
                          </span>
                          <Disc3
                            className={`h-5 w-5 text-white/85 ${
                              offset === 0 && isPlaying ? 'animate-spin' : ''
                            }`}
                          />
                        </div>

                        <div className="rounded-2xl border border-white/20 bg-black/25 p-3.5 backdrop-blur-md">
                          <p className="font-display text-base font-bold text-white">
                            {layer.title}
                          </p>
                          <p className="text-xs text-white/75">{layer.artist}</p>
                        </div>
                      </motion.button>
                    );
                  })}
                </div>
              </motion.div>

              {/* Floating Glass Waveform & Spatial Readouts */}
              <div className="flex flex-col gap-5 lg:col-span-7">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF4DA6]">
                      {activeMode.subtitle}
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
                      {EXPERIENCE_LAYERS[activeLayerIndex].title}
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => setIsPlaying((p) => !p)}
                    className="liquid-pill inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-white transition hover:bg-white/15 cursor-pointer"
                  >
                    {isPlaying ? (
                      <>
                        <Pause className="h-3.5 w-3.5 text-[#FF4DA6]" />
                        <span>Live Waveform</span>
                      </>
                    ) : (
                      <>
                        <Play className="h-3.5 w-3.5 text-[#FF4DA6]" />
                        <span>Resume Stage</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Animated Harmonic Waveform Panel */}
                <div className="liquid-glass rounded-3xl p-4 sm:p-5">
                  <WaveformCanvas
                    isPlaying={isPlaying}
                    primaryColor={activeMode.primary}
                    secondaryColor={activeMode.secondary}
                    frequencyProfile={activeMode.frequencyProfile}
                    height={165}
                  />
                </div>

                {/* Floating Glass Metric Sub-Cards */}
                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
                  <div className="liquid-glass rounded-2xl p-4">
                    <div className="flex items-center gap-2 text-xs text-white/55">
                      <Layers className="h-4 w-4 text-[#FF4DA6]" />
                      <span>Soundstage</span>
                    </div>
                    <p className="mt-2 font-display text-lg font-bold text-white">
                      {activeMode.stageMetric}
                    </p>
                  </div>

                  <div className="liquid-glass rounded-2xl p-4">
                    <div className="flex items-center gap-2 text-xs text-white/55">
                      <Radio className="h-4 w-4 text-[#A855F7]" />
                      <span>Dynamic Headroom</span>
                    </div>
                    <p className="mt-2 font-display text-lg font-bold text-white">
                      {activeMode.dynamicRange}
                    </p>
                  </div>

                  <div className="liquid-glass rounded-2xl p-4">
                    <div className="flex items-center gap-2 text-xs text-white/55">
                      <Disc3 className="h-4 w-4 text-[#8B5CF6]" />
                      <span>Tap Deck Layers</span>
                    </div>
                    <p className="mt-2 font-display text-lg font-bold text-white">
                      0{activeLayerIndex + 1} / 0{EXPERIENCE_LAYERS.length}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
