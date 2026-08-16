import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Package, 
  Heart, 
  MapPin, 
  CreditCard, 
  Truck, 
  CheckCircle2, 
  Clock, 
  ExternalLink, 
  ShoppingBag, 
  User as UserIcon,
  ChevronRight,
  Shield
} from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { ProductCard } from '../products/ProductCard';

export const UserAccountPage: React.FC = () => {
  const { 
    orders, 
    wishlist, 
    products, 
    addToCart, 
    navigateTo 
  } = useShop();

  const [activeTab, setActiveTab] = useState<'orders' | 'wishlist' | 'addresses' | 'security'>('orders');

  const wishlistProducts = products.filter((p) => wishlist.includes(p.id));

  const getStatusStep = (status: string) => {
    switch (status) {
      case 'Processing': return 1;
      case 'Confirmed': return 2;
      case 'Shipped': return 3;
      case 'Out for Delivery': return 4;
      case 'Delivered': return 5;
      default: return 1;
    }
  };

  return (
    <div className="min-h-screen bg-[#fbfbfd] dark:bg-[#000000] text-[#1d1d1f] dark:text-[#f5f5f7] py-12 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* User Profile Header */}
        <div className="p-8 rounded-3xl bg-white dark:bg-[#161617] border border-neutral-200/80 dark:border-neutral-800 shadow-sm mb-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-neutral-900 to-neutral-700 dark:from-neutral-100 dark:to-neutral-300 text-white dark:text-neutral-900 font-extrabold text-2xl flex items-center justify-center shadow-md">
              JC
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl sm:text-2xl font-extrabold text-neutral-900 dark:text-white">
                  Jewel Chowdhury
                </h1>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400">
                  Aura Visionary Member
                </span>
              </div>
              <p className="text-xs text-neutral-500 mt-0.5">jewel.eee.kuet@gmail.com • Cupertino, CA</p>
            </div>
          </div>

          <div className="flex items-center gap-6 text-xs border-t sm:border-t-0 sm:border-l border-neutral-100 dark:border-neutral-800 pt-4 sm:pt-0 sm:pl-6">
            <div>
              <span className="text-neutral-400 block">Active Orders</span>
              <span className="text-lg font-extrabold text-neutral-900 dark:text-white">{orders.length}</span>
            </div>
            <div>
              <span className="text-neutral-400 block">Wishlist Items</span>
              <span className="text-lg font-extrabold text-neutral-900 dark:text-white">{wishlist.length}</span>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-2 border-b border-neutral-200 dark:border-neutral-800 pb-4 mb-8 overflow-x-auto">
          {[
            { id: 'orders', label: 'Orders & Tracking', icon: Package },
            { id: 'wishlist', label: `Saved Hardware (${wishlist.length})`, icon: Heart },
            { id: 'addresses', label: 'Saved Addresses', icon: MapPin },
            { id: 'security', label: 'Security & Aura ID', icon: Shield },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold transition-all whitespace-nowrap ${
                  isActive
                    ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 shadow-sm'
                    : 'text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Content */}
        {activeTab === 'orders' && (
          <div className="space-y-6">
            {orders.length === 0 ? (
              <div className="p-12 rounded-3xl bg-white dark:bg-[#161617] border border-neutral-200/80 dark:border-neutral-800 text-center space-y-3">
                <Package className="w-10 h-10 text-neutral-400 mx-auto" />
                <h3 className="text-base font-bold text-neutral-900 dark:text-white">No recent orders</h3>
                <p className="text-xs text-neutral-500">Your hardware shipment history will appear here.</p>
              </div>
            ) : (
              orders.map((order) => {
                const currentStep = getStatusStep(order.status);
                return (
                  <div
                    key={order.id}
                    className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#161617] border border-neutral-200/80 dark:border-neutral-800 shadow-xs space-y-6"
                  >
                    {/* Header */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-neutral-100 dark:border-neutral-800 pb-4 text-xs">
                      <div>
                        <span className="text-neutral-400">Order ID: </span>
                        <span className="font-bold text-neutral-900 dark:text-white font-mono">{order.orderNumber}</span>
                        <span className="text-neutral-400 ml-3">Placed on {new Date(order.createdAt).toLocaleDateString()}</span>
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 font-bold">
                          {order.status}
                        </span>
                        <span className="font-extrabold text-neutral-900 dark:text-white text-sm">
                          ${order.total.toFixed(2)}
                        </span>
                      </div>
                    </div>

                    {/* Visual Tracking Stepper */}
                    <div className="py-2">
                      <div className="relative flex items-center justify-between text-xs font-semibold">
                        {['Processing', 'Confirmed', 'Shipped', 'Out for Delivery', 'Delivered'].map((st, idx) => {
                          const isDone = idx + 1 <= currentStep;
                          const isCurrent = idx + 1 === currentStep;
                          return (
                            <div key={st} className="flex flex-col items-center relative z-10 flex-1">
                              <div
                                className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                                  isDone
                                    ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900'
                                    : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-400'
                                } ${isCurrent ? 'ring-4 ring-neutral-900/20 dark:ring-white/20' : ''}`}
                              >
                                {isDone ? <CheckCircle2 className="w-4 h-4" /> : idx + 1}
                              </div>
                              <span className={`text-[10px] sm:text-xs mt-2 text-center ${isDone ? 'text-neutral-900 dark:text-white font-bold' : 'text-neutral-400'}`}>
                                {st}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Tracking Info & Address */}
                    <div className="p-4 rounded-2xl bg-neutral-50 dark:bg-neutral-900/60 border border-neutral-100 dark:border-neutral-800 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                      <div>
                        <span className="text-neutral-400 block">Carrier & Tracking</span>
                        <p className="font-semibold text-neutral-900 dark:text-white">{order.carrier}</p>
                        <p className="font-mono text-neutral-500">{order.trackingNumber}</p>
                      </div>
                      <div>
                        <span className="text-neutral-400 block">Estimated Arrival</span>
                        <p className="font-semibold text-neutral-900 dark:text-white">{order.estimatedDelivery}</p>
                      </div>
                      <div>
                        <span className="text-neutral-400 block">Delivery Address</span>
                        <p className="text-neutral-800 dark:text-neutral-200 truncate">{order.shippingAddress.addressLine1}</p>
                        <p className="text-neutral-500">{order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.postalCode}</p>
                      </div>
                    </div>

                    {/* Items */}
                    <div className="space-y-3">
                      <h4 className="text-xs font-bold text-neutral-400 uppercase tracking-wider">
                        Hardware Units
                      </h4>
                      <div className="divide-y divide-neutral-100 dark:divide-neutral-800">
                        {order.items.map((item) => (
                          <div key={item.id} className="py-3 flex items-center justify-between text-xs">
                            <div className="flex items-center gap-3">
                              <img
                                src={item.product.images[0]}
                                alt={item.product.name}
                                className="w-12 h-12 object-contain rounded-lg bg-neutral-100 dark:bg-neutral-800 p-1"
                              />
                              <div>
                                <h5 
                                  onClick={() => navigateTo('product', item.product.id)}
                                  className="font-bold text-neutral-900 dark:text-white hover:underline cursor-pointer"
                                >
                                  {item.product.name}
                                </h5>
                                <p className="text-neutral-500">
                                  {item.selectedColor.name} {item.selectedStorage ? `• ${item.selectedStorage}` : ''}
                                </p>
                              </div>
                            </div>
                            <div className="text-right">
                              <span className="font-bold text-neutral-900 dark:text-white">
                                ${(item.product.discountPrice ?? item.product.price) * item.quantity}
                              </span>
                              <p className="text-[10px] text-neutral-400">Qty: {item.quantity}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}

        {/* Tab 2: Wishlist */}
        {activeTab === 'wishlist' && (
          <div>
            {wishlistProducts.length === 0 ? (
              <div className="p-12 rounded-3xl bg-white dark:bg-[#161617] border border-neutral-200/80 dark:border-neutral-800 text-center space-y-3">
                <Heart className="w-10 h-10 text-neutral-400 mx-auto" />
                <h3 className="text-base font-bold text-neutral-900 dark:text-white">Your wishlist is empty</h3>
                <p className="text-xs text-neutral-500">Save devices as you browse to review or buy later.</p>
                <button
                  onClick={() => navigateTo('store')}
                  className="px-6 py-2 rounded-full bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 text-xs font-bold"
                >
                  Explore Store
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {wishlistProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>
        )}

        {/* Tab 3: Saved Addresses */}
        {activeTab === 'addresses' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="p-6 rounded-3xl bg-white dark:bg-[#161617] border border-neutral-200/80 dark:border-neutral-800 space-y-3 shadow-xs">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200">
                  Primary Residence
                </span>
                <span className="text-xs text-emerald-600 font-semibold">Default</span>
              </div>
              <h4 className="text-sm font-bold text-neutral-900 dark:text-white">Jewel Chowdhury</h4>
              <p className="text-xs text-neutral-500 leading-relaxed">
                1 Infinite Loop, Suite 400<br />
                Cupertino, CA 95014<br />
                United States<br />
                Phone: +1 (555) 349-9210
              </p>
            </div>
          </div>
        )}

        {/* Tab 4: Security & Aura ID */}
        {activeTab === 'security' && (
          <div className="p-8 rounded-3xl bg-white dark:bg-[#161617] border border-neutral-200/80 dark:border-neutral-800 space-y-6 max-w-2xl">
            <h3 className="text-base font-bold text-neutral-900 dark:text-white">
              Aura ID & Two-Factor Authentication
            </h3>
            <div className="space-y-4 text-xs">
              <div className="flex items-center justify-between p-4 rounded-2xl bg-neutral-50 dark:bg-neutral-900">
                <div>
                  <p className="font-bold text-neutral-900 dark:text-white">Hardware Key Passkeys</p>
                  <p className="text-neutral-500">Touch ID & Face biometrics enabled</p>
                </div>
                <span className="text-emerald-500 font-bold">Active</span>
              </div>

              <div className="flex items-center justify-between p-4 rounded-2xl bg-neutral-50 dark:bg-neutral-900">
                <div>
                  <p className="font-bold text-neutral-900 dark:text-white">Apple Card 0% APR Sync</p>
                  <p className="text-neutral-500">Auto-split hardware payments</p>
                </div>
                <span className="text-emerald-500 font-bold">Connected</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
