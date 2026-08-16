import React from 'react';
import { Truck, RotateCcw, ShieldCheck, Leaf, Sparkles, CreditCard, MessageSquare } from 'lucide-react';
import { useShop } from '../../context/ShopContext';

export const WhyChooseAura: React.FC = () => {
  const { navigateTo } = useShop();

  const reasons = [
    {
      icon: CreditCard,
      title: '0% APR Financing for 24 Months',
      description: 'Spread the cost of your flagship devices into simple, interest-free monthly installments with Apple Card or Klarna.'
    },
    {
      icon: Sparkles,
      title: 'Aura Trade-In Program',
      description: 'Exchange your current smartphone, laptop, or watch for up to $650 in instant purchase credit or Aura Gift Card.'
    },
    {
      icon: Truck,
      title: 'Free Next-Day Courier Delivery',
      description: 'Enjoy complimentary express shipping on all orders over $100 with real-time GPS courier tracking.'
    },
    {
      icon: Leaf,
      title: 'Carbon Neutral by 2030',
      description: '100% recycled aluminum and gold in our logic boards, packaged in zero-plastic fiber enclosures.'
    }
  ];

  return (
    <section id="values" className="py-24 bg-white dark:bg-[#000000] text-neutral-900 dark:text-white transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-semibold text-neutral-400 uppercase tracking-widest block mb-2">
            The Aura Difference
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Why the Aura Store is the best place to buy.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="p-8 rounded-3xl bg-[#f5f5f7] dark:bg-[#161617] border border-neutral-200/70 dark:border-neutral-800 flex flex-col justify-between hover:shadow-lg transition-all group"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-white dark:bg-neutral-800 flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform">
                    <Icon className="w-6 h-6 text-neutral-900 dark:text-white" />
                  </div>
                  <h3 className="text-lg font-bold tracking-tight mb-3">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
