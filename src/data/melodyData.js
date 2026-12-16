export const NAV_LINKS = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'Features', href: '#features', id: 'features' },
  { label: 'Experience', href: '#experience', id: 'experience' },
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export const HERO_TRACKS = [
  {
    id: 'midnight-prism',
    title: 'Midnight Prism',
    artist: 'Aether & Nova',
    album: 'Liquid Horizons',
    durationSec: 234,
    bpm: 118,
    quality: '24-Bit Spatial',
    artworkGradient: 'from-[#FF4DA6] via-[#A855F7] to-[#3B82F6]',
    glowColor: 'rgba(255, 77, 166, 0.42)',
    ringAccent: '#FF4DA6',
  },
  {
    id: 'velvet-aurora',
    title: 'Velvet Aurora',
    artist: 'Kairo Solis',
    album: 'Glass Resonance',
    durationSec: 208,
    bpm: 104,
    quality: 'Lossless 96kHz',
    artworkGradient: 'from-[#A855F7] via-[#8B5CF6] to-[#FF4DA6]',
    glowColor: 'rgba(168, 85, 247, 0.45)',
    ringAccent: '#A855F7',
  },
  {
    id: 'neon-solitude',
    title: 'Neon Solitude',
    artist: 'Lyra Vance',
    album: 'Subzero Echoes',
    durationSec: 256,
    bpm: 124,
    quality: 'Dolby Spatial',
    artworkGradient: 'from-[#EC4899] via-[#8B5CF6] to-[#14B8A6]',
    glowColor: 'rgba(139, 92, 246, 0.42)',
    ringAccent: '#8B5CF6',
  },
];

export const FEATURES = [
  {
    id: 'high-quality',
    title: 'High Quality Music Experience',
    description:
      'Studio-mastered clarity with dynamic spatial separation that preserves every subtle breath, harmonic, and sub-bass pulse.',
    tag: '24-Bit / 192kHz',
    iconName: 'Headphones',
    accent: 'from-[#FF4DA6]/30 to-[#A855F7]/20',
  },
  {
    id: 'smart-discovery',
    title: 'Smart Music Discovery',
    description:
      'Fluid taste intelligence maps mood, tempo, and texture to surface hidden gems right as your evening unfolds.',
    tag: 'Adaptive Radar',
    iconName: 'Sparkles',
    accent: 'from-[#A855F7]/30 to-[#8B5CF6]/20',
  },
  {
    id: 'smooth-streaming',
    title: 'Smooth Streaming Experience',
    description:
      'Instantaneous zero-stutter playback engineered for seamless transitions between tracks, devices, and listening spaces.',
    tag: 'Zero Latency',
    iconName: 'Zap',
    accent: 'from-[#8B5CF6]/30 to-[#FF4DA6]/20',
  },
  {
    id: 'audio-interface',
    title: 'Beautiful Audio Interface',
    description:
      'Translucent iOS 26 Liquid Glass surfaces bend ambient artwork light in real time with tactile depth and calm focus.',
    tag: 'Liquid Glass UI',
    iconName: 'Layers',
    accent: 'from-[#FF4DA6]/30 to-[#8B5CF6]/20',
  },
  {
    id: 'personalized-playlists',
    title: 'Personalized Playlists',
    description:
      'Living mixes that evolve organically with your morning energy, late-night drives, and deep focus sessions.',
    tag: 'Dynamic Mixes',
    iconName: 'ListMusic',
    accent: 'from-[#A855F7]/30 to-[#FF4DA6]/20',
  },
  {
    id: 'modern-experience',
    title: 'Modern Music Experience',
    description:
      'Built from the ground up for spatial acoustics, motion-reactive visuals, and effortless gesture control.',
    tag: 'Spatial Engine',
    iconName: 'AudioLines',
    accent: 'from-[#8B5CF6]/30 to-[#A855F7]/20',
  },
];

export const SOUNDSTAGE_MODES = [
  {
    id: 'spatial-studio',
    label: 'Spatial Studio',
    subtitle: '360° Dimensional Depth',
    frequencyProfile: [0.85, 0.65, 0.92, 0.72, 0.88],
    primary: '#FF4DA6',
    secondary: '#A855F7',
    stageMetric: '360° Stage',
    dynamicRange: '+14.2 dB',
  },
  {
    id: 'midnight-club',
    label: 'Midnight Pulse',
    subtitle: 'Deep Sub-Harmonic Glow',
    frequencyProfile: [1.0, 0.82, 0.58, 0.85, 0.96],
    primary: '#A855F7',
    secondary: '#8B5CF6',
    stageMetric: 'Sub-Bass Boost',
    dynamicRange: '+18.0 dB',
  },
  {
    id: 'velvet-acoustic',
    label: 'Velvet Acoustic',
    subtitle: 'Warm Intimate Presence',
    frequencyProfile: [0.55, 0.88, 0.96, 0.82, 0.6],
    primary: '#FF4DA6',
    secondary: '#8B5CF6',
    stageMetric: 'Pure Warmth',
    dynamicRange: '+11.8 dB',
  },
];

export const EXPERIENCE_LAYERS = [
  {
    id: 'layer-front',
    title: 'Solaris Resonance',
    artist: 'MIRA & VEX',
    mood: 'Euphoric Synth',
    gradient: 'from-[#FF4DA6] via-[#C026D3] to-[#8B5CF6]',
  },
  {
    id: 'layer-mid',
    title: 'Glass Cathedral',
    artist: 'Soren Hale',
    mood: 'Ambient Spatial',
    gradient: 'from-[#A855F7] via-[#6366F1] to-[#FF4DA6]',
  },
  {
    id: 'layer-back',
    title: 'Afterglow Frequency',
    artist: 'Nyx Collective',
    mood: 'Late Night Beat',
    gradient: 'from-[#8B5CF6] via-[#EC4899] to-[#A855F7]',
  },
];
