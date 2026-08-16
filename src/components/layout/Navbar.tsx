import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ShoppingBag, 
  Search, 
  Heart, 
  User, 
  Menu, 
  X, 
  Sparkles, 
  Layers, 
  ShieldCheck, 
  SlidersHorizontal,
  ChevronRight,
  Zap
} from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { ProductCategory } from '../../types';

export const Navbar: React.FC = () => {
  const { 
    currentView, 
    navigateTo, 
    cartCount, 
    wishlist, 
    compareList,
    setIsCartOpen, 
    setIsSearchOpen 
  } = useShop();

  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Keyboard shortcut ⌘K or Ctrl+K for search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [setIsSearchOpen]);

  const navLinks = [
    { label: 'Store', action: () => navigateTo('store') },
    { label: 'Headphones', action: () => navigateTo('store', undefined, 'headphones') },
    { label: 'Air Buds', action: () => navigateTo('store', undefined, 'earbuds') },
    { label: 'Mice', action: () => navigateTo('store', undefined, 'mice') },
    { label: 'Keyboards', action: () => navigateTo('store', undefined, 'keyboards') },
    { label: 'Digital Watches', action: () => navigateTo('store', undefined, 'watches') },
    { label: 'Gadgets', action: () => navigateTo('store', undefined, 'gadgets') },
    { label: 'Compare', action: () => navigateTo('compare') },
  ];

  return (
    <>
      {/* Announcement Ribbon */}
      <div className="bg-[#161617] text-[#a1a1a6] text-xs py-2 px-4 text-center border-b border-[#2d2d2d] flex items-center justify-center gap-2">
        <span className="inline-flex items-center gap-1.5 font-medium text-white/90">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          Explore the new Aura Studio Master Planar Headphones & Watch Ultra 2.
        </span>
        <button 
          onClick={() => navigateTo('product', 'aura-studio-master-anc')}
          className="text-white hover:underline flex items-center font-medium"
        >
          Discover now <ChevronRight className="w-3 h-3 ml-0.5" />
        </button>
      </div>

      {/* Main Glass Navbar */}
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          isScrolled
            ? 'bg-white/80 dark:bg-[#161617]/85 backdrop-blur-xl border-b border-black/5 dark:border-white/10 shadow-sm'
            : 'bg-white/90 dark:bg-[#161617]/90 backdrop-blur-md border-b border-black/5 dark:border-white/5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-12 flex items-center justify-between">
          {/* Brand Logo */}
          <button
            onClick={() => navigateTo('home')}
            className="flex items-center gap-2 text-[#1d1d1f] dark:text-white font-bold tracking-tight text-lg group focus:outline-none"
          >
            <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-neutral-900 via-neutral-800 to-neutral-700 dark:from-neutral-100 dark:to-neutral-300 flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
              <span className="text-white dark:text-neutral-900 text-xs font-black tracking-tighter">A</span>
            </div>
            <span className="tracking-tight font-semibold text-base">AURA</span>
          </button>

          {/* Desktop Nav Items */}
          <nav className="hidden md:flex items-center gap-6 lg:gap-8">
            {navLinks.map((item) => (
              <button
                key={item.label}
                onClick={item.action}
                onMouseEnter={() => setHoveredNav(item.label)}
                onMouseLeave={() => setHoveredNav(null)}
                className="text-xs font-medium text-[#1d1d1f]/80 dark:text-[#f5f5f7]/80 hover:text-black dark:hover:text-white transition-colors py-1 relative"
              >
                {item.label}
                {hoveredNav === item.label && (
                  <motion.div
                    layoutId="navHover"
                    className="absolute -bottom-1 left-0 right-0 h-[1.5px] bg-neutral-900 dark:bg-white rounded-full"
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </nav>

          {/* Right Action Icons */}
          <div className="flex items-center gap-3 sm:gap-4">
            {/* Search Trigger */}
            <button
              onClick={() => setIsSearchOpen(true)}
              aria-label="Search"
              className="p-1.5 text-[#1d1d1f]/80 dark:text-[#f5f5f7]/80 hover:text-black dark:hover:text-white rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors flex items-center gap-1.5"
            >
              <Search className="w-4 h-4" />
              <span className="hidden lg:inline text-[11px] text-neutral-400 dark:text-neutral-500 bg-neutral-100 dark:bg-neutral-800 px-1.5 py-0.5 rounded border border-neutral-200 dark:border-neutral-700">
                ⌘K
              </span>
            </button>

            {/* Wishlist */}
            <button
              onClick={() => navigateTo('account')}
              aria-label="Wishlist"
              className="p-1.5 text-[#1d1d1f]/80 dark:text-[#f5f5f7]/80 hover:text-black dark:hover:text-white rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors relative"
            >
              <Heart className="w-4 h-4" />
              {wishlist.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-rose-500 text-white rounded-full text-[10px] font-bold flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Shopping Bag / Cart */}
            <button
              onClick={() => setIsCartOpen(true)}
              aria-label="Shopping Bag"
              className="p-1.5 text-[#1d1d1f]/80 dark:text-[#f5f5f7]/80 hover:text-black dark:hover:text-white rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors relative"
            >
              <ShoppingBag className="w-4 h-4" />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-neutral-900 dark:bg-white text-white dark:text-neutral-900 rounded-full text-[10px] font-bold flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>

            {/* User Account / Admin portal */}
            <div className="hidden sm:flex items-center gap-1.5 pl-1 border-l border-neutral-200 dark:border-neutral-800">
              <button
                onClick={() => navigateTo('account')}
                title="Account & Orders"
                className={`p-1.5 rounded-full transition-colors ${
                  currentView === 'account' 
                    ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900' 
                    : 'text-[#1d1d1f]/80 dark:text-[#f5f5f7]/80 hover:bg-neutral-100 dark:hover:bg-neutral-800'
                }`}
              >
                <User className="w-4 h-4" />
              </button>
              
              <button
                onClick={() => navigateTo('admin')}
                title="Admin Dashboard"
                className={`px-2 py-1 rounded-md text-[11px] font-medium transition-all ${
                  currentView === 'admin'
                    ? 'bg-amber-500 text-white shadow-xs'
                    : 'text-neutral-500 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800'
                }`}
              >
                Admin
              </button>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
              className="md:hidden p-1.5 text-[#1d1d1f] dark:text-white"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden fixed top-[75px] left-0 right-0 z-30 bg-white/95 dark:bg-[#161617]/95 backdrop-blur-2xl border-b border-neutral-200 dark:border-neutral-800 shadow-xl overflow-hidden"
          >
            <div className="px-6 py-6 space-y-4 max-h-[80vh] overflow-y-auto">
              <div className="text-xs font-semibold text-neutral-400 uppercase tracking-wider">
                Explore Categories
              </div>
              <div className="grid grid-cols-1 gap-2">
                {navLinks.map((item) => (
                  <button
                    key={item.label}
                    onClick={() => {
                      item.action();
                      setIsMobileMenuOpen(false);
                    }}
                    className="flex items-center justify-between py-2.5 text-base font-medium text-neutral-900 dark:text-neutral-100 hover:text-black border-b border-neutral-100 dark:border-neutral-800"
                  >
                    <span>{item.label}</span>
                    <ChevronRight className="w-4 h-4 text-neutral-400" />
                  </button>
                ))}
              </div>

              <div className="pt-4 border-t border-neutral-200 dark:border-neutral-800 flex items-center justify-between">
                <button
                  onClick={() => {
                    navigateTo('account');
                    setIsMobileMenuOpen(false);
                  }}
                  className="flex items-center gap-2 text-sm font-medium text-neutral-800 dark:text-neutral-200"
                >
                  <User className="w-4 h-4" />
                  <span>My Account & Orders</span>
                </button>

                <button
                  onClick={() => {
                    navigateTo('admin');
                    setIsMobileMenuOpen(false);
                  }}
                  className="text-xs bg-amber-500/10 text-amber-600 dark:text-amber-400 font-semibold px-2.5 py-1.5 rounded-lg"
                >
                  Admin Portal
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
