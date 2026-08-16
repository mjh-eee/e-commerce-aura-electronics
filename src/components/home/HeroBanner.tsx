import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronRight, 
  Sparkles, 
  Headphones, 
  Disc, 
  MousePointer, 
  Keyboard, 
  Watch, 
  Zap, 
  Volume2, 
  ShieldCheck, 
  Check 
} from 'lucide-react';
import { useShop } from '../../context/ShopContext';

export const HeroBanner: React.FC = () => {
  const { navigateTo, products } = useShop();

  const heroItemIds = [
    'aura-studio-master-anc',
    'aura-pods-pro-2',
    'aura-precision-ergo-mouse',
    'aura-tactile-pro-keyboard',
    'aura-watch-ultra-2'
  ];

  const heroProducts = heroItemIds
    .map((id) => products.find((p) => p.id === id))
    .filter(Boolean);

  const [selectedHeroIndex, setSelectedHeroIndex] = useState(0);
  const [activeColorIndex, setActiveColorIndex] = useState(0);

  const currentHero = heroProducts[selectedHeroIndex] || products[0];

  const handleHeroSelect = (index: number) => {
    setSelectedHeroIndex(index);
    setActiveColorIndex(0);
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'headphones':
        return Headphones;
      case 'earbuds':
        return Volume2;
      case 'mice':
        return MousePointer;
      case 'keyboards':
        return Keyboard;
      case 'watches':
        return Watch;
      default:
        return Zap;
    }
  };

  return (
    <section className="relative overflow-hidden bg-[#f5f5f7] dark:bg-[#000000] text-[#1d1d1f] dark:text-[#f5f5f7] pt-10 pb-20 sm:pt-14 sm:pb-28">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] sm:w-[900px] h-[400px] sm:h-[600px] bg-gradient-to-b from-blue-200/20 via-neutral-300/15 to-transparent dark:from-blue-500/10 dark:via-neutral-800/20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Gadget Switcher Bar */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex items-center gap-1 p-1.5 rounded-full bg-white/90 dark:bg-neutral-900/90 backdrop-blur-xl border border-neutral-200/80 dark:border-neutral-800 shadow-sm overflow-x-auto max-w-full">
            {heroProducts.map((prod, idx) => {
              if (!prod) return null;
              const Icon = getCategoryIcon(prod.category);
              const isSelected = selectedHeroIndex === idx;
              return (
                <button
                  key={prod.id}
                  onClick={() => handleHeroSelect(idx)}
                  className={`flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                    isSelected
                      ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 shadow-sm'
                      : 'text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{prod.name.split(' ')[1] || prod.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Eyebrow & Title */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentHero?.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
            className="text-center max-w-3xl mx-auto space-y-3"
          >
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-neutral-900/5 dark:bg-white/10 text-neutral-800 dark:text-neutral-200 text-xs font-semibold tracking-wide">
              <Sparkles className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
              <span>Flagship Electronic Gadget</span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-neutral-900 dark:text-white">
              {currentHero?.name}
            </h1>

            <p className="text-xl sm:text-2xl lg:text-3xl font-medium text-neutral-600 dark:text-neutral-300 tracking-tight">
              {currentHero?.tagline}
            </p>

            <p className="text-sm sm:text-base text-neutral-500 dark:text-neutral-400">
              ${currentHero?.discountPrice ?? currentHero?.price}{' '}
              {currentHero?.discountPrice && (
                <span className="line-through text-neutral-400 ml-1.5">${currentHero?.price}</span>
              )}{' '}
              · Free express shipping & 30-day trial
            </p>

            {/* Action CTAs */}
            <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
              <button
                onClick={() => navigateTo('product', currentHero?.id)}
                className="px-8 py-3.5 rounded-full bg-[#0071e3] text-white hover:bg-[#0077ed] font-semibold text-sm hover:scale-105 active:scale-95 transition-all shadow-md flex items-center gap-2"
              >
                <span>Order Now</span>
                <ChevronRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => {
                  const specSection = document.getElementById('cinematic-showcase');
                  specSection?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-7 py-3.5 rounded-full bg-white dark:bg-neutral-900 text-neutral-900 dark:text-white border border-neutral-200 dark:border-neutral-800 font-semibold text-sm hover:bg-neutral-50 dark:hover:bg-neutral-800 transition-colors shadow-xs"
              >
                Explore Specifications
              </button>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Product Visual Stage & Color Switcher */}
        <div className="mt-8 sm:mt-12 max-w-4xl mx-auto flex flex-col items-center">
          {/* Main Display Image */}
          <div 
            onClick={() => navigateTo('product', currentHero?.id)}
            className="relative w-full aspect-16/10 max-h-[460px] flex items-center justify-center cursor-pointer group"
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={`${currentHero?.id}-${activeColorIndex}`}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.4 }}
                src={currentHero?.images[activeColorIndex] || currentHero?.images[0]}
                alt={currentHero?.name}
                className="w-full h-full object-contain drop-shadow-2xl group-hover:scale-103 transition-transform duration-500 max-h-[420px]"
              />
            </AnimatePresence>
          </div>

          {/* Color Switcher Bar */}
          {currentHero?.colors && currentHero.colors.length > 0 && (
            <div className="mt-4 flex flex-col items-center gap-2.5">
              <span className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
                Finish: <strong className="text-neutral-900 dark:text-white font-semibold">{currentHero.colors[activeColorIndex]?.name}</strong>
              </span>
              <div className="flex items-center gap-2.5 p-1.5 rounded-full bg-white/90 dark:bg-neutral-900/90 backdrop-blur-md border border-neutral-200 dark:border-neutral-800 shadow-sm">
                {currentHero.colors.map((color, idx) => (
                  <button
                    key={color.name}
                    onClick={() => setActiveColorIndex(idx)}
                    className={`w-6 h-6 rounded-full transition-all flex items-center justify-center ${
                      activeColorIndex === idx
                        ? 'ring-2 ring-[#0071e3] scale-110 shadow-xs'
                        : 'opacity-80 hover:opacity-100 hover:scale-105'
                    }`}
                    style={{ backgroundColor: color.hex }}
                    title={color.name}
                    aria-label={color.name}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Spec Badges for Current Gadget */}
          <div className="mt-10 grid grid-cols-2 sm:grid-cols-4 gap-3.5 w-full max-w-3xl">
            {Object.entries(currentHero?.specs || {}).slice(0, 4).map(([key, value]) => (
              <div key={key} className="p-4 rounded-2xl bg-white dark:bg-neutral-900/80 border border-neutral-200/80 dark:border-neutral-800/80 text-center shadow-xs">
                <p className="text-[11px] font-medium text-neutral-400 uppercase tracking-wider">{key}</p>
                <p className="text-xs sm:text-sm font-bold text-neutral-900 dark:text-white mt-1 line-clamp-2">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
