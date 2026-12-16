import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles } from 'lucide-react';
import MagneticButton from './ui/MagneticButton';

export default function CTASection({ onOpenPreview }) {
  return (
    <section id="contact" className="relative overflow-hidden py-24 sm:py-32">
      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="liquid-glass-elevated relative overflow-hidden rounded-[38px] px-6 py-16 text-center sm:px-14 sm:py-24"
        >
          {/* Subtle Animated Gradient Background */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
            <motion.div
              animate={{
                scale: [1, 1.12, 1],
                rotate: [0, 12, 0],
              }}
              transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-[#FF4DA6]/25 blur-[110px]"
            />
            <motion.div
              animate={{
                scale: [1.08, 1, 1.08],
                rotate: [0, -14, 0],
              }}
              transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-[#8B5CF6]/30 blur-[120px]"
            />
            <div className="absolute inset-x-12 top-0 h-px bg-gradient-to-r from-transparent via-white/45 to-transparent" />
          </div>

          <div className="relative z-10 mx-auto max-w-2xl">
            <span className="liquid-pill inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-white/85">
              <Sparkles className="h-3.5 w-3.5 text-[#FF4DA6]" />
              Spatial Sound Awaits
            </span>

            <h2 className="mt-6 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Ready to Feel <span className="text-melody-gradient">the Music?</span>
            </h2>

            <p className="mt-5 text-base leading-relaxed text-white/70 sm:text-lg">
              Step into a world where every beat feels different.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <MagneticButton
                variant="primary"
                onClick={onOpenPreview}
                className="px-8 py-4 text-base"
              >
                <span>Explore Melody Music</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </MagneticButton>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
