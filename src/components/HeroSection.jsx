import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import {
  ArrowRight,
  Compass,
  Disc3,
  Heart,
  Music,
  Music2,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Sparkles,
  Volume2,
} from 'lucide-react';
import MagneticButton from './ui/MagneticButton';
import CircularVisualizer from './visualizers/CircularVisualizer';
import { HERO_TRACKS } from '../data/melodyData';

function formatTime(sec) {
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s < 10 ? '0' : ''}${s}`;
}

export default function HeroSection({
  isPlaying,
  setIsPlaying,
  trackIndex,
  setTrackIndex,
  onOpenPreview,
}) {
  const playerContainerRef = useRef(null);
  const [progress, setProgress] = useState(74);
  const [liked, setLiked] = useState(true);

  const track = HERO_TRACKS[trackIndex] ?? HERO_TRACKS[0];

  // Pointer-driven 3D perspective for the hero player stage
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const springCfg = { stiffness: 140, damping: 22 };
  const rotateY = useSpring(useTransform(px, [-0.5, 0.5], [-10, 10]), springCfg);
  const rotateX = useSpring(useTransform(py, [-0.5, 0.5], [10, -10]), springCfg);

  useEffect(() => {
    setProgress(52);
  }, [trackIndex]);

  useEffect(() => {
    if (!isPlaying) return undefined;
    const timer = setInterval(() => {
      setProgress((prev) => (prev + 1 >= track.durationSec ? 0 : prev + 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [isPlaying, track.durationSec]);

  const handleStageMove = (e) => {
    if (e.pointerType === 'touch' || !playerContainerRef.current) return;
    const rect = playerContainerRef.current.getBoundingClientRect();
    px.set((e.clientX - rect.left) / rect.width - 0.5);
    py.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleStageLeave = () => {
    px.set(0);
    py.set(0);
  };

  const prevTrack = () =>
    setTrackIndex((prev) => (prev - 1 + HERO_TRACKS.length) % HERO_TRACKS.length);
  const nextTrack = () => setTrackIndex((prev) => (prev + 1) % HERO_TRACKS.length);

  const eqHeights = [0.45, 0.9, 0.65, 1.0, 0.55, 0.85, 0.5];

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-20 sm:pt-32 lg:pt-28"
    >
      {/* Ambient Background Lighting */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="animate-ambient-drift absolute -left-32 top-16 h-[460px] w-[460px] rounded-full bg-[#FF4DA6]/20 blur-[140px]" />
        <div className="animate-ambient-drift absolute right-0 top-1/4 h-[520px] w-[520px] rounded-full bg-[#A855F7]/20 blur-[155px]" />
        <div className="absolute bottom-0 left-1/3 h-[340px] w-[460px] rounded-full bg-[#8B5CF6]/15 blur-[140px]" />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Left Column */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          {/* Animated Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="liquid-pill mb-7 inline-flex items-center gap-2.5 rounded-full px-4 py-1.5"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#FF4DA6] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#FF4DA6]" />
            </span>
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/90 sm:text-xs">
              YOUR MUSIC. YOUR WORLD.
            </span>
          </motion.div>

          {/* Headline */}
          <h1 className="font-display text-5xl font-extrabold leading-[1.04] tracking-tight text-white sm:text-6xl lg:text-[4.5rem]">
            Feel <span className="text-melody-gradient">Every Beat.</span>
          </h1>

          {/* Description */}
          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
            Step inside an Apple-inspired spatial listening instrument sculpted from translucent
            Liquid Glass. Melody Music bends light, motion, and studio-grade acoustics around
            every track you love.
          </p>

          {/* Dual CTA Buttons */}
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <MagneticButton
              variant="primary"
              onClick={onOpenPreview}
              className="px-8 py-4 text-sm sm:text-base"
            >
              <span>Explore Melody</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </MagneticButton>

            <MagneticButton
              variant="glass"
              href="#features"
              className="px-7 py-4 text-sm sm:text-base"
            >
              <Compass className="h-4 w-4 text-[#FF4DA6]" />
              <span>Discover Features</span>
            </MagneticButton>
          </div>

          {/* Subtle Acoustic Telemetry Strip */}
          <div className="mt-11 flex flex-wrap items-center gap-6 border-t border-white/10 pt-6 text-xs text-white/55 sm:gap-8 sm:text-sm">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-[#FF4DA6]" />
              <span>Spatial Liquid Glass UI</span>
            </div>
            <div className="flex items-center gap-2">
              <Volume2 className="h-4 w-4 text-[#A855F7]" />
              <span>24-Bit Studio Clarity</span>
            </div>
          </div>
        </motion.div>

        {/* Right Column — Floating 3D Music Player Interface */}
        <div
          ref={playerContainerRef}
          onPointerMove={handleStageMove}
          onPointerLeave={handleStageLeave}
          className="perspective-1200 relative flex items-center justify-center lg:col-span-6"
        >
          {/* Floating Ambient Notes (3D depth satellites) */}
          <motion.div
            animate={{ y: [-8, 8, -8], rotate: [-4, 4, -4] }}
            transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
            className="liquid-glass absolute -left-1 top-6 z-20 hidden h-12 w-12 items-center justify-center rounded-2xl sm:flex lg:left-2"
          >
            <Music className="h-5 w-5 text-[#FF4DA6]" />
          </motion.div>

          <motion.div
            animate={{ y: [10, -10, 10], rotate: [5, -5, 5] }}
            transition={{ duration: 6.4, repeat: Infinity, ease: 'easeInOut' }}
            className="liquid-glass absolute -right-1 bottom-16 z-20 hidden h-12 w-12 items-center justify-center rounded-2xl sm:flex lg:right-2"
          >
            <Music2 className="h-5 w-5 text-[#A855F7]" />
          </motion.div>

          <motion.div
            animate={{ y: [-6, 9, -6] }}
            transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
            className="liquid-pill absolute right-8 -top-3 z-20 hidden items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium text-white/85 sm:inline-flex"
          >
            <Disc3 className={`h-3.5 w-3.5 text-[#FF4DA6] ${isPlaying ? 'animate-spin' : ''}`} />
            <span>{track.quality}</span>
          </motion.div>

          {/* 3D Tilting Liquid Glass Player Card */}
          <motion.div
            initial={{ opacity: 0, y: 36, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
            className="relative w-full max-w-[430px]"
          >
            {/* Glow behind card */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-4 rounded-[38px] opacity-65 blur-3xl transition-colors duration-700"
              style={{ background: track.glowColor }}
            />

            <div className="liquid-glass-elevated preserve-3d relative rounded-[34px] p-6 sm:p-7">
              {/* Top Specular Highlight */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/45 to-transparent"
              />

              {/* Header Row */}
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-[#FF4DA6] shadow-[0_0_10px_#FF4DA6]" />
                  <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/65">
                    Now Playing
                  </span>
                </div>

                {/* Animated Equalizer Bars */}
                <div className="flex h-5 items-end gap-1" aria-label="Audio equalizer">
                  {eqHeights.map((h, i) => (
                    <motion.span
                      key={i}
                      animate={
                        isPlaying
                          ? {
                              scaleY: [0.25, h, 0.35, h * 0.85, 0.3],
                            }
                          : { scaleY: 0.22 }
                      }
                      transition={
                        isPlaying
                          ? {
                              duration: 0.85 + i * 0.11,
                              repeat: Infinity,
                              ease: 'easeInOut',
                            }
                          : { duration: 0.3 }
                      }
                      style={{ transformOrigin: 'bottom' }}
                      className="h-full w-1 rounded-full bg-gradient-to-t from-[#FF4DA6] to-[#A855F7]"
                    />
                  ))}
                </div>
              </div>

              {/* Floating Album Art + Circular Audio Visualizer */}
              <div
                className="relative mx-auto my-2 flex h-[230px] w-[230px] items-center justify-center"
                style={{ transform: 'translateZ(38px)' }}
              >
                <CircularVisualizer
                  isPlaying={isPlaying}
                  bpm={track.bpm}
                  primaryColor={track.ringAccent}
                  secondaryColor="#A855F7"
                  size={230}
                />

                {/* Floating Album Artwork Disc */}
                <motion.div
                  animate={isPlaying ? { y: [-3, 3, -3] } : { y: 0 }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  className={`absolute h-[136px] w-[136px] overflow-hidden rounded-3xl border border-white/25 bg-gradient-to-br ${track.artworkGradient} p-3 shadow-[0_20px_45px_rgba(0,0,0,0.7)]`}
                >
                  <div className="relative flex h-full w-full flex-col justify-between rounded-2xl border border-white/20 bg-black/20 p-3 backdrop-blur-sm">
                    <div className="flex items-center justify-between">
                      <img
                        src="/melody-logo.jpg"
                        alt="Melody emblem"
                        className="h-6 w-6 rounded-lg border border-white/30 object-cover"
                      />
                      <span className="text-[10px] font-semibold tracking-wider text-white/85">
                        {track.bpm} BPM
                      </span>
                    </div>
                    <div>
                      <p className="truncate text-[11px] font-medium text-white/75">
                        {track.album}
                      </p>
                      <p className="truncate font-display text-xs font-bold text-white">
                        {track.title}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </div>

              {/* Track Info & Like Button */}
              <div
                className="mt-3 flex items-center justify-between gap-3"
                style={{ transform: 'translateZ(26px)' }}
              >
                <div className="min-w-0">
                  <h2 className="truncate font-display text-xl font-bold text-white">
                    {track.title}
                  </h2>
                  <p className="truncate text-sm text-white/60">{track.artist}</p>
                </div>

                <motion.button
                  type="button"
                  whileTap={{ scale: 0.85 }}
                  onClick={() => setLiked((v) => !v)}
                  aria-label={liked ? 'Remove from favorites' : 'Add to favorites'}
                  className="liquid-pill flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition hover:bg-white/15 cursor-pointer"
                >
                  <Heart
                    className={`h-4 w-4 transition-colors ${
                      liked ? 'fill-[#FF4DA6] text-[#FF4DA6]' : 'text-white/70'
                    }`}
                  />
                </motion.button>
              </div>

              {/* Scrubbable Progress Bar */}
              <div className="mt-5" style={{ transform: 'translateZ(22px)' }}>
                <input
                  type="range"
                  min={0}
                  max={track.durationSec}
                  value={progress}
                  onChange={(e) => setProgress(Number(e.target.value))}
                  aria-label="Track playback position"
                  className="melody-slider w-full"
                />
                <div className="mt-1.5 flex justify-between text-[11px] font-medium tabular-nums text-white/50">
                  <span>{formatTime(progress)}</span>
                  <span>{formatTime(track.durationSec)}</span>
                </div>
              </div>

              {/* Controls */}
              <div
                className="mt-4 flex items-center justify-between"
                style={{ transform: 'translateZ(30px)' }}
              >
                <div className="flex items-center gap-1.5">
                  {HERO_TRACKS.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setTrackIndex(idx)}
                      aria-label={`Select ${item.title}`}
                      className={`h-1.5 rounded-full transition-all cursor-pointer ${
                        idx === trackIndex
                          ? 'w-5 bg-[#FF4DA6]'
                          : 'w-1.5 bg-white/25 hover:bg-white/45'
                      }`}
                    />
                  ))}
                </div>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={prevTrack}
                    aria-label="Previous track"
                    className="liquid-pill flex h-10 w-10 items-center justify-center rounded-full text-white/85 transition hover:bg-white/15 cursor-pointer"
                  >
                    <SkipBack className="h-4 w-4" />
                  </button>

                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.92 }}
                    onClick={() => setIsPlaying((p) => !p)}
                    aria-label={isPlaying ? 'Pause track' : 'Play track'}
                    className="bg-melody-gradient flex h-12 w-12 items-center justify-center rounded-full text-white shadow-[0_10px_28px_rgba(255,77,166,0.5)] transition hover:brightness-110 cursor-pointer"
                  >
                    {isPlaying ? (
                      <Pause className="h-5 w-5 fill-white" />
                    ) : (
                      <Play className="ml-0.5 h-5 w-5 fill-white" />
                    )}
                  </motion.button>

                  <button
                    type="button"
                    onClick={nextTrack}
                    aria-label="Next track"
                    className="liquid-pill flex h-10 w-10 items-center justify-center rounded-full text-white/85 transition hover:bg-white/15 cursor-pointer"
                  >
                    <SkipForward className="h-4 w-4" />
                  </button>
                </div>

                <span className="text-[11px] font-medium text-white/45">Spatial</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
