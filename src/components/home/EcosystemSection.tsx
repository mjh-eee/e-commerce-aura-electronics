import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MousePointer, Headphones, Keyboard, Watch, ArrowRight, CheckCircle2, Zap } from 'lucide-react';
import { useShop } from '../../context/ShopContext';

export const EcosystemSection: React.FC = () => {
  const { navigateTo } = useShop();
  const [activeTab, setActiveTab] = useState<'flow' | 'audio' | 'biometrics' | 'power'>('flow');

  const scenarios = {
    flow: {
      title: 'Seamless Desk Flow & Multi-Device Control',
      tagline: 'Move cursor across screens. Copy text between OS.',
      description: 'Your Aura mouse and keyboard flow effortlessly between macOS and Windows computers. Move the cursor to the screen edge and start typing on the second machine without touching a switch.',
      icon: MousePointer,
      image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80',
      specs: ['Sub-1ms seamless cross-computer switching', 'Universal clipboard text and file transfer', 'Pairs with up to 3 Bluetooth & 2.4G channels']
    },
    audio: {
      title: 'Adaptive Audio Handoff & Spatial Sound',
      tagline: 'Studio clarity that moves with your day.',
      description: 'Put on your Aura Studio Master Headphones or AuraPods Pro and your sound instantly follows you from your morning workout to your desktop editing setup without entering Bluetooth menus.',
      icon: Headphones,
      image: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=800&q=80',
      specs: ['Instant multi-point device handover', 'Dynamic head-tracking Spatial Audio', 'Lossless 24-bit 192kHz USB-C audio stream']
    },
    biometrics: {
      title: 'Biometric Touch ID & Watch Proximity Unlock',
      tagline: 'Secure Enclave protection with zero passwords.',
      description: 'Unlock your workstation, fill credit card credentials, and approve purchases with one tap on your keyboard’s Touch ID sensor or by simply wearing your Aura Watch nearby.',
      icon: Keyboard,
      image: 'https://images.unsplash.com/photo-1595225476474-87563907a212?auto=format&fit=crop&w=800&q=80',
      specs: ['Dedicated hardware Secure Enclave coprocessor', 'Instant passkey authorization and Apple Pay', 'Encrypted continuous token validation']
    },
    power: {
      title: 'Qi2 Magnetic Fast Power & StandBy Mode',
      tagline: 'One sculptural dock for all your essential devices.',
      description: 'The solid aluminum MagPower dock delivers concurrent 25W Qi2 wireless charging to your phone, fast magnetic power to your watch, and base induction for your airbuds.',
      icon: Zap,
      image: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?auto=format&fit=crop&w=800&q=80',
      specs: ['Simultaneous 3-in-1 35W total charging output', 'Anti-slip weighted solid CNC aluminum base', 'Bedside StandBy mode landscape elevation']
    }
  };

  const current = scenarios[activeTab];

  return (
    <section id="ecosystem" className="py-24 bg-[#f5f5f7] dark:bg-[#121214] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-semibold text-neutral-500 uppercase tracking-widest block">
            Integrated Workspace
          </span>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-neutral-900 dark:text-white">
            Better together. Like clockwork.
          </h2>
          <p className="text-base sm:text-lg text-neutral-600 dark:text-neutral-400">
            Every headphone, airbud, keyboard, mouse, and smartwatch is designed to unify your daily workflow.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex flex-wrap justify-center gap-2 sm:gap-4 mb-12">
          {(
            [
              { id: 'flow', label: 'Desk Flow', icon: MousePointer },
              { id: 'audio', label: 'Audio Handoff', icon: Headphones },
              { id: 'biometrics', label: 'Biometrics & Passkey', icon: Keyboard },
              { id: 'power', label: 'Qi2 Fast Power', icon: Zap },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-neutral-900 text-white dark:bg-white dark:text-neutral-900 shadow-md'
                    : 'bg-white/80 dark:bg-neutral-800/80 text-neutral-600 dark:text-neutral-300 hover:bg-white dark:hover:bg-neutral-800'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Dynamic Interactive Stage */}
        <div className="rounded-3xl bg-white dark:bg-[#1c1c1e] p-8 sm:p-12 border border-neutral-200/80 dark:border-neutral-800 shadow-xl overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
            >
              {/* Content */}
              <div className="lg:col-span-6 space-y-6">
                <span className="text-xs font-bold text-[#0071e3] uppercase tracking-wider">
                  {current.tagline}
                </span>

                <h3 className="text-2xl sm:text-4xl font-extrabold text-neutral-900 dark:text-white tracking-tight">
                  {current.title}
                </h3>

                <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed">
                  {current.description}
                </p>

                <div className="space-y-2.5 pt-2">
                  {current.specs.map((spec) => (
                    <div key={spec} className="flex items-center gap-2.5 text-xs sm:text-sm font-medium text-neutral-800 dark:text-neutral-200">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                      <span>{spec}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-4">
                  <button
                    onClick={() => navigateTo('store')}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0071e3] text-white hover:bg-[#0077ed] text-xs font-bold shadow-md transition-colors"
                  >
                    <span>Shop All Gadgets</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Visual Card */}
              <div className="lg:col-span-6 aspect-4/3 rounded-2xl bg-neutral-100 dark:bg-neutral-900 p-4 flex items-center justify-center overflow-hidden border border-neutral-200/50 dark:border-neutral-800">
                <img
                  src={current.image}
                  alt={current.title}
                  className="w-full h-full object-cover rounded-xl shadow-lg"
                />
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
