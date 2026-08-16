import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  TrendingUp, 
  Package, 
  DollarSign, 
  AlertTriangle, 
  Plus, 
  Edit3, 
  Trash2, 
  Search, 
  Check, 
  X, 
  ArrowUpRight,
  Shield,
  Layers,
  Sparkles
} from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { Product, OrderStatus, ProductCategory } from '../../types';

export const AdminDashboard: React.FC = () => {
  const { 
    products, 
    orders, 
    updateOrderStatus, 
    addProduct, 
    updateProduct, 
    deleteProduct, 
    navigateTo 
  } = useShop();

  const [activeTab, setActiveTab] = useState<'catalog' | 'orders' | 'analytics'>('catalog');
  const [productSearch, setProductSearch] = useState('');
  
  // Product Modal State (Add or Edit)
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const [formData, setFormData] = useState<Partial<Product>>({
    name: '',
    tagline: '',
    description: '',
    category: 'smartphones',
    brand: 'Aura',
    price: 999,
    discountPrice: undefined,
    stockCount: 50,
    inStock: true,
    isFeatured: true,
    isNew: true,
    images: ['https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80'],
    colors: [
      { name: 'Space Black', hex: '#1d1d1f' },
      { name: 'Natural Titanium', hex: '#8e8d8a' }
    ],
    specs: {
      'Processor': 'A18 Pro Hexa-Core Silicon',
      'Display': '6.9-inch Super Retina XDR ProMotion 120Hz',
      'Storage': '256GB / 512GB / 1TB NVMe',
      'Battery': 'Up to 33 hours video playback'
    },
    highlights: ['Aerospace-Grade Grade 5 Titanium', 'Action Button & Camera Control', 'Lossless 4K 120fps ProRes Video'],
    tags: ['A18 Pro', 'Titanium', '5G', 'ProRes']
  });

  // Calculate Metrics
  const grossRevenue = orders.reduce((sum, ord) => sum + ord.total, 0);
  const totalOrders = orders.length;
  const avgOrderValue = totalOrders > 0 ? grossRevenue / totalOrders : 0;
  const lowStockItems = products.filter((p) => p.stockCount <= 20);

  const handleOpenAdd = () => {
    setEditingProduct(null);
    setFormData({
      name: '',
      tagline: '',
      description: '',
      category: 'headphones',
      brand: 'Aura',
      price: 299,
      discountPrice: undefined,
      stockCount: 50,
      inStock: true,
      isFeatured: true,
      isNew: true,
      images: ['https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=800&q=80'],
      colors: [
        { name: 'Space Black', hex: '#1d1d1f' },
        { name: 'Silver Matte', hex: '#e2e4e6' }
      ],
      specs: {
        'Transducer / Sensor': 'Custom Precision Architecture',
        'Connectivity': 'Bluetooth 5.4 / 2.4GHz Wireless / USB-C',
        'Battery': 'Up to 50 Hours Endurance'
      },
      highlights: ['Precision CNC Aluminum Enclosure', 'Ultra-Low Latency Response'],
      tags: ['Gadget', 'Hi-Res', 'Aura']
    });
    setIsProductModalOpen(true);
  };

  const handleOpenEdit = (product: Product) => {
    setEditingProduct(product);
    setFormData(product);
    setIsProductModalOpen(true);
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingProduct) {
      updateProduct(editingProduct.id, formData);
    } else {
      addProduct(formData as any);
    }
    setIsProductModalOpen(false);
  };

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(productSearch.toLowerCase()) ||
    p.brand.toLowerCase().includes(productSearch.toLowerCase()) ||
    p.category.toLowerCase().includes(productSearch.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[#fbfbfd] dark:bg-[#000000] text-[#1d1d1f] dark:text-[#f5f5f7] py-10 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-bold text-neutral-400 uppercase tracking-wider">
                Storefront Operations Console
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-neutral-900 dark:text-white">
              Aura Commerce Admin
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleOpenAdd}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 text-xs font-bold hover:opacity-90 transition-opacity shadow-sm"
            >
              <Plus className="w-4 h-4" />
              <span>Add New Hardware Model</span>
            </button>
          </div>
        </div>

        {/* KPI Metrics Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          <div className="p-6 rounded-3xl bg-white dark:bg-[#161617] border border-neutral-200/80 dark:border-neutral-800 shadow-xs">
            <div className="flex items-center justify-between text-neutral-400 mb-2">
              <span className="text-xs font-semibold">Gross Revenue</span>
              <DollarSign className="w-4 h-4 text-emerald-500" />
            </div>
            <div className="text-2xl sm:text-3xl font-black text-neutral-900 dark:text-white">
              ${grossRevenue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </div>
            <div className="flex items-center gap-1 text-[11px] text-emerald-600 font-semibold mt-1">
              <TrendingUp className="w-3 h-3" />
              <span>+18.4% this quarter</span>
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-white dark:bg-[#161617] border border-neutral-200/80 dark:border-neutral-800 shadow-xs">
            <div className="flex items-center justify-between text-neutral-400 mb-2">
              <span className="text-xs font-semibold">Hardware Units Ordered</span>
              <Package className="w-4 h-4 text-blue-500" />
            </div>
            <div className="text-2xl sm:text-3xl font-black text-neutral-900 dark:text-white">
              {totalOrders}
            </div>
            <span className="text-[11px] text-neutral-500">Across 14 global regions</span>
          </div>

          <div className="p-6 rounded-3xl bg-white dark:bg-[#161617] border border-neutral-200/80 dark:border-neutral-800 shadow-xs">
            <div className="flex items-center justify-between text-neutral-400 mb-2">
              <span className="text-xs font-semibold">Average Order Value</span>
              <TrendingUp className="w-4 h-4 text-purple-500" />
            </div>
            <div className="text-2xl sm:text-3xl font-black text-neutral-900 dark:text-white">
              ${avgOrderValue.toFixed(2)}
            </div>
            <span className="text-[11px] text-neutral-500">Boosted by bundle add-ons</span>
          </div>

          <div className="p-6 rounded-3xl bg-white dark:bg-[#161617] border border-neutral-200/80 dark:border-neutral-800 shadow-xs">
            <div className="flex items-center justify-between text-neutral-400 mb-2">
              <span className="text-xs font-semibold">Stock Reorder Alerts</span>
              <AlertTriangle className="w-4 h-4 text-amber-500" />
            </div>
            <div className="text-2xl sm:text-3xl font-black text-amber-500">
              {lowStockItems.length}
            </div>
            <span className="text-[11px] text-neutral-500">SKUs with &le; 20 units available</span>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-2 border-b border-neutral-200 dark:border-neutral-800 pb-4 mb-8">
          {[
            { id: 'catalog', label: `Hardware Catalog (${products.length})` },
            { id: 'orders', label: `Shipment Fulfillment (${orders.length})` },
            { id: 'analytics', label: 'Ecosystem Analytics' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-5 py-2 rounded-full text-xs font-bold transition-all ${
                activeTab === tab.id
                  ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 shadow-sm'
                  : 'text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Tab 1: Hardware Catalog Management */}
        {activeTab === 'catalog' && (
          <div className="space-y-6">
            {/* Search & Actions */}
            <div className="flex items-center justify-between gap-4">
              <div className="relative max-w-sm w-full">
                <Search className="w-4 h-4 text-neutral-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={productSearch}
                  onChange={(e) => setProductSearch(e.target.value)}
                  placeholder="Filter by name, brand, category..."
                  className="w-full bg-white dark:bg-[#161617] border border-neutral-200 dark:border-neutral-800 pl-10 pr-4 py-2 rounded-xl text-xs text-neutral-900 dark:text-white placeholder-neutral-400 focus:outline-none"
                />
              </div>
            </div>

            {/* Products Table */}
            <div className="bg-white dark:bg-[#161617] rounded-3xl border border-neutral-200/80 dark:border-neutral-800 overflow-hidden shadow-xs">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-neutral-50 dark:bg-neutral-900/60 text-neutral-400 font-semibold border-b border-neutral-100 dark:border-neutral-800">
                    <tr>
                      <th className="py-4 px-6">Hardware Device</th>
                      <th className="py-4 px-6">Category</th>
                      <th className="py-4 px-6">Price</th>
                      <th className="py-4 px-6">Stock Inventory</th>
                      <th className="py-4 px-6">Status</th>
                      <th className="py-4 px-6 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-100 dark:divide-neutral-800 text-neutral-800 dark:text-neutral-200">
                    {filteredProducts.map((p) => (
                      <tr key={p.id} className="hover:bg-neutral-50/50 dark:hover:bg-neutral-800/40 transition-colors">
                        <td className="py-4 px-6">
                          <div className="flex items-center gap-3">
                            <img
                              src={p.images[0]}
                              alt={p.name}
                              className="w-10 h-10 object-contain rounded-lg bg-neutral-100 dark:bg-neutral-800 p-1"
                            />
                            <div>
                              <p className="font-bold text-neutral-900 dark:text-white">{p.name}</p>
                              <p className="text-[11px] text-neutral-400">{p.brand}</p>
                            </div>
                          </div>
                        </td>
                        <td className="py-4 px-6 capitalize">{p.category}</td>
                        <td className="py-4 px-6 font-bold text-neutral-900 dark:text-white">
                          ${p.discountPrice ?? p.price}
                          {p.discountPrice && (
                            <span className="text-[10px] text-neutral-400 line-through ml-1.5">${p.price}</span>
                          )}
                        </td>
                        <td className="py-4 px-6">
                          <span
                            className={`font-semibold ${
                              p.stockCount <= 20 ? 'text-amber-500 font-bold' : 'text-neutral-700 dark:text-neutral-300'
                            }`}
                          >
                            {p.stockCount} units
                          </span>
                        </td>
                        <td className="py-4 px-6">
                          {p.inStock ? (
                            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full">
                              Active
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-rose-500 bg-rose-500/10 px-2 py-0.5 rounded-full">
                              Out of Stock
                            </span>
                          )}
                        </td>
                        <td className="py-4 px-6 text-right space-x-2">
                          <button
                            onClick={() => handleOpenEdit(p)}
                            className="p-1.5 rounded-lg text-neutral-500 hover:text-black dark:hover:text-white hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                            title="Edit Device"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => {
                              if (confirm(`Remove ${p.name} from catalog?`)) {
                                deleteProduct(p.id);
                              }
                            }}
                            className="p-1.5 rounded-lg text-rose-400 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors"
                            title="Delete Device"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Orders Fulfillment */}
        {activeTab === 'orders' && (
          <div className="bg-white dark:bg-[#161617] rounded-3xl border border-neutral-200/80 dark:border-neutral-800 overflow-hidden shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-neutral-50 dark:bg-neutral-900/60 text-neutral-400 font-semibold border-b border-neutral-100 dark:border-neutral-800">
                  <tr>
                    <th className="py-4 px-6">Order ID</th>
                    <th className="py-4 px-6">Customer</th>
                    <th className="py-4 px-6">Total Charged</th>
                    <th className="py-4 px-6">Carrier / Tracking</th>
                    <th className="py-4 px-6">Status Pipeline</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100 dark:divide-neutral-800 text-neutral-800 dark:text-neutral-200">
                  {orders.map((ord) => (
                    <tr key={ord.id} className="hover:bg-neutral-50/50 dark:hover:bg-neutral-800/40">
                      <td className="py-4 px-6 font-mono font-bold">{ord.orderNumber}</td>
                      <td className="py-4 px-6">
                        <p className="font-semibold text-neutral-900 dark:text-white">{ord.shippingAddress.fullName}</p>
                        <p className="text-[11px] text-neutral-400">{ord.shippingAddress.email}</p>
                      </td>
                      <td className="py-4 px-6 font-bold text-neutral-900 dark:text-white">
                        ${ord.total.toFixed(2)}
                      </td>
                      <td className="py-4 px-6">
                        <span className="font-medium text-neutral-900 dark:text-white">{ord.carrier}</span>
                        <p className="text-[11px] font-mono text-neutral-400">{ord.trackingNumber}</p>
                      </td>
                      <td className="py-4 px-6">
                        <select
                          value={ord.status}
                          onChange={(e) => updateOrderStatus(ord.id, e.target.value as OrderStatus)}
                          className="bg-neutral-100 dark:bg-neutral-800 text-neutral-900 dark:text-white text-xs font-semibold px-3 py-1.5 rounded-xl border border-transparent focus:outline-none cursor-pointer"
                        >
                          <option value="Processing">Processing</option>
                          <option value="Confirmed">Confirmed</option>
                          <option value="Shipped">Shipped</option>
                          <option value="Out for Delivery">Out for Delivery</option>
                          <option value="Delivered">Delivered</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 3: Analytics */}
        {activeTab === 'analytics' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-8 rounded-3xl bg-white dark:bg-[#161617] border border-neutral-200/80 dark:border-neutral-800 space-y-4">
              <h3 className="text-base font-bold text-neutral-900 dark:text-white">
                Revenue Contribution by Category
              </h3>
              <div className="space-y-3 text-xs">
                {[
                  { cat: 'Smartphones', share: 45, rev: '$124,500' },
                  { cat: 'Laptops', share: 30, rev: '$83,000' },
                  { cat: 'Audio', share: 15, rev: '$41,500' },
                  { cat: 'Wearables', share: 10, rev: '$27,600' },
                ].map((c) => (
                  <div key={c.cat} className="space-y-1">
                    <div className="flex justify-between font-semibold">
                      <span>{c.cat}</span>
                      <span>{c.rev} ({c.share}%)</span>
                    </div>
                    <div className="w-full h-2 bg-neutral-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                      <div className="h-full bg-neutral-900 dark:bg-white rounded-full" style={{ width: `${c.share}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-8 rounded-3xl bg-white dark:bg-[#161617] border border-neutral-200/80 dark:border-neutral-800 space-y-4">
              <h3 className="text-base font-bold text-neutral-900 dark:text-white">
                Top Ecosystem Attachments
              </h3>
              <p className="text-xs text-neutral-500">
                Customers purchasing AuraBook Pro or Aura Phone attach AuraCare+ warranty in <b>68%</b> of orders.
              </p>
              <div className="p-4 rounded-2xl bg-neutral-50 dark:bg-neutral-900 text-xs font-mono space-y-1">
                <p>• MagSafe Qi2 Stand: +34% conversion</p>
                <p>• AuraCare+ 2-Yr Plan: +68% attach rate</p>
                <p>• Aura Precision Stylus: +41% tablet attach</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Add / Edit Hardware Product Modal */}
      <AnimatePresence>
        {isProductModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white dark:bg-[#1c1c1e] max-w-2xl w-full rounded-3xl p-6 sm:p-8 border border-neutral-200 dark:border-neutral-800 shadow-2xl space-y-5 my-8"
            >
              <div className="flex items-center justify-between border-b border-neutral-100 dark:border-neutral-800 pb-3">
                <h3 className="text-lg font-bold text-neutral-900 dark:text-white">
                  {editingProduct ? `Edit ${editingProduct.name}` : 'Add New Hardware Device'}
                </h3>
                <button
                  onClick={() => setIsProductModalOpen(false)}
                  className="p-1 rounded-full text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSaveProduct} className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="font-semibold text-neutral-700 dark:text-neutral-300 block mb-1">Product Name</label>
                    <input
                      type="text"
                      required
                      value={formData.name || ''}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Aura Studio Monitor XDR"
                      className="w-full bg-neutral-100 dark:bg-neutral-800 px-3.5 py-2 rounded-xl text-neutral-900 dark:text-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-semibold text-neutral-700 dark:text-neutral-300 block mb-1">Category</label>
                    <select
                      value={formData.category || 'headphones'}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value as ProductCategory })}
                      className="w-full bg-neutral-100 dark:bg-neutral-800 px-3.5 py-2 rounded-xl text-neutral-900 dark:text-white focus:outline-none capitalize"
                    >
                      <option value="headphones">Headphones</option>
                      <option value="earbuds">Air Buds</option>
                      <option value="mice">Mice & Trackpads</option>
                      <option value="keyboards">Keyboards</option>
                      <option value="watches">Digital Watches</option>
                      <option value="gadgets">Electronic Gadgets</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="font-semibold text-neutral-700 dark:text-neutral-300 block mb-1">Marketing Tagline</label>
                  <input
                    type="text"
                    required
                    value={formData.tagline || ''}
                    onChange={(e) => setFormData({ ...formData, tagline: e.target.value })}
                    placeholder="e.g. Titanium. So strong. So light. So Pro."
                    className="w-full bg-neutral-100 dark:bg-neutral-800 px-3.5 py-2 rounded-xl text-neutral-900 dark:text-white focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="font-semibold text-neutral-700 dark:text-neutral-300 block mb-1">Base Price ($)</label>
                    <input
                      type="number"
                      required
                      value={formData.price || 0}
                      onChange={(e) => setFormData({ ...formData, price: parseFloat(e.target.value) })}
                      className="w-full bg-neutral-100 dark:bg-neutral-800 px-3.5 py-2 rounded-xl text-neutral-900 dark:text-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-semibold text-neutral-700 dark:text-neutral-300 block mb-1">Sale Discount Price ($)</label>
                    <input
                      type="number"
                      value={formData.discountPrice || ''}
                      onChange={(e) => setFormData({ ...formData, discountPrice: e.target.value ? parseFloat(e.target.value) : undefined })}
                      placeholder="Optional"
                      className="w-full bg-neutral-100 dark:bg-neutral-800 px-3.5 py-2 rounded-xl text-neutral-900 dark:text-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-semibold text-neutral-700 dark:text-neutral-300 block mb-1">Stock Inventory</label>
                    <input
                      type="number"
                      required
                      value={formData.stockCount || 0}
                      onChange={(e) => setFormData({ ...formData, stockCount: parseInt(e.target.value) })}
                      className="w-full bg-neutral-100 dark:bg-neutral-800 px-3.5 py-2 rounded-xl text-neutral-900 dark:text-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-semibold text-neutral-700 dark:text-neutral-300 block mb-1">Primary Image URL</label>
                  <input
                    type="url"
                    required
                    value={formData.images ? formData.images[0] : ''}
                    onChange={(e) => setFormData({ ...formData, images: [e.target.value] })}
                    className="w-full bg-neutral-100 dark:bg-neutral-800 px-3.5 py-2 rounded-xl text-neutral-900 dark:text-white focus:outline-none"
                  />
                </div>

                <div className="flex justify-end gap-3 pt-4 border-t border-neutral-100 dark:border-neutral-800">
                  <button
                    type="button"
                    onClick={() => setIsProductModalOpen(false)}
                    className="px-5 py-2 rounded-full font-semibold text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2 rounded-full bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 font-bold hover:opacity-90"
                  >
                    {editingProduct ? 'Save Changes' : 'Create Product'}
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
