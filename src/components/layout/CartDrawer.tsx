import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, 
  Trash2, 
  Plus, 
  Minus, 
  ShoppingBag, 
  Shield, 
  ArrowRight, 
  Truck, 
  Sparkles, 
  Check,
  CreditCard
} from 'lucide-react';
import { useShop } from '../../context/ShopContext';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    updateCartQuantity,
    cartSubtotal,
    discountAmount,
    cartTotal,
    cartShipping,
    activePromo,
    applyPromoCode,
    removePromoCode,
    navigateTo,
    products
  } = useShop();

  const [promoInput, setPromoInput] = useState('');
  const freeShippingThreshold = 100;
  const progressToFreeShipping = Math.min(100, (cartSubtotal / freeShippingThreshold) * 100);

  // Recommendations
  const recommendedAddons = products.filter(
    (p) => !cart.some((c) => c.product.id === p.id) && (p.category === 'accessories' || p.category === 'audio')
  ).slice(0, 2);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="absolute inset-0 bg-black/50 backdrop-blur-xs transition-opacity"
          />

          <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
              className="w-screen max-w-md bg-white dark:bg-[#161617] shadow-2xl flex flex-col border-l border-neutral-200 dark:border-neutral-800"
            >
              {/* Header */}
              <div className="px-6 py-5 border-b border-neutral-100 dark:border-neutral-800 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <ShoppingBag className="w-5 h-5 text-neutral-800 dark:text-neutral-200" />
                  <h2 className="text-lg font-bold text-neutral-900 dark:text-white">
                    Review your Bag
                  </h2>
                  <span className="text-xs bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 font-semibold px-2 py-0.5 rounded-full">
                    {cart.reduce((s, i) => s + i.quantity, 0)} items
                  </span>
                </div>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="p-2 rounded-full text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Free Shipping Progress Indicator */}
              <div className="px-6 py-3.5 bg-neutral-50 dark:bg-neutral-900/60 border-b border-neutral-100 dark:border-neutral-800 text-xs">
                <div className="flex items-center justify-between mb-1.5 font-medium">
                  <span className="flex items-center gap-1.5 text-neutral-700 dark:text-neutral-300">
                    <Truck className="w-4 h-4 text-emerald-500" />
                    {cartSubtotal >= freeShippingThreshold ? (
                      <span className="text-emerald-600 dark:text-emerald-400 font-semibold">
                        You unlocked Free 2-Day Priority Delivery!
                      </span>
                    ) : (
                      <span>
                        Add <b>${(freeShippingThreshold - cartSubtotal).toFixed(2)}</b> more for Free 2-Day Air
                      </span>
                    )}
                  </span>
                  <span className="text-neutral-500">{Math.round(progressToFreeShipping)}%</span>
                </div>
                <div className="w-full h-1.5 bg-neutral-200 dark:bg-neutral-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-emerald-500 transition-all duration-500 rounded-full"
                    style={{ width: `${progressToFreeShipping}%` }}
                  />
                </div>
              </div>

              {/* Items List */}
              <div className="flex-1 overflow-y-auto px-6 py-4 divide-y divide-neutral-100 dark:divide-neutral-800/80">
                {cart.length === 0 ? (
                  <div className="py-16 text-center">
                    <div className="w-16 h-16 rounded-full bg-neutral-100 dark:bg-neutral-800 mx-auto flex items-center justify-center mb-4 text-neutral-400">
                      <ShoppingBag className="w-8 h-8" />
                    </div>
                    <h3 className="text-base font-semibold text-neutral-900 dark:text-white mb-1">
                      Your bag is empty
                    </h3>
                    <p className="text-xs text-neutral-500 max-w-xs mx-auto mb-6">
                      Explore our visionary lineup of smartphones, workstations, and high-fidelity acoustics.
                    </p>
                    <button
                      onClick={() => {
                        setIsCartOpen(false);
                        navigateTo('store');
                      }}
                      className="px-6 py-2.5 rounded-full bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 text-xs font-semibold hover:opacity-90 transition-opacity"
                    >
                      Browse All Hardware
                    </button>
                  </div>
                ) : (
                  cart.map((item) => (
                    <div key={item.id} className="py-4 flex gap-4">
                      {/* Product Thumbnail */}
                      <div className="w-20 h-20 rounded-xl bg-neutral-100 dark:bg-neutral-800/50 p-2 shrink-0 flex items-center justify-center border border-neutral-200/60 dark:border-neutral-700/40">
                        <img
                          src={item.product.images[item.selectedColor?.imageIndex ?? 0] || item.product.images[0]}
                          alt={item.product.name}
                          className="w-full h-full object-contain"
                        />
                      </div>

                      {/* Details */}
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start">
                          <div>
                            <h4 
                              onClick={() => {
                                setIsCartOpen(false);
                                navigateTo('product', item.product.id);
                              }}
                              className="text-sm font-bold text-neutral-900 dark:text-white cursor-pointer hover:underline line-clamp-1"
                            >
                              {item.product.name}
                            </h4>
                            <div className="flex items-center gap-2 mt-1 text-xs text-neutral-500">
                              <span className="flex items-center gap-1">
                                <span 
                                  className="w-2.5 h-2.5 rounded-full inline-block border border-black/10" 
                                  style={{ backgroundColor: item.selectedColor.hex }} 
                                />
                                {item.selectedColor.name}
                              </span>
                              {item.selectedStorage && <span>• {item.selectedStorage}</span>}
                            </div>
                            {item.warranty && (
                              <div className="flex items-center gap-1 mt-1 text-[11px] text-amber-600 dark:text-amber-400 font-medium">
                                <Shield className="w-3 h-3" />
                                <span>{item.warranty.name} (+${item.warranty.price})</span>
                              </div>
                            )}
                          </div>

                          <span className="text-sm font-semibold text-neutral-900 dark:text-white">
                            ${((item.product.discountPrice ?? item.product.price) + (item.warranty?.price ?? 0)) * item.quantity}
                          </span>
                        </div>

                        {/* Quantity and Remove */}
                        <div className="flex items-center justify-between mt-3">
                          <div className="flex items-center border border-neutral-200 dark:border-neutral-700 rounded-lg overflow-hidden bg-neutral-50 dark:bg-neutral-800">
                            <button
                              onClick={() => updateCartQuantity(item.id, item.quantity - 1)}
                              className="p-1 text-neutral-500 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-200 dark:hover:bg-neutral-700 transition-colors"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="px-3 text-xs font-semibold text-neutral-800 dark:text-neutral-200">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateCartQuantity(item.id, item.quantity + 1)}
                              className="p-1 text-neutral-500 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-200 dark:hover:bg-neutral-700 transition-colors"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="text-xs text-neutral-400 hover:text-rose-500 flex items-center gap-1 transition-colors"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            <span>Remove</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}

                {/* Ecosystem Add-on Suggestion */}
                {cart.length > 0 && recommendedAddons.length > 0 && (
                  <div className="pt-5 pb-2">
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-neutral-500 uppercase tracking-wider mb-3">
                      <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                      Frequently Paired Together
                    </div>
                    <div className="space-y-2">
                      {recommendedAddons.map((rec) => (
                        <div 
                          key={rec.id}
                          className="p-2.5 rounded-xl bg-neutral-50 dark:bg-neutral-800/60 border border-neutral-200/50 dark:border-neutral-700/50 flex items-center justify-between"
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <img 
                              src={rec.images[0]} 
                              alt={rec.name} 
                              className="w-10 h-10 object-contain rounded-lg bg-white dark:bg-neutral-900 p-1"
                            />
                            <div className="min-w-0">
                              <p className="text-xs font-semibold text-neutral-900 dark:text-white truncate">
                                {rec.name}
                              </p>
                              <p className="text-[11px] text-neutral-500">
                                ${rec.discountPrice ?? rec.price}
                              </p>
                            </div>
                          </div>
                          <button
                            onClick={() => {
                              navigateTo('product', rec.id);
                              setIsCartOpen(false);
                            }}
                            className="px-2.5 py-1 rounded-full bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 text-[11px] font-semibold hover:opacity-90 shrink-0"
                          >
                            Add
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Footer / Summary */}
              {cart.length > 0 && (
                <div className="p-6 border-t border-neutral-100 dark:border-neutral-800 bg-neutral-50/70 dark:bg-neutral-900/80 space-y-4">
                  {/* Promo code input */}
                  <div className="flex gap-2">
                    {activePromo ? (
                      <div className="flex-1 flex items-center justify-between bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 px-3 py-2 rounded-xl text-xs">
                        <div className="flex items-center gap-1.5 text-emerald-700 dark:text-emerald-300 font-semibold">
                          <Check className="w-3.5 h-3.5" />
                          <span>Code '{activePromo.code}' ({activePromo.discountPercentage}% OFF)</span>
                        </div>
                        <button
                          onClick={removePromoCode}
                          className="text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ) : (
                      <>
                        <input
                          type="text"
                          value={promoInput}
                          onChange={(e) => setPromoInput(e.target.value)}
                          placeholder="Promo code (e.g. AURA10)"
                          className="flex-1 bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 px-3 py-2 rounded-xl text-xs focus:outline-none focus:ring-1 focus:ring-black dark:focus:ring-white uppercase font-mono"
                        />
                        <button
                          onClick={() => {
                            if (applyPromoCode(promoInput)) setPromoInput('');
                          }}
                          className="px-4 py-2 bg-neutral-200 dark:bg-neutral-700 text-neutral-800 dark:text-neutral-200 text-xs font-semibold rounded-xl hover:bg-neutral-300 dark:hover:bg-neutral-600 transition-colors"
                        >
                          Apply
                        </button>
                      </>
                    )}
                  </div>

                  {/* Pricing Breakdown */}
                  <div className="space-y-1.5 text-xs">
                    <div className="flex justify-between text-neutral-600 dark:text-neutral-400">
                      <span>Subtotal</span>
                      <span className="font-medium text-neutral-900 dark:text-white">${cartSubtotal.toFixed(2)}</span>
                    </div>
                    {discountAmount > 0 && (
                      <div className="flex justify-between text-emerald-600 dark:text-emerald-400">
                        <span>Discount ({activePromo?.discountPercentage}%)</span>
                        <span>-${discountAmount.toFixed(2)}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-neutral-600 dark:text-neutral-400">
                      <span>Shipping</span>
                      <span>{cartShipping === 0 ? 'FREE' : `$${cartShipping.toFixed(2)}`}</span>
                    </div>
                    <div className="flex justify-between text-neutral-600 dark:text-neutral-400">
                      <span>Estimated Tax (8%)</span>
                      <span>${((cartSubtotal - discountAmount) * 0.08).toFixed(2)}</span>
                    </div>
                    <div className="pt-2 border-t border-neutral-200 dark:border-neutral-800 flex justify-between text-base font-bold text-neutral-900 dark:text-white">
                      <span>Total</span>
                      <span>${cartTotal.toFixed(2)}</span>
                    </div>
                  </div>

                  {/* Checkout Button */}
                  <button
                    onClick={() => {
                      setIsCartOpen(false);
                      navigateTo('checkout');
                    }}
                    className="w-full py-3.5 rounded-2xl bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 font-semibold text-sm hover:opacity-90 shadow-lg flex items-center justify-center gap-2 transition-transform active:scale-[0.99]"
                  >
                    <span>Check Out</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <div className="text-center">
                    <p className="text-[11px] text-neutral-400 flex items-center justify-center gap-1.5">
                      <CreditCard className="w-3.5 h-3.5" />
                      Pay in 4 interest-free installments of ${(cartTotal / 4).toFixed(2)} with Klarna
                    </p>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
};
