import React from 'react';
import { motion } from 'motion/react';
import { ChevronRight, ArrowUpRight, Headphones, Volume2, MousePointer, Keyboard, Watch, Sparkles, Zap } from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { CATEGORIES } from '../../data/mockProducts';

export const CategoryBento: React.FC = () => {
  const { navigateTo } = useShop();

  return (
    <section className="py-20 bg-white dark:bg-[#0d0d0e] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <span className="text-xs font-semibold text-neutral-400 uppercase tracking-wider block mb-2">
              Curated Gadget Lineup
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-neutral-900 dark:text-white">
              Explore by Category.
            </h2>
          </div>
          <button
            onClick={() => navigateTo('store')}
            className="mt-4 md:mt-0 text-sm font-semibold text-[#0071e3] hover:text-[#0077ed] flex items-center gap-1 group"
          >
            <span>View All Gadgets & Accessories</span>
            <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {/* Card 1: Over-Ear Headphones (Col span 2 on md/lg) */}
          <div
            onClick={() => navigateTo('store', undefined, 'headphones')}
            className="md:col-span-2 relative group rounded-3xl overflow-hidden bg-[#161617] text-white p-8 sm:p-10 flex flex-col justify-between min-h-[380px] sm:min-h-[440px] cursor-pointer border border-neutral-800 hover:border-neutral-700 transition-all shadow-xl"
          >
            <div className="relative z-10 max-w-md">
              <div className="flex items-center gap-2 mb-2">
                <Headphones className="w-4 h-4 text-blue-400" />
                <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                  Planar Magnetic Acoustic
                </span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight mb-2">
                Over-Ear Studio Headphones
              </h3>
              <p className="text-sm text-neutral-400 leading-relaxed mb-6">
                45mm planar drivers, 8-microphone active noise cancellation, and bit-perfect lossless USB-C audio with 50+ hours battery life.
              </p>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold text-white bg-white/10 hover:bg-white/20 px-4 py-2 rounded-full backdrop-blur-md transition-colors">
                <span>Explore Headphones</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </div>
            </div>

            <div className="absolute right-0 bottom-0 w-3/5 h-3/5 sm:w-2/3 sm:h-2/3 pointer-events-none transform group-hover:scale-105 group-hover:-translate-y-2 transition-transform duration-700">
              <img
                src="https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=800&q=80"
                alt="Over-Ear Headphones"
                className="w-full h-full object-contain object-right-bottom drop-shadow-2xl"
              />
            </div>
          </div>

          {/* Card 2: Air Buds / Earbuds */}
          <div
            onClick={() => navigateTo('store', undefined, 'earbuds')}
            className="relative group rounded-3xl overflow-hidden bg-[#f5f5f7] dark:bg-[#1a1a1c] text-[#1d1d1f] dark:text-white p-8 flex flex-col justify-between min-h-[380px] sm:min-h-[440px] cursor-pointer border border-neutral-200/80 dark:border-neutral-800 hover:shadow-lg transition-all"
          >
            <div className="relative z-10">
              <div className="flex items-center gap-1.5 mb-2">
                <Volume2 className="w-4 h-4 text-[#0071e3]" />
                <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                  True Wireless
                </span>
              </div>
              <h3 className="text-2xl font-bold tracking-tight mb-2">
                Air Buds & Earbuds
              </h3>
              <p className="text-xs text-neutral-500 dark:text-neutral-400">
                Spatial audio with head tracking, MagSafe fast charging, and IPX7 waterproofing.
              </p>
            </div>

            <div className="w-full h-48 my-auto flex items-center justify-center transform group-hover:scale-110 transition-transform duration-700">
              <img
                src="https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=600&q=80"
                alt="Air Buds"
                className="max-h-44 object-contain drop-shadow-xl"
              />
            </div>

            <div className="relative z-10 flex items-center justify-between text-xs font-semibold">
              <span>From $159</span>
              <span className="text-[#0071e3] group-hover:underline flex items-center gap-1">
                Explore <ChevronRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>

          {/* Card 3: Digital Watches & Smartwatches */}
          <div
            onClick={() => navigateTo('store', undefined, 'watches')}
            className="relative group rounded-3xl overflow-hidden bg-[#f5f5f7] dark:bg-[#1a1a1c] text-[#1d1d1f] dark:text-white p-8 flex flex-col justify-between min-h-[380px] sm:min-h-[440px] cursor-pointer border border-neutral-200/80 dark:border-neutral-800 hover:shadow-lg transition-all"
          >
            <div className="relative z-10">
              <div className="flex items-center gap-1.5 mb-2">
                <Watch className="w-4 h-4 text-[#0071e3]" />
                <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                  Titanium & Solar
                </span>
              </div>
              <h3 className="text-2xl font-bold tracking-tight mb-2">
                Digital & Smart Watches
              </h3>
              <p className="text-xs text-neutral-500 dark:text-neutral-400">
                49mm titanium cases, 3,000 nits, dual GPS, and retro solar timepieces.
              </p>
            </div>

            <div className="w-full h-48 my-auto flex items-center justify-center transform group-hover:scale-110 transition-transform duration-700">
              <img
                src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=600&q=80"
                alt="Digital Watch"
                className="max-h-44 object-contain drop-shadow-xl"
              />
            </div>

            <div className="relative z-10 flex items-center justify-between text-xs font-semibold">
              <span>From $269</span>
              <span className="text-[#0071e3] group-hover:underline flex items-center gap-1">
                Explore <ChevronRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>

          {/* Card 4: Precision Mice & Trackpads */}
          <div
            onClick={() => navigateTo('store', undefined, 'mice')}
            className="relative group rounded-3xl overflow-hidden bg-[#161617] text-white p-8 flex flex-col justify-between min-h-[340px] cursor-pointer border border-neutral-800 hover:border-neutral-700 transition-all shadow-md"
          >
            <div className="relative z-10">
              <div className="flex items-center gap-1.5 mb-1">
                <MousePointer className="w-4 h-4 text-blue-400" />
                <span className="text-xs font-semibold uppercase tracking-wider text-blue-400">
                  57° Handshake
                </span>
              </div>
              <h3 className="text-xl font-bold tracking-tight mb-1">
                Ergonomic & Gaming Mice
              </h3>
              <p className="text-xs text-neutral-400">
                MagSpeed electromagnetic scroll, 48g magnesium gaming speed & Force Touch glass.
              </p>
            </div>

            <div className="w-full h-36 my-2 flex items-center justify-center transform group-hover:scale-105 transition-transform duration-500">
              <img
                src="https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=600&q=80"
                alt="Precision Mouse"
                className="max-h-32 object-contain drop-shadow-xl"
              />
            </div>

            <div className="relative z-10 flex items-center justify-between text-xs font-semibold text-neutral-300">
              <span>From $109</span>
              <span className="flex items-center gap-1 text-white hover:underline">
                View Mice <ChevronRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>

          {/* Card 5: Keyboards (Col span 2 on md/lg) */}
          <div
            onClick={() => navigateTo('store', undefined, 'keyboards')}
            className="md:col-span-2 relative group rounded-3xl overflow-hidden bg-gradient-to-br from-neutral-900 via-neutral-950 to-black text-white p-8 sm:p-10 flex flex-col justify-between min-h-[340px] cursor-pointer border border-neutral-800 hover:border-neutral-700 transition-all shadow-xl"
          >
            <div className="relative z-10 max-w-sm">
              <div className="flex items-center gap-1.5 mb-1">
                <Keyboard className="w-4 h-4 text-amber-400" />
                <span className="text-xs font-semibold uppercase tracking-wider text-amber-400">
                  Acoustic Gasket
                </span>
              </div>
              <h3 className="text-2xl font-bold tracking-tight mb-1">
                Mechanical Keyboards
              </h3>
              <p className="text-xs text-neutral-400 leading-relaxed mb-4">
                CNC aluminum housings, factory-lubed switches for deep acoustic thock, Touch ID biometrics, and split ergo matrix.
              </p>
              <div className="inline-flex items-center gap-1 text-xs font-semibold text-[#0071e3] hover:text-[#0077ed]">
                <span>Explore Keyboards</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </div>
            </div>

            <div className="absolute right-4 bottom-2 w-1/2 h-4/5 pointer-events-none transform group-hover:scale-105 transition-transform duration-700">
              <img
                src="https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=600&q=80"
                alt="Mechanical Keyboard"
                className="w-full h-full object-contain object-right-bottom drop-shadow-2xl"
              />
            </div>
          </div>

          {/* Card 6: Electronic Gadgets */}
          <div
            onClick={() => navigateTo('store', undefined, 'gadgets')}
            className="relative group rounded-3xl overflow-hidden bg-[#f5f5f7] dark:bg-[#1a1a1c] text-[#1d1d1f] dark:text-white p-8 flex flex-col justify-between min-h-[340px] cursor-pointer border border-neutral-200/80 dark:border-neutral-800 hover:shadow-lg transition-all"
          >
            <div className="relative z-10">
              <div className="flex items-center gap-1.5 mb-1">
                <Zap className="w-4 h-4 text-[#0071e3]" />
                <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                  Electronic Desk
                </span>
              </div>
              <h3 className="text-xl font-bold tracking-tight mb-1">
                Gadgets & Chargers
              </h3>
              <p className="text-xs text-neutral-500 dark:text-neutral-400">
                25W Qi2 MagSafe docks, 15-key LCD decks, Hi-Fi DACs & smart rings.
              </p>
            </div>

            <div className="w-full h-36 my-2 flex items-center justify-center transform group-hover:scale-105 transition-transform duration-500">
              <img
                src="https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=600&q=80"
                alt="Electronic Gadgets"
                className="max-h-32 object-contain drop-shadow-md"
              />
            </div>

            <div className="relative z-10 flex items-center justify-between text-xs font-semibold">
              <span>From $99</span>
              <span className="text-[#0071e3] group-hover:underline flex items-center gap-1">
                Shop Gadgets <ChevronRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
