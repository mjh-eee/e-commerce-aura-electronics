import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Headphones, MousePointer, Keyboard, Watch, Sparkles, ChevronRight, ShieldCheck, Zap } from 'lucide-react';
import { useShop } from '../../context/ShopContext';

export const CinematicShowcase: React.FC = () => {
  const { navigateTo } = useShop();
  const [activeFeature, setActiveFeature] = useState(0);

  const features = [
    {
      id: 'planar',
      icon: Headphones,
      title: '45mm Planar Magnetic Transducers',
      subtitle: 'Zero distortion acoustic architecture.',
      description:
        'A sub-micron thin polymer diaphragm suspended between symmetrical neodymium N52 magnetic arrays. Delivers surgical transient response, expansive holographic soundstaging, and bit-perfect lossless playback up to 50kHz.',
      metric: '0.05% THD',
      detail: 'Hi-Res Audio Certified with dual independent DAC amplification channels.',
      targetProduct: 'aura-studio-master-anc',
      image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=800&q=85'
    },
    {
      id: 'magspeed',
      icon: MousePointer,
      title: 'MagSpeed Electromagnetic Scroll',
      subtitle: 'Scroll 1,000 lines in a single second.',
      description:
        'Machined from solid stainless steel, the MagSpeed wheel shifts automatically between precise line-by-line ratcheting and hyper-fast free-spinning mode with zero mechanical wear. Paired with a 57-degree natural handshake angle.',
      metric: '1,000 Lines/s',
      detail: '8000 DPI Darkfield sensor tracks flawlessly on clear glass.',
      targetProduct: 'aura-precision-ergo-mouse',
      image: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=800&q=85'
    },
    {
      id: 'gasket',
      icon: Keyboard,
      title: 'Poron Gasket Acoustic Suspension',
      subtitle: 'The deep, satisfying mechanical "thock".',
      description:
        'The PCB and flex-cut polycarbonate switch plate float on soft Poron foam isolation strips inside a solid 6063 CNC aluminum enclosure. Eliminates pinging and provides cushioned, ergonomic keystroke flex.',
      metric: '6063 CNC Milled',
      detail: 'Factory-lubed mechanical switches with double-shot PBT keycaps.',
      targetProduct: 'aura-tactile-pro-keyboard',
      image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=85'
    },
    {
      id: 'titanium-watch',
      icon: Watch,
      title: 'Grade 5 Titanium & Dual GPS',
      subtitle: 'Rugged horological endurance.',
      description:
        'A 49mm aerospace titanium case engineered to withstand 100 meters of water pressure, dive depths up to 40m, and severe shock. Features dual-frequency L1 and L5 GPS for pinpoint route precision through dense forests or city canyons.',
      metric: '3,000 Nits OLED',
      detail: 'Up to 72 hours of continuous multi-day expedition tracking.',
      targetProduct: 'aura-watch-ultra-2',
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=85'
    }
  ];

  return (
    <section id="cinematic-showcase" className="py-24 sm:py-32 bg-[#000000] text-white overflow-hidden relative">
      {/* Background Grid Pattern & Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(#262626_1px,transparent_1px)] [background-size:24px_24px] opacity-25" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gradient-to-tr from-blue-500/10 via-amber-500/5 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-xs font-semibold text-blue-400 uppercase tracking-widest block">
            Gadget Engineering Insights
          </span>
          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight">
            Acoustics. Biomechanics. Precision.
          </h2>
          <p className="text-base sm:text-lg text-neutral-400">
            Discover the engineering breakthroughs powering our headphones, mice, keyboards, and digital watches.
          </p>
        </div>

        {/* Feature Navigation Tabs */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-4xl mx-auto mb-12">
          {features.map((feat, idx) => {
            const Icon = feat.icon;
            const isActive = activeFeature === idx;
            return (
              <button
                key={feat.id}
                onClick={() => setActiveFeature(idx)}
                className={`p-4 rounded-2xl text-left transition-all border ${
                  isActive
                    ? 'bg-neutral-900 border-blue-500/60 shadow-lg shadow-blue-500/10 ring-1 ring-blue-500/30'
                    : 'bg-neutral-950/60 border-neutral-800/80 hover:bg-neutral-900/60 text-neutral-400 hover:text-white'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <Icon className={`w-5 h-5 ${isActive ? 'text-blue-400' : 'text-neutral-500'}`} />
                  {isActive && (
                    <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
                  )}
                </div>
                <div className="text-xs font-bold text-white line-clamp-1">{feat.title}</div>
                <div className="text-[11px] text-neutral-400">{feat.metric}</div>
              </button>
            );
          })}
        </div>

        {/* Feature Detail Showcase Box */}
        <div className="max-w-5xl mx-auto rounded-3xl bg-neutral-950/80 border border-neutral-800 p-8 sm:p-12 backdrop-blur-xl shadow-2xl relative overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFeature}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center"
            >
              {/* Text side */}
              <div className="space-y-5">
                <div className="inline-block px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs font-bold uppercase tracking-wider">
                  {features[activeFeature].metric}
                </div>

                <h3 className="text-2xl sm:text-4xl font-bold tracking-tight text-white">
                  {features[activeFeature].title}
                </h3>

                <p className="text-sm sm:text-base text-neutral-300 leading-relaxed">
                  {features[activeFeature].description}
                </p>

                <div className="pt-4 border-t border-neutral-800/80 flex items-center justify-between">
                  <span className="text-xs text-neutral-400">
                    {features[activeFeature].detail}
                  </span>
                </div>

                <div className="pt-2">
                  <button
                    onClick={() => navigateTo('product', features[activeFeature].targetProduct)}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0071e3] text-white text-xs font-bold hover:bg-[#0077ed] transition-colors shadow-md"
                  >
                    <span>Configure Hardware</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Visual render side */}
              <div className="relative aspect-square rounded-2xl bg-gradient-to-b from-neutral-900 to-black p-6 flex items-center justify-center border border-neutral-800/80 overflow-hidden">
                <img
                  src={features[activeFeature].image}
                  alt={features[activeFeature].title}
                  className="w-4/5 h-4/5 object-contain drop-shadow-2xl hover:scale-105 transition-transform duration-500"
                />

                {/* Hotspot HUD Tag */}
                <div className="absolute bottom-4 left-4 right-4 p-3 rounded-xl bg-black/75 backdrop-blur-md border border-white/10 text-[11px] text-neutral-300 flex items-center justify-between">
                  <span className="font-mono text-blue-400">ENGINEERED SPECS</span>
                  <span>Aura Design Lab</span>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
