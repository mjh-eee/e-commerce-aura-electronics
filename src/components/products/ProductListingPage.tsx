import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Filter, 
  SlidersHorizontal, 
  Grid, 
  List, 
  X, 
  Search, 
  Sparkles, 
  RotateCcw,
  Check,
  ChevronDown
} from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { ProductCard } from './ProductCard';
import { ProductCategory, Product } from '../../types';

export const ProductListingPage: React.FC = () => {
  const { 
    products, 
    selectedCategory, 
    setSelectedCategory,
    navigateTo 
  } = useShop();

  // Filters State
  const [activeCategory, setActiveCategory] = useState<string>(selectedCategory || 'all');
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 1500]);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [searchFilter, setSearchFilter] = useState('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'rating' | 'newest'>('featured');
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  // Categories list
  const categoryTabs = [
    { id: 'all', label: 'All Gadgets' },
    { id: 'headphones', label: 'Headphones' },
    { id: 'earbuds', label: 'Air Buds' },
    { id: 'mice', label: 'Mice & Trackpads' },
    { id: 'keyboards', label: 'Keyboards' },
    { id: 'watches', label: 'Digital Watches' },
    { id: 'gadgets', label: 'Electronic Gadgets' },
  ];

  const allBrands = useMemo(() => {
    return Array.from(new Set(products.map((p) => p.brand)));
  }, [products]);

  const allTags = useMemo(() => {
    const set = new Set<string>();
    products.forEach((p) => p.tags?.forEach((t) => set.add(t)));
    return Array.from(set);
  }, [products]);

  // Filter and Sort Logic
  const filteredProducts = useMemo(() => {
    return products
      .filter((product) => {
        // Category
        if (activeCategory !== 'all' && product.category !== activeCategory) {
          return false;
        }
        // Search text
        if (searchFilter.trim() !== '') {
          const q = searchFilter.toLowerCase();
          const matches =
            product.name.toLowerCase().includes(q) ||
            product.tagline.toLowerCase().includes(q) ||
            product.brand.toLowerCase().includes(q) ||
            product.tags.some((t) => t.toLowerCase().includes(q));
          if (!matches) return false;
        }
        // Brands
        if (selectedBrands.length > 0 && !selectedBrands.includes(product.brand)) {
          return false;
        }
        // Price
        const effectivePrice = product.discountPrice ?? product.price;
        if (effectivePrice < priceRange[0] || effectivePrice > priceRange[1]) {
          return false;
        }
        // In stock
        if (inStockOnly && !product.inStock) {
          return false;
        }
        // Tags
        if (selectedTags.length > 0 && !selectedTags.some((t) => product.tags.includes(t))) {
          return false;
        }
        return true;
      })
      .sort((a, b) => {
        const priceA = a.discountPrice ?? a.price;
        const priceB = b.discountPrice ?? b.price;
        if (sortBy === 'price-asc') return priceA - priceB;
        if (sortBy === 'price-desc') return priceB - priceA;
        if (sortBy === 'rating') return b.rating - a.rating;
        if (sortBy === 'newest') return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
        return 0; // featured default
      });
  }, [products, activeCategory, searchFilter, selectedBrands, priceRange, inStockOnly, selectedTags, sortBy]);

  const handleResetFilters = () => {
    setActiveCategory('all');
    setSelectedBrands([]);
    setPriceRange([0, 5000]);
    setInStockOnly(false);
    setSelectedTags([]);
    setSearchFilter('');
    setSortBy('featured');
    setSelectedCategory(null);
  };

  const hasActiveFilters =
    activeCategory !== 'all' ||
    selectedBrands.length > 0 ||
    priceRange[0] > 0 ||
    priceRange[1] < 5000 ||
    inStockOnly ||
    selectedTags.length > 0 ||
    searchFilter !== '';

  return (
    <div className="min-h-screen bg-[#fbfbfd] dark:bg-[#0c0c0e] py-8 sm:py-12 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Page Title & Tagline */}
        <div className="mb-8">
          <span className="text-xs font-semibold text-neutral-400 uppercase tracking-widest block mb-1">
            Aura Hardware Catalog
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-neutral-900 dark:text-white">
            Store. The best way to buy the products you love.
          </h1>
        </div>

        {/* Category Horizontal Navigation Scroll */}
        <div className="flex gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
          {categoryTabs.map((tab) => {
            const isActive = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveCategory(tab.id);
                  setSelectedCategory(tab.id === 'all' ? null : tab.id);
                }}
                className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 ${
                  isActive
                    ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 shadow-md'
                    : 'bg-white dark:bg-neutral-900 text-neutral-600 dark:text-neutral-300 border border-neutral-200 dark:border-neutral-800 hover:border-neutral-300'
                }`}
              >
                <span>{tab.label}</span>
                {tab.id !== 'all' && (
                  <span className="text-[10px] opacity-70">
                    ({products.filter((p) => p.category === tab.id).length})
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Action Bar (Search, Filters toggle, Sort, View mode) */}
        <div className="bg-white dark:bg-[#161617] p-4 rounded-2xl border border-neutral-200/80 dark:border-neutral-800 mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-xs">
          {/* Search within store */}
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchFilter}
              onChange={(e) => setSearchFilter(e.target.value)}
              placeholder="Search specifications, chips, models..."
              className="w-full bg-neutral-100 dark:bg-neutral-800 pl-10 pr-4 py-2 rounded-xl text-xs sm:text-sm text-neutral-900 dark:text-white placeholder-neutral-400 focus:outline-none focus:ring-1 focus:ring-black dark:focus:ring-white"
            />
            {searchFilter && (
              <button
                onClick={() => setSearchFilter('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-3 self-end md:self-auto">
            {/* Filter Toggle Button for Mobile */}
            <button
              onClick={() => setIsMobileFilterOpen(!isMobileFilterOpen)}
              className="md:hidden flex items-center gap-1.5 px-3 py-2 rounded-xl bg-neutral-100 dark:bg-neutral-800 text-xs font-semibold text-neutral-700 dark:text-neutral-300"
            >
              <Filter className="w-3.5 h-3.5" />
              <span>Filters</span>
              {hasActiveFilters && (
                <span className="w-2 h-2 rounded-full bg-amber-500" />
              )}
            </button>

            {/* Sort Dropdown */}
            <div className="relative flex items-center">
              <span className="text-xs text-neutral-500 mr-2 hidden sm:inline">Sort by:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="bg-neutral-100 dark:bg-neutral-800 text-neutral-900 dark:text-white text-xs font-semibold px-3 py-2 rounded-xl border border-transparent focus:outline-none cursor-pointer"
              >
                <option value="featured">Featured First</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
                <option value="newest">Newest Drops</option>
              </select>
            </div>

            {/* View Mode Toggle */}
            <div className="flex items-center bg-neutral-100 dark:bg-neutral-800 p-1 rounded-xl">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-1.5 rounded-lg transition-colors ${
                  viewMode === 'grid'
                    ? 'bg-white dark:bg-neutral-700 text-neutral-900 dark:text-white shadow-xs'
                    : 'text-neutral-400 hover:text-neutral-700'
                }`}
                title="Grid Layout"
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-1.5 rounded-lg transition-colors ${
                  viewMode === 'list'
                    ? 'bg-white dark:bg-neutral-700 text-neutral-900 dark:text-white shadow-xs'
                    : 'text-neutral-400 hover:text-neutral-700'
                }`}
                title="List Layout"
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Active Filter Chips */}
        {hasActiveFilters && (
          <div className="flex flex-wrap items-center gap-2 mb-6 text-xs">
            <span className="text-neutral-400 font-medium">Applied:</span>
            {activeCategory !== 'all' && (
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-neutral-200 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200">
                Category: {activeCategory}
                <X
                  className="w-3 h-3 cursor-pointer"
                  onClick={() => {
                    setActiveCategory('all');
                    setSelectedCategory(null);
                  }}
                />
              </span>
            )}
            {selectedBrands.map((b) => (
              <span
                key={b}
                className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-neutral-200 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200"
              >
                {b}
                <X
                  className="w-3 h-3 cursor-pointer"
                  onClick={() => setSelectedBrands(selectedBrands.filter((item) => item !== b))}
                />
              </span>
            ))}
            {inStockOnly && (
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-neutral-200 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200">
                In Stock Only
                <X className="w-3 h-3 cursor-pointer" onClick={() => setInStockOnly(false)} />
              </span>
            )}
            {selectedTags.map((t) => (
              <span
                key={t}
                className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-neutral-200 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200"
              >
                Tag: {t}
                <X
                  className="w-3 h-3 cursor-pointer"
                  onClick={() => setSelectedTags(selectedTags.filter((item) => item !== t))}
                />
              </span>
            ))}
            <button
              onClick={handleResetFilters}
              className="text-xs text-rose-500 hover:underline flex items-center gap-1 font-semibold ml-2"
            >
              <RotateCcw className="w-3 h-3" />
              Reset All
            </button>
          </div>
        )}

        {/* Main Store Content Layout (Sidebar Filters + Products Grid) */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Desktop Filter Sidebar */}
          <aside className={`hidden md:block space-y-6 ${isMobileFilterOpen ? '!block' : ''}`}>
            <div className="p-6 rounded-3xl bg-white dark:bg-[#161617] border border-neutral-200/80 dark:border-neutral-800 space-y-6">
              <div className="flex items-center justify-between border-b border-neutral-100 dark:border-neutral-800 pb-3">
                <h3 className="font-bold text-sm text-neutral-900 dark:text-white flex items-center gap-2">
                  <SlidersHorizontal className="w-4 h-4 text-neutral-500" />
                  Refine Hardware
                </h3>
                {hasActiveFilters && (
                  <button
                    onClick={handleResetFilters}
                    className="text-xs text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200"
                  >
                    Clear
                  </button>
                )}
              </div>

              {/* Price Range Slider */}
              <div className="space-y-3">
                <div className="flex justify-between text-xs font-semibold text-neutral-800 dark:text-neutral-200">
                  <span>Price Range</span>
                  <span className="text-neutral-500 font-mono">${priceRange[0]} - ${priceRange[1]}</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="5000"
                  step="100"
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                  className="w-full accent-neutral-900 dark:accent-white cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-neutral-400">
                  <span>$0</span>
                  <span>$5,000</span>
                </div>
              </div>

              {/* In-Stock Toggle */}
              <div className="pt-4 border-t border-neutral-100 dark:border-neutral-800 flex items-center justify-between">
                <span className="text-xs font-semibold text-neutral-800 dark:text-neutral-200">
                  In-Stock Ready to Ship
                </span>
                <button
                  type="button"
                  onClick={() => setInStockOnly(!inStockOnly)}
                  className={`relative inline-flex h-5 w-9 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out ${
                    inStockOnly ? 'bg-emerald-500' : 'bg-neutral-200 dark:bg-neutral-700'
                  }`}
                >
                  <span
                    className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                      inStockOnly ? 'translate-x-4' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              {/* Brand Filter */}
              <div className="pt-4 border-t border-neutral-100 dark:border-neutral-800 space-y-2.5">
                <span className="text-xs font-semibold text-neutral-800 dark:text-neutral-200 block">
                  Brand Lineage
                </span>
                <div className="space-y-1.5">
                  {allBrands.map((brand) => (
                    <label
                      key={brand}
                      className="flex items-center gap-2 text-xs text-neutral-600 dark:text-neutral-400 cursor-pointer hover:text-black dark:hover:text-white"
                    >
                      <input
                        type="checkbox"
                        checked={selectedBrands.includes(brand)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setSelectedBrands([...selectedBrands, brand]);
                          } else {
                            setSelectedBrands(selectedBrands.filter((b) => b !== brand));
                          }
                        }}
                        className="rounded text-neutral-900 dark:text-white focus:ring-0 accent-neutral-900 dark:accent-white"
                      />
                      <span>{brand}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Feature Tags Chips */}
              <div className="pt-4 border-t border-neutral-100 dark:border-neutral-800 space-y-2.5">
                <span className="text-xs font-semibold text-neutral-800 dark:text-neutral-200 block">
                  Architecture & Specs
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {allTags.map((tag) => {
                    const isSelected = selectedTags.includes(tag);
                    return (
                      <button
                        key={tag}
                        onClick={() => {
                          if (isSelected) {
                            setSelectedTags(selectedTags.filter((t) => t !== tag));
                          } else {
                            setSelectedTags([...selectedTags, tag]);
                          }
                        }}
                        className={`text-[11px] px-2.5 py-1 rounded-lg border transition-all ${
                          isSelected
                            ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 border-transparent font-semibold'
                            : 'bg-neutral-50 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 border-neutral-200 dark:border-neutral-700 hover:border-neutral-300'
                        }`}
                      >
                        {tag}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </aside>

          {/* Product Grid Area */}
          <div className="md:col-span-3">
            <div className="flex items-center justify-between mb-4">
              <span className="text-xs text-neutral-500 font-medium">
                Showing <b>{filteredProducts.length}</b> precision devices
              </span>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="p-12 rounded-3xl bg-white dark:bg-[#161617] border border-neutral-200/80 dark:border-neutral-800 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-neutral-100 dark:bg-neutral-800 mx-auto flex items-center justify-center text-neutral-400">
                  <Search className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-bold text-neutral-900 dark:text-white">
                  No devices matched your criteria
                </h3>
                <p className="text-xs text-neutral-500 max-w-sm mx-auto">
                  Try clearing your active filters or adjusting the price slider to discover other flagship gadgets.
                </p>
                <button
                  onClick={handleResetFilters}
                  className="px-6 py-2.5 rounded-full bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 text-xs font-semibold hover:opacity-90 transition-opacity"
                >
                  Reset Catalog Filters
                </button>
              </div>
            ) : viewMode === 'grid' ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {filteredProducts.map((product) => (
                  <div
                    key={product.id}
                    onClick={() => navigateTo('product', product.id)}
                    className="p-6 rounded-3xl bg-white dark:bg-[#161617] border border-neutral-200/80 dark:border-neutral-800 hover:shadow-lg transition-all cursor-pointer flex flex-col sm:flex-row items-center gap-6"
                  >
                    <div className="w-32 h-32 p-3 bg-neutral-100 dark:bg-neutral-800 rounded-2xl flex items-center justify-center shrink-0">
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="w-full h-full object-contain"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-bold text-neutral-400 uppercase tracking-wider">
                          {product.category}
                        </span>
                        {product.isNew && (
                          <span className="text-[10px] uppercase font-bold px-1.5 py-0.5 rounded bg-rose-500/10 text-rose-500">
                            New
                          </span>
                        )}
                      </div>
                      <h3 className="text-lg font-bold text-neutral-900 dark:text-white">
                        {product.name}
                      </h3>
                      <p className="text-xs text-neutral-500 dark:text-neutral-400 line-clamp-2 mt-1">
                        {product.description}
                      </p>
                      <div className="flex flex-wrap gap-1.5 mt-3">
                        {product.highlights.slice(0, 2).map((h, i) => (
                          <span key={i} className="text-[11px] px-2 py-0.5 rounded bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300">
                            • {h}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="text-right shrink-0">
                      <div className="text-xl font-extrabold text-neutral-900 dark:text-white">
                        ${product.discountPrice ?? product.price}
                      </div>
                      <button className="mt-3 px-5 py-2 rounded-full bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 text-xs font-semibold hover:opacity-90">
                        View Specs
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
