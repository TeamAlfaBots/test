import React from 'react';

/**
 * Renders the official Melody Music logo inside a refined Liquid Glass frame
 * without altering the supplied logo asset itself.
 */
export default function BrandLogo({ size = 'md', showWordmark = true, className = '' }) {
  const sizeClasses = {
    sm: 'h-8 w-8 rounded-xl',
    md: 'h-10 w-10 rounded-xl',
    lg: 'h-12 w-12 rounded-2xl',
  };

  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <div
        className={`relative overflow-hidden border border-white/25 bg-white/10 shadow-[0_0_24px_rgba(255,77,166,0.22),inset_0_1px_0_rgba(255,255,255,0.35)] ${sizeClasses[size]}`}
      >
        <img
          src="/melody-logo.jpg"
          alt="Melody Music official logo"
          className="h-full w-full object-cover"
          loading="eager"
          decoding="async"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-white/20"
        />
      </div>

      {showWordmark && (
        <div className="flex flex-col leading-none">
          <span className="font-display text-base font-bold tracking-tight text-white sm:text-lg">
            Melody <span className="text-melody-gradient">Music</span>
          </span>
          <span className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.2em] text-white/45">
            Spatial Audio
          </span>
        </div>
      )}
    </div>
  );
}
