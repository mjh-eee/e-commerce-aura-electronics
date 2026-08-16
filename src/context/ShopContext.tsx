import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product, CartItem, Order, PromoCode, ProductColor, Review, ShippingAddress, PaymentDetails } from '../types';
import { MOCK_PRODUCTS, PROMO_CODES, MOCK_REVIEWS } from '../data/mockProducts';

type ViewMode = 'home' | 'store' | 'product' | 'checkout' | 'account' | 'admin' | 'compare';

interface ShopContextType {
  products: Product[];
  cart: CartItem[];
  wishlist: string[];
  compareList: Product[];
  orders: Order[];
  reviews: Review[];
  activePromo: PromoCode | null;
  currentView: ViewMode;
  selectedProductId: string | null;
  selectedCategory: string | null;
  searchQuery: string;
  isCartOpen: boolean;
  isSearchOpen: boolean;
  isCompareModalOpen: boolean;
  toast: { message: string; type: 'success' | 'info' | 'error' } | null;
  
  // Navigation
  navigateTo: (view: ViewMode, productId?: string, categoryId?: string) => void;
  setSearchQuery: (query: string) => void;
  setIsCartOpen: (open: boolean) => void;
  setIsSearchOpen: (open: boolean) => void;
  setIsCompareModalOpen: (open: boolean) => void;
  setSelectedCategory: (cat: string | null) => void;
  
  // Cart Actions
  addToCart: (product: Product, selectedColor: ProductColor, storage?: string, ram?: string, warranty?: { name: string; price: number }) => void;
  removeFromCart: (cartItemId: string) => void;
  updateCartQuantity: (cartItemId: string, quantity: number) => void;
  clearCart: () => void;
  cartCount: number;
  cartSubtotal: number;
  discountAmount: number;
  cartTax: number;
  cartShipping: number;
  cartTotal: number;
  applyPromoCode: (code: string) => boolean;
  removePromoCode: () => void;
  
  // Wishlist & Compare Actions
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  addToCompare: (product: Product) => void;
  removeFromCompare: (productId: string) => void;
  clearCompare: () => void;
  
  // Checkout & Orders
  placeOrder: (shipping: ShippingAddress, payment: PaymentDetails) => Order;
  updateOrderStatus: (orderId: string, status: Order['status']) => void;
  
  // Product Reviews & Admin CRUD
  addReview: (productId: string, rating: number, title: string, comment: string, userName: string) => void;
  addProduct: (newProduct: Omit<Product, 'id'>) => void;
  updateProduct: (updatedProduct: Product) => void;
  deleteProduct: (productId: string) => void;
  
  showToast: (message: string, type?: 'success' | 'info' | 'error') => void;
}

const ShopContext = createContext<ShopContextType | undefined>(undefined);

const INITIAL_ORDERS: Order[] = [
  {
    id: 'ord-883921',
    orderNumber: 'AURA-2026-8839',
    createdAt: '2026-08-14T10:30:00.000Z',
    items: [
      {
        id: 'aura-phone-16-pro-Natural Titanium-512GB',
        product: MOCK_PRODUCTS[0],
        selectedColor: MOCK_PRODUCTS[0].colors[0],
        selectedStorage: '512GB',
        quantity: 1,
        warranty: { name: 'AuraCare+ Protection (2 Years)', price: 199 }
      }
    ],
    shippingAddress: {
      fullName: 'Jewel Chowdhury',
      email: 'jewel.eee.kuet@gmail.com',
      phone: '+1 (555) 349-9210',
      addressLine1: '1 Infinite Loop, Suite 400',
      city: 'Cupertino',
      state: 'CA',
      postalCode: '95014',
      country: 'United States'
    },
    paymentDetails: {
      method: 'apple_pay',
      cardLast4: '4242',
      cardBrand: 'Apple Card'
    },
    subtotal: 1398,
    discount: 100,
    tax: 103.84,
    shipping: 0,
    total: 1401.84,
    status: 'Shipped',
    trackingNumber: '1Z9999999999999999',
    carrier: 'FedEx Priority Air',
    estimatedDelivery: 'August 18, 2026'
  }
];

export const ShopProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Local storage persisted state
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('aura_products');
    return saved ? JSON.parse(saved) : MOCK_PRODUCTS;
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('aura_cart');
    return saved ? JSON.parse(saved) : [
      {
        id: 'aura-phone-16-pro-Natural Titanium-256GB',
        product: MOCK_PRODUCTS[0],
        selectedColor: MOCK_PRODUCTS[0].colors[0],
        selectedStorage: '256GB',
        quantity: 1
      }
    ];
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    const saved = localStorage.getItem('aura_wishlist');
    return saved ? JSON.parse(saved) : ['aura-book-pro-16', 'aura-pods-max'];
  });

  const [compareList, setCompareList] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('aura_orders');
    return saved ? JSON.parse(saved) : INITIAL_ORDERS;
  });

  const [reviews, setReviews] = useState<Review[]>(() => {
    const saved = localStorage.getItem('aura_reviews');
    return saved ? JSON.parse(saved) : MOCK_REVIEWS;
  });

  const [activePromo, setActivePromo] = useState<PromoCode | null>(() => {
    const saved = localStorage.getItem('aura_promo');
    return saved ? JSON.parse(saved) : null;
  });

  const [currentView, setCurrentView] = useState<ViewMode>('home');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCompareModalOpen, setIsCompareModalOpen] = useState(false);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'info' | 'error' } | null>(null);

  // Sync to localStorage
  useEffect(() => {
    localStorage.setItem('aura_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('aura_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('aura_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('aura_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem('aura_reviews', JSON.stringify(reviews));
  }, [reviews]);

  useEffect(() => {
    localStorage.setItem('aura_promo', JSON.stringify(activePromo));
  }, [activePromo]);

  const showToast = (message: string, type: 'success' | 'info' | 'error' = 'success') => {
    setToast({ message, type });
    setTimeout(() => {
      setToast((curr) => (curr?.message === message ? null : curr));
    }, 3500);
  };

  const navigateTo = (view: ViewMode, productId?: string, categoryId?: string) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (productId) {
      setSelectedProductId(productId);
    }
    if (categoryId !== undefined) {
      setSelectedCategory(categoryId || null);
    }
    setCurrentView(view);
  };

  const addToCart = (
    product: Product,
    selectedColor: ProductColor,
    storage?: string,
    ram?: string,
    warranty?: { name: string; price: number }
  ) => {
    const itemKey = `${product.id}-${selectedColor.name}-${storage || 'default'}-${ram || 'default'}-${warranty ? warranty.name : 'none'}`;
    
    setCart((prev) => {
      const existing = prev.find((item) => item.id === itemKey);
      if (existing) {
        return prev.map((item) =>
          item.id === itemKey ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          id: itemKey,
          product,
          selectedColor,
          selectedStorage: storage,
          selectedRam: ram,
          warranty,
          quantity: 1
        }
      ];
    });

    showToast(`Added ${product.name} to your bag`);
    setIsCartOpen(true);
  };

  const removeFromCart = (cartItemId: string) => {
    setCart((prev) => prev.filter((item) => item.id !== cartItemId));
    showToast('Item removed from bag', 'info');
  };

  const updateCartQuantity = (cartItemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(cartItemId);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.id === cartItemId ? { ...item, quantity } : item))
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const cartSubtotal = cart.reduce((sum, item) => {
    const basePrice = item.product.discountPrice ?? item.product.price;
    const warrantyPrice = item.warranty ? item.warranty.price : 0;
    return sum + (basePrice + warrantyPrice) * item.quantity;
  }, 0);

  const discountAmount = activePromo
    ? Math.round((cartSubtotal * activePromo.discountPercentage) / 100)
    : 0;

  const cartShipping = cartSubtotal > 100 || cartSubtotal === 0 ? 0 : 25;
  const cartTax = Math.round((cartSubtotal - discountAmount) * 0.08 * 100) / 100;
  const cartTotal = Math.max(0, cartSubtotal - discountAmount + cartTax + cartShipping);

  const applyPromoCode = (code: string): boolean => {
    const cleanCode = code.trim().toUpperCase();
    const found = PROMO_CODES.find((p) => p.code === cleanCode);
    if (!found) {
      showToast('Invalid promo code. Try AURA10 or APPLEPRO', 'error');
      return false;
    }
    if (found.minSpend && cartSubtotal < found.minSpend) {
      showToast(`Requires minimum spend of $${found.minSpend}`, 'error');
      return false;
    }
    setActivePromo(found);
    showToast(`Promo applied! ${found.discountPercentage}% off`, 'success');
    return true;
  };

  const removePromoCode = () => {
    setActivePromo(null);
    showToast('Promo code removed', 'info');
  };

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      const prod = products.find(p => p.id === productId);
      if (exists) {
        showToast(`Removed ${prod?.name || 'item'} from wishlist`, 'info');
        return prev.filter((id) => id !== productId);
      } else {
        showToast(`Saved ${prod?.name || 'item'} to wishlist`, 'success');
        return [...prev, productId];
      }
    });
  };

  const isInWishlist = (productId: string) => wishlist.includes(productId);

  const addToCompare = (product: Product) => {
    if (compareList.some((p) => p.id === product.id)) {
      showToast('Product is already in comparison list', 'info');
      return;
    }
    if (compareList.length >= 4) {
      showToast('Comparison limit reached (Max 4 products)', 'error');
      return;
    }
    setCompareList((prev) => [...prev, product]);
    showToast(`Added ${product.name} to comparison`);
  };

  const removeFromCompare = (productId: string) => {
    setCompareList((prev) => prev.filter((p) => p.id !== productId));
  };

  const clearCompare = () => {
    setCompareList([]);
  };

  const placeOrder = (shipping: ShippingAddress, payment: PaymentDetails): Order => {
    const newOrderNumber = `AURA-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const newOrder: Order = {
      id: `ord-${Date.now()}`,
      orderNumber: newOrderNumber,
      createdAt: new Date().toISOString(),
      items: [...cart],
      shippingAddress: shipping,
      paymentDetails: payment,
      subtotal: cartSubtotal,
      discount: discountAmount,
      tax: cartTax,
      shipping: cartShipping,
      total: cartTotal,
      status: 'Processing',
      trackingNumber: `1Z${Math.random().toString(36).substring(2, 14).toUpperCase()}`,
      carrier: 'FedEx Express Courier',
      estimatedDelivery: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric'
      })
    };

    setOrders((prev) => [newOrder, ...prev]);
    clearCart();
    setActivePromo(null);
    showToast(`Order #${newOrderNumber} placed successfully!`);
    return newOrder;
  };

  const updateOrderStatus = (orderId: string, status: Order['status']) => {
    setOrders((prev) =>
      prev.map((ord) => (ord.id === orderId ? { ...ord, status } : ord))
    );
    showToast(`Order status updated to ${status}`);
  };

  const addReview = (
    productId: string,
    rating: number,
    title: string,
    comment: string,
    userName: string
  ) => {
    const newRev: Review = {
      id: `rev-${Date.now()}`,
      productId,
      userName: userName || 'Verified Buyer',
      rating,
      date: new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
      title,
      comment,
      verified: true,
      helpfulCount: 1
    };
    setReviews((prev) => [newRev, ...prev]);

    // Update product rating stats
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id === productId) {
          const newTotalReviews = p.reviewCount + 1;
          const newAvgRating = Math.round(((p.rating * p.reviewCount + rating) / newTotalReviews) * 10) / 10;
          return { ...p, rating: newAvgRating, reviewCount: newTotalReviews };
        }
        return p;
      })
    );

    showToast('Your review has been verified and posted!');
  };

  const addProduct = (newProductData: Omit<Product, 'id'>) => {
    const newProd: Product = {
      ...newProductData,
      id: `aura-${newProductData.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now()}`
    };
    setProducts((prev) => [newProd, ...prev]);
    showToast(`Product "${newProd.name}" published to catalog`);
  };

  const updateProduct = (updatedProduct: Product) => {
    setProducts((prev) =>
      prev.map((p) => (p.id === updatedProduct.id ? updatedProduct : p))
    );
    showToast(`Product "${updatedProduct.name}" updated successfully`);
  };

  const deleteProduct = (productId: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== productId));
    showToast('Product removed from catalog', 'info');
  };

  return (
    <ShopContext.Provider
      value={{
        products,
        cart,
        wishlist,
        compareList,
        orders,
        reviews,
        activePromo,
        currentView,
        selectedProductId,
        selectedCategory,
        searchQuery,
        isCartOpen,
        isSearchOpen,
        isCompareModalOpen,
        toast,
        navigateTo,
        setSearchQuery,
        setIsCartOpen,
        setIsSearchOpen,
        setIsCompareModalOpen,
        setSelectedCategory,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        cartCount,
        cartSubtotal,
        discountAmount,
        cartTax,
        cartShipping,
        cartTotal,
        applyPromoCode,
        removePromoCode,
        toggleWishlist,
        isInWishlist,
        addToCompare,
        removeFromCompare,
        clearCompare,
        placeOrder,
        updateOrderStatus,
        addReview,
        addProduct,
        updateProduct,
        deleteProduct,
        showToast
      }}
    >
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error('useShop must be used within a ShopProvider');
  }
  return context;
};
