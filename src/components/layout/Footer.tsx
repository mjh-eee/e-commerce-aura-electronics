import React from 'react';
import { ShieldCheck, Truck, RotateCcw, Sparkles, Award } from 'lucide-react';
import { useShop } from '../../context/ShopContext';

export const Footer: React.FC = () => {
  const { navigateTo } = useShop();

  return (
    <footer className="bg-[#f5f5f7] dark:bg-[#111112] text-[#6e6e73] dark:text-[#86868b] text-xs border-t border-neutral-200 dark:border-neutral-800 transition-colors">
      {/* Service Pillars */}
      <div className="border-b border-neutral-200 dark:border-neutral-800 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-neutral-200/70 dark:bg-neutral-800 flex items-center justify-center shrink-0">
              <Truck className="w-5 h-5 text-neutral-800 dark:text-neutral-200" />
            </div>
            <div>
              <h4 className="font-semibold text-neutral-900 dark:text-neutral-100 text-sm mb-1">
                Complimentary 2-Day Air
              </h4>
              <p className="leading-relaxed">
                Free expedited shipping on all flagship hardware orders over $100.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-neutral-200/70 dark:bg-neutral-800 flex items-center justify-center shrink-0">
              <RotateCcw className="w-5 h-5 text-neutral-800 dark:text-neutral-200" />
            </div>
            <div>
              <h4 className="font-semibold text-neutral-900 dark:text-neutral-100 text-sm mb-1">
                30-Day Hassle-Free Returns
              </h4>
              <p className="leading-relaxed">
                Test any device in your everyday flow. Return or exchange anytime.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-neutral-200/70 dark:bg-neutral-800 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-5 h-5 text-neutral-800 dark:text-neutral-200" />
            </div>
            <div>
              <h4 className="font-semibold text-neutral-900 dark:text-neutral-100 text-sm mb-1">
                AuraCare+ 2-Year Warranty
              </h4>
              <p className="leading-relaxed">
                Comprehensive accidental damage, battery health, and 24/7 priority support.
              </p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-neutral-200/70 dark:bg-neutral-800 flex items-center justify-center shrink-0">
              <Sparkles className="w-5 h-5 text-neutral-800 dark:text-neutral-200" />
            </div>
            <div>
              <h4 className="font-semibold text-neutral-900 dark:text-neutral-100 text-sm mb-1">
                Aura Trade-In
              </h4>
              <p className="leading-relaxed">
                Get up to $650 in instant trade-in credit toward your new device.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Directory Columns */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8 mb-12">
          <div>
            <h3 className="font-semibold text-neutral-900 dark:text-neutral-100 mb-3">Shop and Learn</h3>
            <ul className="space-y-2">
              <li><button onClick={() => navigateTo('store', undefined, 'headphones')} className="hover:underline">Headphones</button></li>
              <li><button onClick={() => navigateTo('store', undefined, 'earbuds')} className="hover:underline">Air Buds</button></li>
              <li><button onClick={() => navigateTo('store', undefined, 'mice')} className="hover:underline">Mice & Trackpads</button></li>
              <li><button onClick={() => navigateTo('store', undefined, 'keyboards')} className="hover:underline">Keyboards</button></li>
              <li><button onClick={() => navigateTo('store', undefined, 'watches')} className="hover:underline">Digital Watches</button></li>
              <li><button onClick={() => navigateTo('store', undefined, 'gadgets')} className="hover:underline">Desk Gadgets</button></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-neutral-900 dark:text-neutral-100 mb-3">Account & Services</h3>
            <ul className="space-y-2">
              <li><button onClick={() => navigateTo('account')} className="hover:underline">Manage Aura ID</button></li>
              <li><button onClick={() => navigateTo('account')} className="hover:underline">Order Tracking</button></li>
              <li><button onClick={() => navigateTo('account')} className="hover:underline">Wishlist & Saved</button></li>
              <li><button onClick={() => navigateTo('admin')} className="hover:underline text-amber-600 dark:text-amber-400">Admin Dashboard</button></li>
              <li><button onClick={() => navigateTo('compare')} className="hover:underline">Product Comparison</button></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-neutral-900 dark:text-neutral-100 mb-3">Entertainment & AI</h3>
            <ul className="space-y-2">
              <li><a href="#ecosystem" className="hover:underline">Aura Music Lossless</a></li>
              <li><a href="#ecosystem" className="hover:underline">Aura Cinema 8K</a></li>
              <li><a href="#ecosystem" className="hover:underline">Aura Intelligence AI</a></li>
              <li><a href="#ecosystem" className="hover:underline">Aura Cloud Sync</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-neutral-900 dark:text-neutral-100 mb-3">Aura Store</h3>
            <ul className="space-y-2">
              <li><button onClick={() => navigateTo('store')} className="hover:underline">Find a Store</button></li>
              <li><button onClick={() => navigateTo('store')} className="hover:underline">Genius Hardware Bar</button></li>
              <li><button onClick={() => navigateTo('store')} className="hover:underline">Financing (0% APR)</button></li>
              <li><button onClick={() => navigateTo('store')} className="hover:underline">Certified Refurbished</button></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-neutral-900 dark:text-neutral-100 mb-3">About Aura</h3>
            <ul className="space-y-2">
              <li><a href="#values" className="hover:underline">Newsroom</a></li>
              <li><a href="#values" className="hover:underline">Carbon Neutral 2030</a></li>
              <li><a href="#values" className="hover:underline">Supply Chain Integrity</a></li>
              <li><a href="#values" className="hover:underline">Ethics & Privacy</a></li>
              <li><a href="#values" className="hover:underline">Investor Relations</a></li>
            </ul>
          </div>
        </div>

        {/* Footnote and Copyright */}
        <div className="pt-8 border-t border-neutral-200 dark:border-neutral-800 space-y-4">
          <p className="text-[11px] leading-relaxed">
            1. Trade-in values will vary based on the condition, year, and configuration of your eligible trade-in device. 
            Not all devices are eligible for credit. You must be at least 18 years old to be eligible to trade in for credit.
            AuraCare+ provides coverage for drops, spills, and mechanical failure.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2 text-[11px]">
            <p>© 2026 Aura Electronics Inc. All rights reserved.</p>
            <div className="flex flex-wrap gap-4 text-neutral-500">
              <a href="#" className="hover:underline">Privacy Policy</a>
              <a href="#" className="hover:underline">Terms of Sale</a>
              <a href="#" className="hover:underline">Legal</a>
              <a href="#" className="hover:underline">Site Map</a>
              <span className="text-neutral-400">United States / English</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
