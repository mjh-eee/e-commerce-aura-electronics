import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Plus, X, Check, SlidersHorizontal, ShoppingBag, ArrowRight } from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { Product } from '../../types';

export const ComparePage: React.FC = () => {
  const { 
    products, 
    compareList, 
    addToCompare, 
    removeFromCompare, 
    clearCompare, 
    addToCart,
    navigateTo 
  } = useShop();

  const [highlightDifferences, setHighlightDifferences] = useState(false);

  // If compareList is empty, seed with 2 popular flagships for instant delight
  const activeList: Product[] = compareList.length > 0
    ? compareList
    : [products[0], products[1] || products[0]];

  const allSpecKeys = Array.from(
    new Set(activeList.flatMap((p) => Object.keys(p.specs || {})))
  );

  return (
    <div className="min-h-screen bg-[#fbfbfd] dark:bg-[#000000] text-[#1d1d1f] dark:text-[#f5f5f7] py-12 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 pb-6 border-b border-neutral-200 dark:border-neutral-800">
          <div>
            <span className="text-xs font-semibold text-neutral-400 uppercase tracking-widest block mb-1">
              Side-by-Side Analysis
            </span>
            <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-neutral-900 dark:text-white">
              Compare Hardware Models.
            </h1>
            <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-2">
              Compare technical architectures, silicon benchmarks, display metrics, and battery endurance.
            </p>
          </div>

          <div className="flex items-center gap-4 mt-4 md:mt-0">
            <label className="flex items-center gap-2 text-xs font-semibold text-neutral-700 dark:text-neutral-300 cursor-pointer">
              <input
                type="checkbox"
                checked={highlightDifferences}
                onChange={(e) => setHighlightDifferences(e.target.checked)}
                className="rounded accent-neutral-900 dark:accent-white"
              />
              <span>Highlight Differences Only</span>
            </label>

            {compareList.length > 0 && (
              <button
                onClick={clearCompare}
                className="text-xs text-rose-500 hover:underline font-semibold"
              >
                Clear Selection
              </button>
            )}
          </div>
        </div>

        {/* Product Comparison Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {activeList.map((product) => (
            <div
              key={product.id}
              className="p-6 rounded-3xl bg-white dark:bg-[#161617] border border-neutral-200/80 dark:border-neutral-800 shadow-sm flex flex-col justify-between relative"
            >
              <button
                onClick={() => removeFromCompare(product.id)}
                className="absolute top-4 right-4 p-1.5 rounded-full text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                title="Remove from compare"
              >
                <X className="w-4 h-4" />
              </button>

              <div>
                <div className="w-full aspect-square p-6 flex items-center justify-center bg-neutral-50 dark:bg-neutral-900/60 rounded-2xl mb-4">
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-4/5 h-4/5 object-contain drop-shadow-lg"
                  />
                </div>

                {/* Color preview dots */}
                <div className="flex items-center justify-center gap-1.5 mb-3">
                  {product.colors.map((c) => (
                    <span
                      key={c.name}
                      className="w-3.5 h-3.5 rounded-full border border-black/10"
                      style={{ backgroundColor: c.hex }}
                    />
                  ))}
                </div>

                <div className="text-center space-y-1">
                  <span className="text-[11px] font-bold text-neutral-400 uppercase tracking-wider">
                    {product.category}
                  </span>
                  <h3 className="text-lg font-bold text-neutral-900 dark:text-white">
                    {product.name}
                  </h3>
                  <p className="text-xs text-neutral-500 line-clamp-1">{product.tagline}</p>
                  <div className="text-xl font-extrabold text-neutral-900 dark:text-white pt-2">
                    ${product.discountPrice ?? product.price}
                  </div>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-neutral-100 dark:border-neutral-800/80 space-y-2">
                <button
                  onClick={() => addToCart(product, product.colors[0])}
                  className="w-full py-3 rounded-2xl bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 text-xs font-bold hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>Buy</span>
                </button>
                <button
                  onClick={() => navigateTo('product', product.id)}
                  className="w-full py-2.5 rounded-2xl bg-neutral-100 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200 text-xs font-semibold hover:bg-neutral-200 dark:hover:bg-neutral-700"
                >
                  Explore Details
                </button>
              </div>
            </div>
          ))}

          {/* Add Slot Button if less than 3 */}
          {activeList.length < 3 && (
            <div className="p-8 rounded-3xl border-2 border-dashed border-neutral-200 dark:border-neutral-800 flex flex-col items-center justify-center text-center">
              <SlidersHorizontal className="w-8 h-8 text-neutral-400 mb-3" />
              <h4 className="text-sm font-bold text-neutral-900 dark:text-white mb-1">
                Add another device
              </h4>
              <p className="text-xs text-neutral-500 max-w-xs mb-4">
                Select from our store catalog to compare specs side by side.
              </p>
              <button
                onClick={() => navigateTo('store')}
                className="px-5 py-2.5 rounded-full bg-neutral-100 dark:bg-neutral-800 text-xs font-semibold hover:bg-neutral-200"
              >
                Browse Catalog
              </button>
            </div>
          )}
        </div>

        {/* Detailed Spec Comparison Table */}
        <div className="bg-white dark:bg-[#161617] rounded-3xl border border-neutral-200/80 dark:border-neutral-800 overflow-hidden shadow-sm">
          <div className="p-6 border-b border-neutral-100 dark:border-neutral-800 bg-neutral-50/60 dark:bg-neutral-900/60">
            <h3 className="font-bold text-base text-neutral-900 dark:text-white">
              Full Architecture & Technical Comparison
            </h3>
          </div>

          <div className="divide-y divide-neutral-100 dark:divide-neutral-800">
            {allSpecKeys.map((specKey) => {
              const values = activeList.map((p) => p.specs[specKey] || '—');
              const isDifferent = new Set(values).size > 1;

              if (highlightDifferences && !isDifferent) return null;

              return (
                <div
                  key={specKey}
                  className={`p-6 grid grid-cols-1 md:grid-cols-4 gap-4 items-baseline ${
                    isDifferent ? 'bg-amber-500/5' : ''
                  }`}
                >
                  <div className="font-bold text-xs uppercase tracking-wider text-neutral-400">
                    {specKey}
                  </div>
                  {activeList.map((product) => (
                    <div key={product.id} className="text-xs sm:text-sm text-neutral-800 dark:text-neutral-200 leading-relaxed">
                      {product.specs[specKey] || '—'}
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
