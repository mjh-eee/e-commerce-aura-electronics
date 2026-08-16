import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, X, ChevronRight, Sparkles, Tag, ArrowUpRight } from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { Product } from '../../types';

export const SearchModal: React.FC = () => {
  const { isSearchOpen, setIsSearchOpen, products, navigateTo } = useShop();
  const [searchTerm, setSearchTerm] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setSearchTerm('');
    }
  }, [isSearchOpen]);

  const filteredProducts = searchTerm.trim() === '' 
    ? [] 
    : products.filter((p) => {
        const query = searchTerm.toLowerCase();
        return (
          p.name.toLowerCase().includes(query) ||
          p.tagline.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query) ||
          p.brand.toLowerCase().includes(query) ||
          p.tags.some(t => t.toLowerCase().includes(query))
        );
      });

  const popularSearches = [
    'Aura Phone 16 Pro',
    'Titanium',
    'Liquid Retina XDR',
    'AuraPods Max',
    'M4 Max Studio',
    'MagSafe Fast Charger'
  ];

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-black/60 backdrop-blur-md">
          {/* Overlay click to close */}
          <div 
            className="fixed inset-0" 
            onClick={() => setIsSearchOpen(false)} 
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative z-10 w-full max-w-2xl bg-white dark:bg-[#1c1c1e] rounded-2xl shadow-2xl border border-neutral-200 dark:border-neutral-800 overflow-hidden"
          >
            {/* Search Input Bar */}
            <div className="flex items-center px-4 py-3.5 border-b border-neutral-100 dark:border-neutral-800">
              <Search className="w-5 h-5 text-neutral-400 shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search products, specs, silicon chips, or accessories..."
                className="w-full bg-transparent px-3 py-1 text-base text-neutral-900 dark:text-white placeholder-neutral-400 focus:outline-none"
              />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm('')}
                  className="p-1 rounded-full text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200 mr-1"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
              <button
                onClick={() => setIsSearchOpen(false)}
                className="text-xs font-semibold text-neutral-500 hover:text-neutral-800 dark:hover:text-neutral-200 px-2 py-1 bg-neutral-100 dark:bg-neutral-800 rounded-md"
              >
                ESC
              </button>
            </div>

            {/* Content Area */}
            <div className="max-h-[60vh] overflow-y-auto p-4 space-y-4">
              {searchTerm.trim() === '' ? (
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-2.5">
                    <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                    Quick Suggestions
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {popularSearches.map((item) => (
                      <button
                        key={item}
                        onClick={() => setSearchTerm(item)}
                        className="text-xs px-3 py-1.5 rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-neutral-700 transition-colors flex items-center gap-1.5"
                      >
                        <Tag className="w-3 h-3 text-neutral-400" />
                        {item}
                      </button>
                    ))}
                  </div>

                  <div className="mt-6 pt-4 border-t border-neutral-100 dark:border-neutral-800">
                    <div className="text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-3">
                      Featured Hardware Drops
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {products.slice(0, 4).map((product) => (
                        <div
                          key={product.id}
                          onClick={() => {
                            navigateTo('product', product.id);
                            setIsSearchOpen(false);
                          }}
                          className="p-3 rounded-xl hover:bg-neutral-50 dark:hover:bg-neutral-800/50 cursor-pointer flex items-center gap-3 border border-neutral-100 dark:border-neutral-800/60 transition-colors group"
                        >
                          <img
                            src={product.images[0]}
                            alt={product.name}
                            className="w-12 h-12 object-contain rounded-lg bg-neutral-100 dark:bg-neutral-900 p-1 group-hover:scale-105 transition-transform"
                          />
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-semibold text-neutral-900 dark:text-white truncate">
                              {product.name}
                            </p>
                            <p className="text-xs text-neutral-500 truncate">
                              From ${product.discountPrice ?? product.price}
                            </p>
                          </div>
                          <ArrowUpRight className="w-4 h-4 text-neutral-400 group-hover:text-neutral-900 dark:group-hover:text-white transition-colors" />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : filteredProducts.length === 0 ? (
                <div className="py-12 text-center text-neutral-500">
                  <p className="text-base font-medium text-neutral-800 dark:text-neutral-200">No matching gadgets found</p>
                  <p className="text-xs mt-1">Try checking for spelling or searching for general categories like "Phone" or "Titanium".</p>
                </div>
              ) : (
                <div className="space-y-2">
                  <div className="text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-2">
                    Found {filteredProducts.length} Results
                  </div>
                  {filteredProducts.map((product) => (
                    <div
                      key={product.id}
                      onClick={() => {
                        navigateTo('product', product.id);
                        setIsSearchOpen(false);
                      }}
                      className="p-3 rounded-xl hover:bg-neutral-100 dark:hover:bg-neutral-800/60 cursor-pointer flex items-center justify-between transition-colors group"
                    >
                      <div className="flex items-center gap-3.5">
                        <img
                          src={product.images[0]}
                          alt={product.name}
                          className="w-14 h-14 object-contain rounded-lg bg-neutral-100 dark:bg-neutral-900 p-1.5 group-hover:scale-105 transition-transform"
                        />
                        <div>
                          <h4 className="text-sm font-semibold text-neutral-900 dark:text-white flex items-center gap-2">
                            {product.name}
                            {product.isNew && (
                              <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-rose-500/10 text-rose-600 dark:text-rose-400">
                                New
                              </span>
                            )}
                          </h4>
                          <p className="text-xs text-neutral-500 dark:text-neutral-400 line-clamp-1">
                            {product.tagline}
                          </p>
                          <div className="flex items-center gap-2 mt-1">
                            <span className="text-xs font-semibold text-neutral-900 dark:text-neutral-100">
                              ${product.discountPrice ?? product.price}
                            </span>
                            {product.discountPrice && (
                              <span className="text-xs text-neutral-400 line-through">
                                ${product.price}
                              </span>
                            )}
                            <span className="text-[11px] text-neutral-400">
                              • {product.category}
                            </span>
                          </div>
                        </div>
                      </div>
                      <ChevronRight className="w-5 h-5 text-neutral-400 group-hover:text-neutral-900 dark:group-hover:text-white transition-colors" />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
