import React, { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Disc3, Headphones, Pause, Play, Sparkles, X } from 'lucide-react';
import BrandLogo from './ui/BrandLogo';
import { HERO_TRACKS } from '../data/melodyData';

export default function ExperienceModal({
  open,
  onClose,
  isPlaying,
  setIsPlaying,
  trackIndex,
  setTrackIndex,
}) {
  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const currentTrack = HERO_TRACKS[trackIndex] ?? HERO_TRACKS[0];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="melody-preview-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xl"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ type: 'spring', stiffness: 280, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
            className="liquid-glass-elevated relative w-full max-w-lg overflow-hidden rounded-[32px] p-6 sm:p-8"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#FF4DA6]/25 blur-[70px]"
            />

            <div className="relative z-10 flex items-center justify-between">
              <BrandLogo size="sm" />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close preview modal"
                className="liquid-pill flex h-9 w-9 items-center justify-center rounded-full text-white/80 transition hover:bg-white/15 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative z-10 mt-6">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#FF4DA6]">
                <Sparkles className="h-3.5 w-3.5" />
                Interactive Spatial Preview
              </span>
              <h3
                id="melody-preview-title"
                className="mt-2 font-display text-2xl font-bold text-white"
              >
                Welcome to Melody Music
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-white/65">
                Choose a curated spatial session below to control the live hero deck and
                harmonic stage visualizer across the page.
              </p>
            </div>

            <div className="relative z-10 mt-5 space-y-2.5">
              {HERO_TRACKS.map((track, idx) => {
                const selected = idx === trackIndex;
                return (
                  <button
                    key={track.id}
                    type="button"
                    onClick={() => {
                      setTrackIndex(idx);
                      setIsPlaying(true);
                    }}
                    className={`flex w-full items-center justify-between rounded-2xl border p-3.5 text-left transition cursor-pointer ${
                      selected
                        ? 'border-[#FF4DA6]/50 bg-white/12 shadow-[0_0_24px_rgba(255,77,166,0.18)]'
                        : 'border-white/10 bg-white/[0.04] hover:bg-white/[0.08]'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${track.artworkGradient}`}
                      >
                        <Disc3
                          className={`h-5 w-5 text-white ${
                            selected && isPlaying ? 'animate-spin' : ''
                          }`}
                        />
                      </div>
                      <div>
                        <p className="font-display text-sm font-bold text-white">
                          {track.title}
                        </p>
                        <p className="text-xs text-white/55">
                          {track.artist} · {track.quality}
                        </p>
                      </div>
                    </div>

                    <span className="rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-white/75">
                      {track.bpm} BPM
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="relative z-10 mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5">
              <div className="flex items-center gap-2 text-xs text-white/60">
                <Headphones className="h-4 w-4 text-[#A855F7]" />
                <span>Active: {currentTrack.title}</span>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setIsPlaying((p) => !p)}
                  className="bg-melody-gradient inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold text-white shadow-[0_8px_24px_rgba(255,77,166,0.45)] transition hover:brightness-110 cursor-pointer"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="h-3.5 w-3.5 fill-white" />
                      <span>Pause Stage</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-3.5 w-3.5 fill-white" />
                      <span>Play Stage</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
