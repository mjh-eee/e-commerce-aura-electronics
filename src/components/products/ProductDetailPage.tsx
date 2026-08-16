import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Star, 
  Shield, 
  Truck, 
  RotateCcw, 
  Check, 
  Heart, 
  SlidersHorizontal, 
  Share2, 
  Plus, 
  Sparkles, 
  ChevronRight, 
  ShoppingBag, 
  MessageSquare, 
  Cpu, 
  Layers,
  Zap,
  Info,
  CheckCircle2,
  X
} from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { Product, ProductColor } from '../../types';

export const ProductDetailPage: React.FC = () => {
  const { 
    products, 
    selectedProductId, 
    addToCart, 
    toggleWishlist, 
    isInWishlist, 
    addToCompare,
    compareList,
    navigateTo,
    reviews,
    addReview
  } = useShop();

  const product = products.find((p) => p.id === selectedProductId) || products[0];

  // Config State
  const [selectedColorIndex, setSelectedColorIndex] = useState(0);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [selectedStorageIndex, setSelectedStorageIndex] = useState(0);
  const [selectedRamIndex, setSelectedRamIndex] = useState(0);
  const [selectedWarranty, setSelectedWarranty] = useState<{ name: string; price: number } | null>(null);
  const [bundleSelections, setBundleSelections] = useState<string[]>([]);
  const [zipCode, setZipCode] = useState('95014');
  const [zipChecked, setZipChecked] = useState(true);

  // Review Modal State
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);
  const [newRating, setNewRating] = useState(5);
  const [newReviewTitle, setNewReviewTitle] = useState('');
  const [newReviewComment, setNewReviewComment] = useState('');
  const [newReviewAuthor, setNewReviewAuthor] = useState('');

  const selectedColor: ProductColor = product.colors[selectedColorIndex] || product.colors[0];
  const selectedStorage = product.storageOptions ? product.storageOptions[selectedStorageIndex] : undefined;
  const selectedRam = product.ramOptions ? product.ramOptions[selectedRamIndex] : undefined;

  // Calculate pricing adjustments
  const basePrice = product.discountPrice ?? product.price;
  const storagePriceDelta = selectedStorageIndex * 150;
  const ramPriceDelta = selectedRamIndex * 200;
  const warrantyPrice = selectedWarranty ? selectedWarranty.price : 0;
  
  // Bundle items
  const bundleProducts = (product.bundleAccessories || [])
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is Product => !!p);

  const bundleTotal = bundleSelections.reduce((sum, id) => {
    const item = products.find((p) => p.id === id);
    return sum + (item ? (item.discountPrice ?? item.price) * 0.85 : 0); // 15% bundle discount
  }, 0);

  const finalUnitPrice = basePrice + storagePriceDelta + ramPriceDelta + warrantyPrice;

  const inWishlist = isInWishlist(product.id);
  const isCompared = compareList.some((p) => p.id === product.id);

  // Product reviews
  const productReviews = reviews.filter((r) => r.productId === product.id);

  const handleAddToCart = () => {
    addToCart(
      product,
      selectedColor,
      selectedStorage,
      selectedRam,
      selectedWarranty || undefined
    );

    // Add selected bundle accessories as well
    bundleSelections.forEach((bId) => {
      const bProduct = products.find((p) => p.id === bId);
      if (bProduct) {
        addToCart(bProduct, bProduct.colors[0]);
      }
    });
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newReviewTitle.trim() || !newReviewComment.trim()) return;
    addReview(product.id, newRating, newReviewTitle, newReviewComment, newReviewAuthor);
    setIsReviewModalOpen(false);
    setNewReviewTitle('');
    setNewReviewComment('');
  };

  return (
    <div className="min-h-screen bg-[#fbfbfd] dark:bg-[#000000] text-[#1d1d1f] dark:text-[#f5f5f7] pb-24 transition-colors">
      {/* Breadcrumb Bar */}
      <div className="bg-white/70 dark:bg-neutral-900/70 border-b border-neutral-200/80 dark:border-neutral-800 backdrop-blur-md sticky top-12 z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-12 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2 text-neutral-500">
            <button onClick={() => navigateTo('store')} className="hover:underline">Store</button>
            <span>/</span>
            <button onClick={() => navigateTo('store', undefined, product.category)} className="capitalize hover:underline">
              {product.category}
            </button>
            <span>/</span>
            <span className="font-semibold text-neutral-900 dark:text-white truncate max-w-[200px]">
              {product.name}
            </span>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right hidden sm:block">
              <span className="text-sm font-bold text-neutral-900 dark:text-white">
                ${finalUnitPrice}
              </span>
            </div>
            <button
              onClick={handleAddToCart}
              className="px-5 py-1.5 rounded-full bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 font-semibold hover:opacity-90 transition-opacity"
            >
              Add to Bag
            </button>
          </div>
        </div>
      </div>

      {/* Main Product Interactive Stage */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 sm:pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Multi-Angle Visual Gallery */}
          <div className="lg:col-span-7 space-y-6">
            <div className="sticky top-28">
              {/* Main Active Image Viewport */}
              <div className="relative aspect-4/3 sm:aspect-16/11 rounded-3xl bg-white dark:bg-[#161617] border border-neutral-200/80 dark:border-neutral-800 p-8 sm:p-12 flex items-center justify-center shadow-sm overflow-hidden group">
                <motion.img
                  key={`${product.id}-${selectedColorIndex}-${selectedImageIndex}`}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                  src={
                    product.images[selectedImageIndex] ||
                    product.images[selectedColor.imageIndex ?? 0] ||
                    product.images[0]
                  }
                  alt={product.name}
                  className="w-full h-full object-contain drop-shadow-2xl group-hover:scale-105 transition-transform duration-500"
                />

                {/* 360 Badge */}
                <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/60 text-white text-[11px] font-medium backdrop-blur-md">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                  <span>Ultra-Precision Studio Shot</span>
                </div>
              </div>

              {/* Angle Thumbnails */}
              {product.images.length > 1 && (
                <div className="flex gap-3 mt-4 overflow-x-auto pb-2 justify-center">
                  {product.images.map((img, idx) => (
                    <button
                      key={idx}
                      onClick={() => setSelectedImageIndex(idx)}
                      className={`w-16 h-16 sm:w-20 sm:h-20 rounded-2xl p-2 bg-white dark:bg-[#161617] border transition-all flex items-center justify-center shrink-0 ${
                        selectedImageIndex === idx
                          ? 'border-neutral-900 dark:border-white ring-2 ring-neutral-900/20 dark:ring-white/20'
                          : 'border-neutral-200 dark:border-neutral-800 opacity-60 hover:opacity-100'
                      }`}
                    >
                      <img src={img} alt="Angle thumbnail" className="w-full h-full object-contain" />
                    </button>
                  ))}
                </div>
              )}

              {/* Highlights List */}
              <div className="mt-8 p-6 rounded-3xl bg-neutral-100/70 dark:bg-[#141416] border border-neutral-200/60 dark:border-neutral-800/60">
                <h4 className="text-xs font-bold text-neutral-400 uppercase tracking-wider mb-3">
                  Hardware Highlights
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {product.highlights.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs font-medium text-neutral-800 dark:text-neutral-200">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Customization & Purchase Options */}
          <div className="lg:col-span-5 space-y-8">
            {/* Title, Tagline & Rating */}
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-neutral-400 uppercase tracking-wider">
                  {product.brand}
                </span>
                {product.isNew && (
                  <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-rose-500/10 text-rose-600 dark:text-rose-400">
                    New Generation
                  </span>
                )}
              </div>

              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-neutral-900 dark:text-white">
                Buy {product.name}
              </h1>

              <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-300 font-medium">
                {product.tagline}
              </p>

              {/* Ratings */}
              <div className="flex items-center gap-2 text-xs text-neutral-500 pt-1">
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3.5 h-3.5 ${
                        i < Math.floor(product.rating) ? 'fill-current' : ''
                      }`}
                    />
                  ))}
                </div>
                <span className="font-bold text-neutral-800 dark:text-neutral-200">{product.rating}</span>
                <span>({product.reviewCount} customer reviews)</span>
              </div>
            </div>

            {/* Price Box */}
            <div className="p-5 rounded-2xl bg-neutral-100/60 dark:bg-[#161617] border border-neutral-200/80 dark:border-neutral-800 flex items-baseline justify-between">
              <div>
                <div className="text-2xl sm:text-3xl font-black text-neutral-900 dark:text-white">
                  ${finalUnitPrice}
                </div>
                <p className="text-xs text-neutral-500 mt-0.5">
                  or ${(finalUnitPrice / 24).toFixed(2)}/mo. for 24 mo. with 0% APR
                </p>
              </div>
              <div className="text-right">
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                  <Check className="w-3.5 h-3.5" />
                  In Stock ({product.stockCount} left)
                </span>
              </div>
            </div>

            {/* Customizer 1: Finish / Color */}
            <div className="space-y-3">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-neutral-900 dark:text-white uppercase tracking-wider">
                  1. Finish. <span className="text-neutral-500 font-normal">{selectedColor.name}</span>
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {product.colors.map((col, idx) => (
                  <button
                    key={col.name}
                    onClick={() => {
                      setSelectedColorIndex(idx);
                      if (col.imageIndex !== undefined) {
                        setSelectedImageIndex(col.imageIndex);
                      }
                    }}
                    className={`p-3.5 rounded-2xl border text-left flex items-center gap-3 transition-all ${
                      selectedColorIndex === idx
                        ? 'border-neutral-900 dark:border-white ring-2 ring-neutral-900/10 dark:ring-white/10 bg-white dark:bg-neutral-800 shadow-sm'
                        : 'border-neutral-200 dark:border-neutral-800 hover:border-neutral-300 dark:hover:border-neutral-700 bg-neutral-50 dark:bg-neutral-900/40'
                    }`}
                  >
                    <span
                      className="w-5 h-5 rounded-full border border-black/10 shrink-0"
                      style={{ backgroundColor: col.hex }}
                    />
                    <span className="text-xs font-semibold text-neutral-900 dark:text-white truncate">
                      {col.name}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Customizer 2: Storage Option */}
            {product.storageOptions && product.storageOptions.length > 0 && (
              <div className="space-y-3">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-neutral-900 dark:text-white uppercase tracking-wider">
                    2. Storage. <span className="text-neutral-500 font-normal">How much space do you need?</span>
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {product.storageOptions.map((opt, idx) => {
                    const extra = idx === 0 ? 'Included' : `+$${idx * 150}`;
                    return (
                      <button
                        key={opt}
                        onClick={() => setSelectedStorageIndex(idx)}
                        className={`p-4 rounded-2xl border text-left transition-all ${
                          selectedStorageIndex === idx
                            ? 'border-neutral-900 dark:border-white ring-2 ring-neutral-900/10 dark:ring-white/10 bg-white dark:bg-neutral-800 shadow-sm'
                            : 'border-neutral-200 dark:border-neutral-800 hover:border-neutral-300 dark:hover:border-neutral-700 bg-neutral-50 dark:bg-neutral-900/40'
                        }`}
                      >
                        <div className="text-sm font-bold text-neutral-900 dark:text-white">{opt}</div>
                        <div className="text-[11px] text-neutral-500 mt-0.5">{extra}</div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Customizer 3: RAM Memory (if laptop) */}
            {product.ramOptions && product.ramOptions.length > 0 && (
              <div className="space-y-3">
                <span className="text-xs font-semibold text-neutral-900 dark:text-white uppercase tracking-wider block">
                  3. Unified Memory.
                </span>
                <div className="grid grid-cols-2 gap-3">
                  {product.ramOptions.map((ram, idx) => (
                    <button
                      key={ram}
                      onClick={() => setSelectedRamIndex(idx)}
                      className={`p-4 rounded-2xl border text-left transition-all ${
                        selectedRamIndex === idx
                          ? 'border-neutral-900 dark:border-white ring-2 ring-neutral-900/10 dark:ring-white/10 bg-white dark:bg-neutral-800 shadow-sm'
                          : 'border-neutral-200 dark:border-neutral-800 hover:border-neutral-300 dark:hover:border-neutral-700 bg-neutral-50 dark:bg-neutral-900/40'
                      }`}
                    >
                      <div className="text-sm font-bold text-neutral-900 dark:text-white">{ram}</div>
                      <div className="text-[11px] text-neutral-500 mt-0.5">
                        {idx === 0 ? 'Standard' : `+$${idx * 200}`}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Customizer 4: AuraCare+ Protection Plan */}
            {product.warrantyOptions && product.warrantyOptions.length > 0 && (
              <div className="space-y-3">
                <span className="text-xs font-semibold text-neutral-900 dark:text-white uppercase tracking-wider block">
                  AuraCare+ Coverage.
                </span>
                <div className="space-y-2">
                  <div
                    onClick={() => setSelectedWarranty(null)}
                    className={`p-3.5 rounded-2xl border cursor-pointer flex items-center justify-between transition-all ${
                      selectedWarranty === null
                        ? 'border-neutral-900 dark:border-white bg-white dark:bg-neutral-800'
                        : 'border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/40'
                    }`}
                  >
                    <div>
                      <p className="text-xs font-bold text-neutral-900 dark:text-white">No Additional Coverage</p>
                      <p className="text-[11px] text-neutral-500">Includes standard 1-year limited warranty</p>
                    </div>
                    <span className="text-xs font-semibold text-neutral-500">$0</span>
                  </div>

                  {product.warrantyOptions.map((opt) => (
                    <div
                      key={opt.name}
                      onClick={() => setSelectedWarranty(opt)}
                      className={`p-3.5 rounded-2xl border cursor-pointer flex items-center justify-between transition-all ${
                        selectedWarranty?.name === opt.name
                          ? 'border-neutral-900 dark:border-white bg-white dark:bg-neutral-800'
                          : 'border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/40'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <Shield className="w-4 h-4 text-amber-500" />
                        <div>
                          <p className="text-xs font-bold text-neutral-900 dark:text-white">{opt.name}</p>
                          <p className="text-[11px] text-neutral-500">Unlimited accidental drops, spills & express swap</p>
                        </div>
                      </div>
                      <span className="text-xs font-bold text-neutral-900 dark:text-white">+${opt.price}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Complete your setup Bundle builder */}
            {bundleProducts.length > 0 && (
              <div className="p-5 rounded-3xl bg-neutral-100/80 dark:bg-[#161617] border border-neutral-200/80 dark:border-neutral-800 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-neutral-900 dark:text-white">
                    <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                    <span>Complete Your Ecosystem Bundle (Save 15%)</span>
                  </div>
                  {bundleSelections.length > 0 && (
                    <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                      +${bundleTotal.toFixed(2)}
                    </span>
                  )}
                </div>

                <div className="space-y-2">
                  {bundleProducts.map((bp) => {
                    const isChecked = bundleSelections.includes(bp.id);
                    const discountedPrice = Math.round((bp.discountPrice ?? bp.price) * 0.85);
                    return (
                      <label
                        key={bp.id}
                        className={`p-3 rounded-2xl border flex items-center justify-between cursor-pointer transition-all ${
                          isChecked
                            ? 'bg-white dark:bg-neutral-800 border-neutral-900 dark:border-white shadow-xs'
                            : 'bg-white/60 dark:bg-neutral-900/60 border-neutral-200 dark:border-neutral-800 hover:border-neutral-300'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setBundleSelections([...bundleSelections, bp.id]);
                              } else {
                                setBundleSelections(bundleSelections.filter((id) => id !== bp.id));
                              }
                            }}
                            className="rounded accent-neutral-900 dark:accent-white"
                          />
                          <img src={bp.images[0]} alt={bp.name} className="w-10 h-10 object-contain" />
                          <div>
                            <p className="text-xs font-semibold text-neutral-900 dark:text-white">{bp.name}</p>
                            <p className="text-[11px] text-neutral-500">{bp.category}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <span className="text-xs font-bold text-neutral-900 dark:text-white">${discountedPrice}</span>
                          <span className="text-[10px] text-neutral-400 line-through ml-1">${bp.discountPrice ?? bp.price}</span>
                        </div>
                      </label>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Delivery Estimation Check */}
            <div className="p-4 rounded-2xl bg-white dark:bg-neutral-900 border border-neutral-200/80 dark:border-neutral-800 space-y-2 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-neutral-800 dark:text-neutral-200 flex items-center gap-1.5">
                  <Truck className="w-4 h-4 text-emerald-500" />
                  Delivery & Pickup Availability
                </span>
                <span className="text-[11px] text-neutral-400">ZIP: {zipCode}</span>
              </div>
              <p className="text-neutral-600 dark:text-neutral-400">
                Order within the next <b>4 hrs 20 mins</b> for Free 2-Day Air Delivery by <b>August 18</b>.
              </p>
            </div>

            {/* Actions: Add to Bag, Wishlist, Compare */}
            <div className="space-y-3 pt-2">
              <button
                onClick={handleAddToCart}
                className="w-full py-4 rounded-2xl bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 font-bold text-sm hover:opacity-90 shadow-xl flex items-center justify-center gap-2 transition-transform active:scale-[0.99]"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Add to Bag • ${(finalUnitPrice + bundleTotal).toFixed(2)}</span>
              </button>

              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => toggleWishlist(product.id)}
                  className={`py-3 rounded-2xl border font-semibold text-xs flex items-center justify-center gap-2 transition-colors ${
                    inWishlist
                      ? 'bg-rose-50 text-rose-600 border-rose-200 dark:bg-rose-950/40 dark:border-rose-800'
                      : 'bg-white dark:bg-neutral-800 border-neutral-200 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-50'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${inWishlist ? 'fill-current text-rose-500' : ''}`} />
                  <span>{inWishlist ? 'Saved in Wishlist' : 'Add to Wishlist'}</span>
                </button>

                <button
                  onClick={() => addToCompare(product)}
                  className={`py-3 rounded-2xl border font-semibold text-xs flex items-center justify-center gap-2 transition-colors ${
                    isCompared
                      ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 border-transparent'
                      : 'bg-white dark:bg-neutral-800 border-neutral-200 dark:border-neutral-700 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-50'
                  }`}
                >
                  <SlidersHorizontal className="w-4 h-4" />
                  <span>{isCompared ? 'In Compare List' : 'Compare Specs'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Technical Specifications Tabular Deep Dive */}
        <div className="mt-20 pt-12 border-t border-neutral-200 dark:border-neutral-800">
          <div className="max-w-4xl mx-auto space-y-8">
            <div>
              <span className="text-xs font-semibold text-neutral-400 uppercase tracking-widest block mb-1">
                Engineering Blueprint
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-neutral-900 dark:text-white">
                Technical Specifications.
              </h2>
            </div>

            <div className="bg-white dark:bg-[#161617] rounded-3xl border border-neutral-200/80 dark:border-neutral-800 divide-y divide-neutral-100 dark:divide-neutral-800 overflow-hidden shadow-sm">
              {Object.entries(product.specs).map(([key, value]) => (
                <div key={key} className="p-5 sm:p-6 grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-6 items-baseline">
                  <span className="text-xs sm:text-sm font-bold text-neutral-900 dark:text-white">
                    {key}
                  </span>
                  <span className="sm:col-span-2 text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                    {typeof value === 'string' ? value : JSON.stringify(value)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Verified Reviews Breakdown & Submission */}
        <div className="mt-20 pt-12 border-t border-neutral-200 dark:border-neutral-800">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <span className="text-xs font-semibold text-neutral-400 uppercase tracking-widest block mb-1">
                  Community Voices
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-neutral-900 dark:text-white">
                  Ratings & Reviews.
                </h2>
              </div>
              <button
                onClick={() => setIsReviewModalOpen(true)}
                className="px-5 py-2.5 rounded-full bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 text-xs font-bold hover:opacity-90 transition-opacity self-start sm:self-auto"
              >
                Write a Review
              </button>
            </div>

            {/* Score Summary Box */}
            <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#161617] border border-neutral-200/80 dark:border-neutral-800 grid grid-cols-1 sm:grid-cols-3 gap-6 items-center">
              <div className="text-center sm:text-left sm:border-r border-neutral-100 dark:border-neutral-800 sm:pr-6">
                <div className="text-5xl font-black text-neutral-900 dark:text-white">{product.rating}</div>
                <div className="flex justify-center sm:justify-start text-amber-400 my-1.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-xs text-neutral-500">Based on {product.reviewCount} reviews</p>
              </div>

              <div className="sm:col-span-2 space-y-2 text-xs">
                {[5, 4, 3, 2, 1].map((stars) => {
                  const percentage = stars === 5 ? 85 : stars === 4 ? 12 : 1;
                  return (
                    <div key={stars} className="flex items-center gap-3">
                      <span className="w-12 text-neutral-500 font-medium">{stars} Stars</span>
                      <div className="flex-1 h-2 bg-neutral-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-amber-400 rounded-full"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                      <span className="w-8 text-neutral-400 text-right">{percentage}%</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Individual Reviews */}
            <div className="space-y-4">
              {productReviews.length === 0 ? (
                <div className="p-8 rounded-2xl bg-white dark:bg-[#161617] border border-neutral-200 dark:border-neutral-800 text-center text-xs text-neutral-500">
                  Be the first to share your experience with {product.name}.
                </div>
              ) : (
                productReviews.map((rev) => (
                  <div
                    key={rev.id}
                    className="p-6 rounded-3xl bg-white dark:bg-[#161617] border border-neutral-200/80 dark:border-neutral-800 space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="flex text-amber-400">
                          {[...Array(rev.rating)].map((_, i) => (
                            <Star key={i} className="w-3.5 h-3.5 fill-current" />
                          ))}
                        </div>
                        <span className="font-bold text-sm text-neutral-900 dark:text-white">
                          {rev.title}
                        </span>
                      </div>
                      <span className="text-xs text-neutral-400">{rev.date}</span>
                    </div>

                    <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-300 leading-relaxed">
                      {rev.comment}
                    </p>

                    <div className="pt-2 flex items-center justify-between text-xs text-neutral-400">
                      <span className="font-medium text-neutral-700 dark:text-neutral-300 flex items-center gap-1">
                        {rev.userName}
                        {rev.verified && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" />}
                      </span>
                      <span>Was this helpful? ({rev.helpfulCount})</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Review Submission Modal */}
      <AnimatePresence>
        {isReviewModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white dark:bg-[#1c1c1e] max-w-lg w-full rounded-3xl p-6 sm:p-8 border border-neutral-200 dark:border-neutral-800 shadow-2xl space-y-5"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-neutral-900 dark:text-white">
                  Write a Review for {product.name}
                </h3>
                <button
                  onClick={() => setIsReviewModalOpen(false)}
                  className="p-1 rounded-full text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleReviewSubmit} className="space-y-4">
                <div>
                  <label className="text-xs font-semibold text-neutral-700 dark:text-neutral-300 block mb-1.5">
                    Your Rating
                  </label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        type="button"
                        key={star}
                        onClick={() => setNewRating(star)}
                        className={`p-1.5 rounded-lg text-amber-400 ${
                          newRating >= star ? 'opacity-100 scale-110' : 'opacity-40'
                        } transition-all`}
                      >
                        <Star className="w-6 h-6 fill-current" />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-neutral-700 dark:text-neutral-300 block mb-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={newReviewAuthor}
                    onChange={(e) => setNewReviewAuthor(e.target.value)}
                    placeholder="e.g. Maya Lin"
                    className="w-full bg-neutral-100 dark:bg-neutral-800 px-3.5 py-2.5 rounded-xl text-xs text-neutral-900 dark:text-white placeholder-neutral-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-neutral-700 dark:text-neutral-300 block mb-1">
                    Headline / Summary
                  </label>
                  <input
                    type="text"
                    required
                    value={newReviewTitle}
                    onChange={(e) => setNewReviewTitle(e.target.value)}
                    placeholder="e.g. Unbelievable performance and battery life"
                    className="w-full bg-neutral-100 dark:bg-neutral-800 px-3.5 py-2.5 rounded-xl text-xs text-neutral-900 dark:text-white placeholder-neutral-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-neutral-700 dark:text-neutral-300 block mb-1">
                    Detailed Review
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={newReviewComment}
                    onChange={(e) => setNewReviewComment(e.target.value)}
                    placeholder="Describe how this hardware fits into your daily creative flow..."
                    className="w-full bg-neutral-100 dark:bg-neutral-800 px-3.5 py-2.5 rounded-xl text-xs text-neutral-900 dark:text-white placeholder-neutral-400 focus:outline-none"
                  />
                </div>

                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsReviewModalOpen(false)}
                    className="px-5 py-2.5 rounded-full text-xs font-semibold text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-full bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 text-xs font-bold hover:opacity-90"
                  >
                    Publish Review
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
