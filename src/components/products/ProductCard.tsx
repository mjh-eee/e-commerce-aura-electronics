import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Heart, SlidersHorizontal, ShoppingBag, Star, Check, ArrowRight } from 'lucide-react';
import { Product } from '../../types';
import { useShop } from '../../context/ShopContext';

interface ProductCardProps {
  product: Product;
  featured?: boolean;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, featured = false }) => {
  const { 
    navigateTo, 
    addToCart, 
    toggleWishlist, 
    isInWishlist, 
    addToCompare, 
    compareList 
  } = useShop();

  const [selectedColorIndex, setSelectedColorIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const activeImage =
    product.images[selectedColorIndex] ||
    product.images[product.colors[selectedColorIndex]?.imageIndex ?? 0] ||
    product.images[0];

  const inWishlist = isInWishlist(product.id);
  const isCompared = compareList.some((p) => p.id === product.id);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(
      product,
      product.colors[selectedColorIndex] || product.colors[0],
      product.storageOptions ? product.storageOptions[0] : undefined,
      product.ramOptions ? product.ramOptions[0] : undefined
    );
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  const handleToggleCompare = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCompare(product);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => navigateTo('product', product.id)}
      className="group relative flex flex-col rounded-3xl bg-white dark:bg-[#161617] border border-neutral-200/80 dark:border-neutral-800/80 hover:border-neutral-300 dark:hover:border-neutral-700 transition-all duration-300 shadow-sm hover:shadow-xl cursor-pointer overflow-hidden"
    >
      {/* Top Badges & Actions */}
      <div className="absolute top-4 left-4 right-4 z-10 flex items-center justify-between pointer-events-none">
        <div className="flex flex-col gap-1.5 pointer-events-auto">
          {product.isNew && (
            <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 shadow-xs">
              New Drop
            </span>
          )}
          {product.discountPrice && (
            <span className="text-[10px] font-bold tracking-wider px-2 py-0.5 rounded-full bg-emerald-500 text-white shadow-xs">
              Save ${product.price - product.discountPrice}
            </span>
          )}
        </div>

        {/* Wishlist & Compare Buttons */}
        <div className="flex items-center gap-1.5 pointer-events-auto">
          <button
            onClick={handleToggleCompare}
            title={isCompared ? 'In Compare' : 'Add to Compare'}
            className={`p-2 rounded-full backdrop-blur-md transition-all ${
              isCompared
                ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900'
                : 'bg-white/80 dark:bg-neutral-800/80 text-neutral-600 dark:text-neutral-300 hover:text-black dark:hover:text-white shadow-xs'
            }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
          </button>

          <button
            onClick={handleToggleWishlist}
            title={inWishlist ? 'Saved in Wishlist' : 'Add to Wishlist'}
            className={`p-2 rounded-full backdrop-blur-md transition-all ${
              inWishlist
                ? 'bg-rose-50 text-rose-600 dark:bg-rose-950/40 dark:text-rose-400'
                : 'bg-white/80 dark:bg-neutral-800/80 text-neutral-600 dark:text-neutral-300 hover:text-rose-500 shadow-xs'
            }`}
          >
            <Heart className={`w-3.5 h-3.5 ${inWishlist ? 'fill-current' : ''}`} />
          </button>
        </div>
      </div>

      {/* Image Stage with smooth hover scaling */}
      <div className="relative w-full aspect-square p-8 flex items-center justify-center bg-gradient-to-b from-neutral-50/50 to-neutral-100/30 dark:from-neutral-900/40 dark:to-neutral-900/10 overflow-hidden">
        <motion.img
          key={activeImage}
          src={activeImage}
          alt={product.name}
          className="w-4/5 h-4/5 object-contain drop-shadow-md group-hover:scale-108 transition-transform duration-500"
        />
      </div>

      {/* Product Content Details */}
      <div className="p-6 flex-1 flex flex-col justify-between">
        <div className="space-y-2">
          {/* Color Swatches */}
          {product.colors && product.colors.length > 1 && (
            <div 
              className="flex items-center gap-1.5 mb-1" 
              onClick={(e) => e.stopPropagation()}
            >
              {product.colors.map((color, idx) => (
                <button
                  key={color.name}
                  onClick={() => setSelectedColorIndex(idx)}
                  className={`w-4 h-4 rounded-full transition-all border border-black/10 dark:border-white/10 ${
                    selectedColorIndex === idx
                      ? 'ring-2 ring-offset-1 ring-neutral-900 dark:ring-white scale-110'
                      : 'opacity-70 hover:opacity-100'
                  }`}
                  style={{ backgroundColor: color.hex }}
                  title={color.name}
                />
              ))}
              <span className="text-[11px] text-neutral-400 ml-1">
                {product.colors[selectedColorIndex]?.name}
              </span>
            </div>
          )}

          {/* Rating */}
          <div className="flex items-center gap-1.5 text-xs text-neutral-500 dark:text-neutral-400">
            <div className="flex items-center text-amber-400">
              <Star className="w-3.5 h-3.5 fill-current" />
            </div>
            <span className="font-semibold text-neutral-800 dark:text-neutral-200">
              {product.rating}
            </span>
            <span>({product.reviewCount})</span>
            <span className="text-neutral-300 dark:text-neutral-700">•</span>
            <span className="capitalize">{product.category}</span>
          </div>

          {/* Name & Tagline */}
          <div>
            <h3 className="text-base font-bold text-neutral-900 dark:text-white tracking-tight group-hover:text-black dark:group-hover:text-neutral-100 line-clamp-1">
              {product.name}
            </h3>
            <p className="text-xs text-neutral-500 dark:text-neutral-400 line-clamp-2 mt-0.5">
              {product.tagline}
            </p>
          </div>
        </div>

        {/* Pricing & CTA */}
        <div className="pt-5 mt-4 border-t border-neutral-100 dark:border-neutral-800/80 flex items-center justify-between">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-lg font-extrabold text-neutral-900 dark:text-white">
                ${product.discountPrice ?? product.price}
              </span>
              {product.discountPrice && (
                <span className="text-xs text-neutral-400 line-through">
                  ${product.price}
                </span>
              )}
            </div>
            <p className="text-[10px] text-neutral-400">
              or ${( (product.discountPrice ?? product.price) / 24 ).toFixed(2)}/mo. (24 mo.)
            </p>
          </div>

          <button
            onClick={handleQuickAdd}
            className="px-3.5 py-2 rounded-full bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 text-xs font-semibold hover:opacity-90 active:scale-95 transition-all flex items-center gap-1.5 shadow-xs"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span>Buy</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
};
