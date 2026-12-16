import React from 'react';
import { Disc3, Globe, Headphones, Radio, Share2 } from 'lucide-react';
import BrandLogo from './ui/BrandLogo';
import { NAV_LINKS } from '../data/melodyData';

const SOCIAL_LINKS = [
  { label: 'Melody Radio', icon: Radio, href: '#experience' },
  { label: 'Spatial Studio', icon: Headphones, href: '#features' },
  { label: 'Community', icon: Globe, href: '#about' },
  { label: 'Share Melody', icon: Share2, href: '#contact' },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-[#08080D] py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-center">
          {/* Brand */}
          <div className="md:col-span-5">
            <BrandLogo size="md" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/55">
              A futuristic 3D Liquid Glass music experience crafted for listeners who feel
              every beat, shimmer, and frequency.
            </p>
          </div>

          {/* Navigation Links */}
          <nav aria-label="Footer navigation" className="md:col-span-4">
            <ul className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-white/65">
              {NAV_LINKS.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Social Placeholders */}
          <div className="flex items-center gap-3 md:col-span-3 md:justify-end">
            {SOCIAL_LINKS.map((item) => {
              const Icon = item.icon;
              return (
                <a
                  key={item.label}
                  href={item.href}
                  aria-label={item.label}
                  title={item.label}
                  className="liquid-pill flex h-10 w-10 items-center justify-center rounded-full text-white/70 transition hover:border-[#FF4DA6]/50 hover:bg-white/12 hover:text-white"
                >
                  <Icon className="h-4 w-4" />
                </a>
              );
            })}
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 text-xs text-white/45 sm:flex-row">
          <p>© {new Date().getFullYear()} Melody Music. All rights reserved.</p>
          <div className="inline-flex items-center gap-2 text-white/50">
            <Disc3 className="h-3.5 w-3.5 text-[#FF4DA6]" />
            <span>Crafted with Liquid Glass Spatial Design</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
