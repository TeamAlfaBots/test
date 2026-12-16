import React, { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import FeaturesSection from './components/FeaturesSection';
import ExperienceSection from './components/ExperienceSection';
import AboutSection from './components/AboutSection';
import CTASection from './components/CTASection';
import Footer from './components/Footer';
import ExperienceModal from './components/ExperienceModal';
import { NAV_LINKS } from './data/melodyData';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [isPlaying, setIsPlaying] = useState(true);
  const [trackIndex, setTrackIndex] = useState(0);
  const [previewOpen, setPreviewOpen] = useState(false);

  useEffect(() => {
    const sections = NAV_LINKS.map((link) => document.getElementById(link.id)).filter(Boolean);
    if (sections.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-40% 0px -45% 0px', threshold: 0.05 }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#08080D] text-white selection:bg-[#FF4DA6]/30 selection:text-white">
        <Navbar
          activeSection={activeSection}
          onOpenPreview={() => setPreviewOpen(true)}
        />

        <main>
          <HeroSection
            isPlaying={isPlaying}
            setIsPlaying={setIsPlaying}
            trackIndex={trackIndex}
            setTrackIndex={setTrackIndex}
            onOpenPreview={() => setPreviewOpen(true)}
          />
          <FeaturesSection />
          <ExperienceSection
            isPlaying={isPlaying}
            setIsPlaying={setIsPlaying}
          />
          <AboutSection />
          <CTASection onOpenPreview={() => setPreviewOpen(true)} />
        </main>

        <Footer />

        <ExperienceModal
          open={previewOpen}
          onClose={() => setPreviewOpen(false)}
          isPlaying={isPlaying}
          setIsPlaying={setIsPlaying}
          trackIndex={trackIndex}
          setTrackIndex={setTrackIndex}
        />
      </div>
    </MotionConfig>
  );
}
