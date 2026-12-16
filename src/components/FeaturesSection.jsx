import React from 'react';
import { motion } from 'framer-motion';
import {
  AudioLines,
  Headphones,
  Layers,
  ListMusic,
  Sparkles,
  Zap,
} from 'lucide-react';
import LiquidGlassCard from './ui/LiquidGlassCard';
import { FEATURES } from '../data/melodyData';

const ICON_MAP = {
  Headphones,
  Sparkles,
  Zap,
  Layers,
  ListMusic,
  AudioLines,
};

export default function FeaturesSection() {
  return (
    <section id="features" className="relative py-24 sm:py-32">
      {/* Subtle Ambient Section Lighting */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-0 h-[360px] w-[620px] -translate-x-1/2 rounded-full bg-[#A855F7]/12 blur-[140px]" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="liquid-pill inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-white/80">
            <Sparkles className="h-3.5 w-3.5 text-[#FF4DA6]" />
            Crafted For Sound
          </span>

          <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Every Detail, <span className="text-melody-gradient">Liquid Smooth.</span>
          </h2>

          <p className="mt-4 text-base leading-relaxed text-white/65 sm:text-lg">
            Engineered to disappear behind the music while wrapping every interaction in soft
            glass depth and luminous precision.
          </p>
        </motion.div>

        {/* 6 Glass Feature Cards */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature, index) => {
            const Icon = ICON_MAP[feature.iconName] ?? Sparkles;
            return (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <LiquidGlassCard className="group h-full p-7 sm:p-8">
                  <div className="flex h-full flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between">
                        {/* Icon inside translucent glass well */}
                        <div
                          className={`relative flex h-13 w-13 items-center justify-center rounded-2xl border border-white/20 bg-gradient-to-br ${feature.accent} shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_10px_28px_rgba(255,77,166,0.18)] transition-transform duration-300 group-hover:scale-105`}
                        >
                          <Icon className="h-6 w-6 text-white drop-shadow-[0_0_10px_rgba(255,77,166,0.65)]" />
                        </div>

                        <span className="rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 text-[11px] font-medium tracking-wide text-white/60">
                          {feature.tag}
                        </span>
                      </div>

                      <h3 className="mt-6 font-display text-xl font-bold tracking-tight text-white">
                        {feature.title}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-white/65 sm:text-[15px]">
                        {feature.description}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center gap-2 text-xs font-semibold text-white/50 transition-colors duration-300 group-hover:text-[#FF4DA6]">
                      <span className="h-1.5 w-1.5 rounded-full bg-current" />
                      <span>Spatial Ready</span>
                    </div>
                  </div>
                </LiquidGlassCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
