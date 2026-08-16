import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ShopProvider, useShop } from './context/ShopContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { CartDrawer } from './components/layout/CartDrawer';
import { SearchModal } from './components/layout/SearchModal';
import { Toast } from './components/common/Toast';

// Pages
import { HomePage } from './components/home/HomePage';
import { ProductListingPage } from './components/products/ProductListingPage';
import { ProductDetailPage } from './components/products/ProductDetailPage';
import { ComparePage } from './components/compare/ComparePage';
import { CheckoutPage } from './components/checkout/CheckoutPage';
import { UserAccountPage } from './components/account/UserAccountPage';
import { AdminDashboard } from './components/admin/AdminDashboard';

const MainContent: React.FC = () => {
  const { currentView } = useShop();

  // Scroll to top on view change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentView]);

  return (
    <main className="min-h-[calc(100vh-140px)]">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentView}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25 }}
        >
          {currentView === 'home' && <HomePage />}
          {currentView === 'store' && <ProductListingPage />}
          {currentView === 'product' && <ProductDetailPage />}
          {currentView === 'compare' && <ComparePage />}
          {currentView === 'checkout' && <CheckoutPage />}
          {currentView === 'account' && <UserAccountPage />}
          {currentView === 'admin' && <AdminDashboard />}
        </motion.div>
      </AnimatePresence>
    </main>
  );
};

export default function App() {
  return (
    <ShopProvider>
      <div className="min-h-screen bg-[#fbfbfd] dark:bg-[#000000] text-[#1d1d1f] dark:text-[#f5f5f7] font-sans antialiased selection:bg-neutral-900 selection:text-white dark:selection:bg-white dark:selection:text-black">
        <Navbar />
        <MainContent />
        <Footer />
        <CartDrawer />
        <SearchModal />
        <Toast />
      </div>
    </ShopProvider>
  );
}
