import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

/**
 * Magnetic interactive CTA button with primary gradient or liquid glass styling.
 */
export default function MagneticButton({
  children,
  variant = 'primary',
  className = '',
  onClick,
  href,
  ariaLabel,
  strength = 0.28,
}) {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 18 });
  const springY = useSpring(y, { stiffness: 260, damping: 18 });

  const handlePointerMove = (e) => {
    if (e.pointerType === 'touch' || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(dx * strength);
    y.set(dy * strength);
  };

  const handlePointerLeave = () => {
    x.set(0);
    y.set(0);
  };

  const baseStyles =
    'group relative inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-semibold tracking-wide transition-all duration-300 cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF4DA6]/70';

  const variantStyles =
    variant === 'primary'
      ? 'bg-melody-gradient text-white shadow-[0_10px_35px_-6px_rgba(255,77,166,0.55),inset_0_1px_1px_rgba(255,255,255,0.4)] hover:shadow-[0_14px_42px_-4px_rgba(168,85,247,0.68),inset_0_1px_1px_rgba(255,255,255,0.5)]'
      : 'liquid-pill text-white/95 hover:bg-white/12 hover:border-white/25 hover:text-white';

  const content = (
    <>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden rounded-full"
      >
        <span className="absolute -left-full top-0 h-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-[320%]" />
      </span>
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </>
  );

  if (href) {
    return (
      <motion.a
        ref={ref}
        href={href}
        aria-label={ariaLabel}
        style={{ x: springX, y: springY }}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        whileTap={{ scale: 0.96 }}
        className={`${baseStyles} ${variantStyles} ${className}`}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button
      ref={ref}
      type="button"
      aria-label={ariaLabel}
      onClick={onClick}
      style={{ x: springX, y: springY }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      whileTap={{ scale: 0.96 }}
      className={`${baseStyles} ${variantStyles} ${className}`}
    >
      {content}
    </motion.button>
  );
}
