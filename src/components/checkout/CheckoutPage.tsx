import React, { useState } from 'react';
import { motion } from 'motion/react';
import confetti from 'canvas-confetti';
import { 
  ShieldCheck, 
  Truck, 
  CreditCard, 
  Lock, 
  CheckCircle2, 
  ChevronRight, 
  ShoppingBag, 
  ArrowLeft,
  Sparkles,
  Smartphone
} from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { ShippingAddress, PaymentDetails, Order } from '../../types';

export const CheckoutPage: React.FC = () => {
  const { 
    cart, 
    cartSubtotal, 
    discountAmount, 
    cartTax, 
    cartShipping, 
    cartTotal, 
    activePromo, 
    placeOrder, 
    navigateTo 
  } = useShop();

  const [step, setStep] = useState<'shipping' | 'delivery' | 'payment' | 'complete'>('shipping');
  const [completedOrder, setCompletedOrder] = useState<Order | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form State
  const [shippingForm, setShippingForm] = useState<ShippingAddress>({
    fullName: 'Jewel Chowdhury',
    email: 'jewel.eee.kuet@gmail.com',
    phone: '+1 (555) 349-9210',
    addressLine1: '1 Infinite Loop, Suite 400',
    addressLine2: 'Apt 4B',
    city: 'Cupertino',
    state: 'CA',
    postalCode: '95014',
    country: 'United States'
  });

  const [shippingMethod, setShippingMethod] = useState<'express' | 'overnight' | 'pickup'>('express');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'apple_pay' | 'google_pay' | 'klarna'>('apple_pay');
  const [cardNumber, setCardNumber] = useState('4242 •••• •••• 4242');
  const [cardExp, setCardExp] = useState('12/28');
  const [cardCvc, setCardCvc] = useState('888');

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setShippingForm({ ...shippingForm, [e.target.name]: e.target.value });
  };

  const handleCompleteOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      const payment: PaymentDetails = {
        method: paymentMethod,
        cardLast4: paymentMethod === 'card' ? '4242' : '9821',
        cardBrand: paymentMethod === 'apple_pay' ? 'Apple Card' : 'Visa'
      };

      const newOrder = placeOrder(shippingForm, payment);
      setCompletedOrder(newOrder);
      setIsSubmitting(false);
      setStep('complete');

      // Trigger Confetti!
      try {
        confetti({
          particleCount: 120,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (err) {
        // Safe fallback
      }
    }, 1200);
  };

  if (cart.length === 0 && step !== 'complete') {
    return (
      <div className="min-h-screen bg-[#fbfbfd] dark:bg-[#000000] py-24 flex items-center justify-center">
        <div className="text-center max-w-md p-8 bg-white dark:bg-[#161617] rounded-3xl border border-neutral-200 dark:border-neutral-800 shadow-xl space-y-4">
          <ShoppingBag className="w-12 h-12 text-neutral-400 mx-auto" />
          <h2 className="text-xl font-bold text-neutral-900 dark:text-white">Your bag is empty</h2>
          <p className="text-xs text-neutral-500">There are no items currently awaiting checkout.</p>
          <button
            onClick={() => navigateTo('store')}
            className="px-6 py-2.5 rounded-full bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 text-xs font-bold hover:opacity-90"
          >
            Explore Catalog
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fbfbfd] dark:bg-[#000000] text-[#1d1d1f] dark:text-[#f5f5f7] py-12 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Navigation Breadcrumb Back */}
        <div className="mb-8 flex items-center justify-between">
          <button
            onClick={() => navigateTo('store')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-500 hover:text-black dark:hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Continue Shopping</span>
          </button>

          <div className="flex items-center gap-2 text-xs text-neutral-500">
            <Lock className="w-3.5 h-3.5 text-emerald-500" />
            <span>256-Bit Encrypted Secure Checkout</span>
          </div>
        </div>

        {step === 'complete' && completedOrder ? (
          /* Order Confirmation Screen */
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-3xl mx-auto rounded-3xl bg-white dark:bg-[#161617] border border-neutral-200/80 dark:border-neutral-800 p-8 sm:p-12 shadow-2xl space-y-8"
          >
            <div className="text-center space-y-3">
              <div className="w-16 h-16 rounded-full bg-emerald-500/10 text-emerald-500 mx-auto flex items-center justify-center">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase tracking-widest block">
                Order Confirmed
              </span>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-neutral-900 dark:text-white">
                Thank you for your order.
              </h1>
              <p className="text-xs sm:text-sm text-neutral-500">
                Receipt and tracking notifications have been dispatched to <b>{completedOrder.shippingAddress.email}</b>.
              </p>
            </div>

            {/* Order Details Card */}
            <div className="p-6 rounded-2xl bg-neutral-50 dark:bg-neutral-900 border border-neutral-200/80 dark:border-neutral-800 space-y-4 text-xs">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div>
                  <span className="text-neutral-400 block">Order Number</span>
                  <span className="font-bold text-neutral-900 dark:text-white font-mono">{completedOrder.orderNumber}</span>
                </div>
                <div>
                  <span className="text-neutral-400 block">Estimated Delivery</span>
                  <span className="font-bold text-neutral-900 dark:text-white">{completedOrder.estimatedDelivery}</span>
                </div>
                <div>
                  <span className="text-neutral-400 block">Tracking ID</span>
                  <span className="font-bold text-neutral-900 dark:text-white font-mono">{completedOrder.trackingNumber}</span>
                </div>
                <div>
                  <span className="text-neutral-400 block">Total Charged</span>
                  <span className="font-bold text-neutral-900 dark:text-white">${completedOrder.total.toFixed(2)}</span>
                </div>
              </div>
            </div>

            {/* Purchased Items */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold text-neutral-400 uppercase tracking-wider">
                Hardware Included
              </h3>
              <div className="divide-y divide-neutral-100 dark:divide-neutral-800">
                {completedOrder.items.map((item) => (
                  <div key={item.id} className="py-3 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-3">
                      <img
                        src={item.product.images[0]}
                        alt={item.product.name}
                        className="w-10 h-10 object-contain rounded-lg bg-neutral-100 dark:bg-neutral-800 p-1"
                      />
                      <div>
                        <p className="font-semibold text-neutral-900 dark:text-white">{item.product.name}</p>
                        <p className="text-neutral-500">
                          {item.selectedColor.name} {item.selectedStorage ? `• ${item.selectedStorage}` : ''} (Qty: {item.quantity})
                        </p>
                      </div>
                    </div>
                    <span className="font-bold text-neutral-900 dark:text-white">
                      ${(item.product.discountPrice ?? item.product.price) * item.quantity}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="pt-4 flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => navigateTo('account')}
                className="flex-1 py-3.5 rounded-2xl bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 font-bold text-xs hover:opacity-90 transition-opacity"
              >
                Track in My Account
              </button>
              <button
                onClick={() => navigateTo('store')}
                className="py-3.5 px-6 rounded-2xl bg-neutral-100 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200 font-semibold text-xs hover:bg-neutral-200"
              >
                Return to Store
              </button>
            </div>
          </motion.div>
        ) : (
          /* Main 2-Column Checkout Layout */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left Column: Checkout Stepper & Forms */}
            <div className="lg:col-span-7 space-y-8">
              {/* Express Checkout */}
              <div className="p-6 rounded-3xl bg-white dark:bg-[#161617] border border-neutral-200/80 dark:border-neutral-800 space-y-4 shadow-xs">
                <div className="flex items-center gap-1.5 text-xs font-bold text-neutral-400 uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                  Express 1-Click Checkout
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    onClick={() => {
                      setPaymentMethod('apple_pay');
                      setStep('payment');
                    }}
                    className="py-3 rounded-2xl bg-black text-white dark:bg-white dark:text-black font-semibold text-xs flex items-center justify-center gap-2 hover:opacity-90 shadow-sm"
                  >
                    <span>Pay Instant</span>
                  </button>
                  <button
                    onClick={() => {
                      setPaymentMethod('google_pay');
                      setStep('payment');
                    }}
                    className="py-3 rounded-2xl bg-neutral-100 dark:bg-neutral-800 text-neutral-900 dark:text-white font-semibold text-xs flex items-center justify-center gap-2 hover:bg-neutral-200 dark:hover:bg-neutral-700 border border-neutral-200 dark:border-neutral-700"
                  >
                    <span>Google Pay</span>
                  </button>
                </div>
              </div>

              {/* Step 1: Shipping Address Form */}
              <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#161617] border border-neutral-200/80 dark:border-neutral-800 space-y-6 shadow-xs">
                <div className="flex items-center justify-between border-b border-neutral-100 dark:border-neutral-800 pb-4">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-full bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 text-xs font-bold flex items-center justify-center">
                      1
                    </span>
                    <h2 className="text-base font-bold text-neutral-900 dark:text-white">
                      Shipping & Delivery Address
                    </h2>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div className="sm:col-span-2">
                    <label className="font-semibold text-neutral-700 dark:text-neutral-300 block mb-1">Full Legal Name</label>
                    <input
                      type="text"
                      name="fullName"
                      value={shippingForm.fullName}
                      onChange={handleFormChange}
                      required
                      className="w-full bg-neutral-100 dark:bg-neutral-800 px-3.5 py-2.5 rounded-xl text-neutral-900 dark:text-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-semibold text-neutral-700 dark:text-neutral-300 block mb-1">Email for Delivery Tracking</label>
                    <input
                      type="email"
                      name="email"
                      value={shippingForm.email}
                      onChange={handleFormChange}
                      required
                      className="w-full bg-neutral-100 dark:bg-neutral-800 px-3.5 py-2.5 rounded-xl text-neutral-900 dark:text-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-semibold text-neutral-700 dark:text-neutral-300 block mb-1">Mobile Phone Number</label>
                    <input
                      type="tel"
                      name="phone"
                      value={shippingForm.phone}
                      onChange={handleFormChange}
                      required
                      className="w-full bg-neutral-100 dark:bg-neutral-800 px-3.5 py-2.5 rounded-xl text-neutral-900 dark:text-white focus:outline-none"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="font-semibold text-neutral-700 dark:text-neutral-300 block mb-1">Street Address</label>
                    <input
                      type="text"
                      name="addressLine1"
                      value={shippingForm.addressLine1}
                      onChange={handleFormChange}
                      required
                      className="w-full bg-neutral-100 dark:bg-neutral-800 px-3.5 py-2.5 rounded-xl text-neutral-900 dark:text-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="font-semibold text-neutral-700 dark:text-neutral-300 block mb-1">City</label>
                    <input
                      type="text"
                      name="city"
                      value={shippingForm.city}
                      onChange={handleFormChange}
                      required
                      className="w-full bg-neutral-100 dark:bg-neutral-800 px-3.5 py-2.5 rounded-xl text-neutral-900 dark:text-white focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="font-semibold text-neutral-700 dark:text-neutral-300 block mb-1">State</label>
                      <input
                        type="text"
                        name="state"
                        value={shippingForm.state}
                        onChange={handleFormChange}
                        required
                        className="w-full bg-neutral-100 dark:bg-neutral-800 px-3.5 py-2.5 rounded-xl text-neutral-900 dark:text-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="font-semibold text-neutral-700 dark:text-neutral-300 block mb-1">ZIP</label>
                      <input
                        type="text"
                        name="postalCode"
                        value={shippingForm.postalCode}
                        onChange={handleFormChange}
                        required
                        className="w-full bg-neutral-100 dark:bg-neutral-800 px-3.5 py-2.5 rounded-xl text-neutral-900 dark:text-white focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Step 2: Delivery Method Selector */}
              <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#161617] border border-neutral-200/80 dark:border-neutral-800 space-y-4 shadow-xs">
                <div className="flex items-center gap-2 border-b border-neutral-100 dark:border-neutral-800 pb-4">
                  <span className="w-6 h-6 rounded-full bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 text-xs font-bold flex items-center justify-center">
                    2
                  </span>
                  <h2 className="text-base font-bold text-neutral-900 dark:text-white">
                    Delivery Speed & Carrier
                  </h2>
                </div>

                <div className="space-y-3">
                  <label
                    onClick={() => setShippingMethod('express')}
                    className={`p-4 rounded-2xl border flex items-center justify-between cursor-pointer transition-all ${
                      shippingMethod === 'express'
                        ? 'bg-neutral-50 dark:bg-neutral-800 border-neutral-900 dark:border-white'
                        : 'border-neutral-200 dark:border-neutral-800'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Truck className="w-5 h-5 text-emerald-500" />
                      <div>
                        <p className="text-xs font-bold text-neutral-900 dark:text-white">Complimentary 2-Day Air</p>
                        <p className="text-[11px] text-neutral-500">Delivered by FedEx Priority Air</p>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">FREE</span>
                  </label>

                  <label
                    onClick={() => setShippingMethod('overnight')}
                    className={`p-4 rounded-2xl border flex items-center justify-between cursor-pointer transition-all ${
                      shippingMethod === 'overnight'
                        ? 'bg-neutral-50 dark:bg-neutral-800 border-neutral-900 dark:border-white'
                        : 'border-neutral-200 dark:border-neutral-800'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Sparkles className="w-5 h-5 text-amber-500" />
                      <div>
                        <p className="text-xs font-bold text-neutral-900 dark:text-white">Next-Day Priority Morning</p>
                        <p className="text-[11px] text-neutral-500">Guaranteed delivery tomorrow by 10:30 AM</p>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-neutral-900 dark:text-white">$25.00</span>
                  </label>
                </div>
              </div>

              {/* Step 3: Payment Details */}
              <form onSubmit={handleCompleteOrder} className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#161617] border border-neutral-200/80 dark:border-neutral-800 space-y-6 shadow-xs">
                <div className="flex items-center gap-2 border-b border-neutral-100 dark:border-neutral-800 pb-4">
                  <span className="w-6 h-6 rounded-full bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 text-xs font-bold flex items-center justify-center">
                    3
                  </span>
                  <h2 className="text-base font-bold text-neutral-900 dark:text-white">
                    Payment Method
                  </h2>
                </div>

                {/* Method selector tabs */}
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('apple_pay')}
                    className={`py-3 px-2 rounded-2xl border text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
                      paymentMethod === 'apple_pay'
                        ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 border-transparent shadow-sm'
                        : 'bg-neutral-50 dark:bg-neutral-800 border-neutral-200 dark:border-neutral-700 text-neutral-600 dark:text-neutral-300'
                    }`}
                  >
                    <span>Pay</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`py-3 px-2 rounded-2xl border text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
                      paymentMethod === 'card'
                        ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 border-transparent shadow-sm'
                        : 'bg-neutral-50 dark:bg-neutral-800 border-neutral-200 dark:border-neutral-700 text-neutral-600 dark:text-neutral-300'
                    }`}
                  >
                    <CreditCard className="w-3.5 h-3.5" />
                    <span>Credit Card</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('klarna')}
                    className={`py-3 px-2 rounded-2xl border text-xs font-semibold flex items-center justify-center gap-1.5 transition-all ${
                      paymentMethod === 'klarna'
                        ? 'bg-pink-600 text-white border-transparent shadow-sm'
                        : 'bg-neutral-50 dark:bg-neutral-800 border-neutral-200 dark:border-neutral-700 text-neutral-600 dark:text-neutral-300'
                    }`}
                  >
                    <span>Klarna (0% APR)</span>
                  </button>
                </div>

                {/* Card Fields */}
                {paymentMethod === 'card' && (
                  <div className="space-y-3 text-xs pt-2">
                    <div>
                      <label className="font-semibold text-neutral-700 dark:text-neutral-300 block mb-1">Card Number</label>
                      <input
                        type="text"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        placeholder="•••• •••• •••• ••••"
                        className="w-full bg-neutral-100 dark:bg-neutral-800 px-3.5 py-2.5 rounded-xl text-neutral-900 dark:text-white font-mono focus:outline-none"
                      />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="font-semibold text-neutral-700 dark:text-neutral-300 block mb-1">Expires (MM/YY)</label>
                        <input
                          type="text"
                          value={cardExp}
                          onChange={(e) => setCardExp(e.target.value)}
                          placeholder="MM/YY"
                          className="w-full bg-neutral-100 dark:bg-neutral-800 px-3.5 py-2.5 rounded-xl text-neutral-900 dark:text-white font-mono focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="font-semibold text-neutral-700 dark:text-neutral-300 block mb-1">Security CVC</label>
                        <input
                          type="password"
                          value={cardCvc}
                          onChange={(e) => setCardCvc(e.target.value)}
                          placeholder="•••"
                          className="w-full bg-neutral-100 dark:bg-neutral-800 px-3.5 py-2.5 rounded-xl text-neutral-900 dark:text-white font-mono focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Pay Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-2xl bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 font-bold text-sm hover:opacity-90 shadow-xl flex items-center justify-center gap-2 transition-transform active:scale-[0.99]"
                >
                  {isSubmitting ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>
                      <Lock className="w-4 h-4" />
                      <span>Authorize Payment • ${cartTotal.toFixed(2)}</span>
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Right Column: Sticky Order Summary */}
            <div className="lg:col-span-5">
              <div className="sticky top-28 p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#161617] border border-neutral-200/80 dark:border-neutral-800 space-y-6 shadow-xs">
                <h3 className="text-base font-bold text-neutral-900 dark:text-white flex items-center justify-between">
                  <span>Order Summary</span>
                  <span className="text-xs text-neutral-500 font-normal">
                    {cart.reduce((s, i) => s + i.quantity, 0)} items
                  </span>
                </h3>

                {/* Cart Items List */}
                <div className="divide-y divide-neutral-100 dark:divide-neutral-800 max-h-72 overflow-y-auto pr-1">
                  {cart.map((item) => (
                    <div key={item.id} className="py-3 flex gap-3 text-xs">
                      <img
                        src={item.product.images[0]}
                        alt={item.product.name}
                        className="w-12 h-12 object-contain rounded-lg bg-neutral-100 dark:bg-neutral-800 p-1 shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-neutral-900 dark:text-white truncate">
                          {item.product.name}
                        </p>
                        <p className="text-neutral-500">
                          {item.selectedColor.name} {item.selectedStorage ? `• ${item.selectedStorage}` : ''}
                        </p>
                        <p className="text-neutral-400">Qty: {item.quantity}</p>
                      </div>
                      <span className="font-bold text-neutral-900 dark:text-white">
                        ${((item.product.discountPrice ?? item.product.price) + (item.warranty?.price ?? 0)) * item.quantity}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Price Breakdown */}
                <div className="space-y-2 text-xs border-t border-neutral-100 dark:border-neutral-800 pt-4">
                  <div className="flex justify-between text-neutral-600 dark:text-neutral-400">
                    <span>Subtotal</span>
                    <span className="font-medium text-neutral-900 dark:text-white">${cartSubtotal.toFixed(2)}</span>
                  </div>

                  {discountAmount > 0 && (
                    <div className="flex justify-between text-emerald-600 dark:text-emerald-400">
                      <span>Discount ({activePromo?.code})</span>
                      <span>-${discountAmount.toFixed(2)}</span>
                    </div>
                  )}

                  <div className="flex justify-between text-neutral-600 dark:text-neutral-400">
                    <span>Shipping</span>
                    <span>{cartShipping === 0 ? 'FREE' : `$${cartShipping.toFixed(2)}`}</span>
                  </div>

                  <div className="flex justify-between text-neutral-600 dark:text-neutral-400">
                    <span>Estimated Sales Tax (8%)</span>
                    <span>${cartTax.toFixed(2)}</span>
                  </div>

                  <div className="pt-3 border-t border-neutral-200 dark:border-neutral-800 flex justify-between text-base font-extrabold text-neutral-900 dark:text-white">
                    <span>Total Due</span>
                    <span>${cartTotal.toFixed(2)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
