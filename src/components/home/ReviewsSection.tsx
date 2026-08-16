import React from 'react';
import { Star, CheckCircle2, Quote } from 'lucide-react';
import { useShop } from '../../context/ShopContext';

export const ReviewsSection: React.FC = () => {
  const { reviews } = useShop();

  return (
    <section className="py-24 bg-[#fbfbfd] dark:bg-[#0e0e10] transition-colors border-t border-neutral-200/80 dark:border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-xs font-semibold text-neutral-400 uppercase tracking-widest block">
            Customer Testimonials
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-neutral-900 dark:text-white">
            Loved by visionaries worldwide.
          </h2>
          <div className="flex items-center justify-center gap-2 pt-1 text-sm text-neutral-600 dark:text-neutral-400">
            <div className="flex text-amber-400">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current" />
              ))}
            </div>
            <span className="font-bold text-neutral-900 dark:text-white">4.9 out of 5</span>
            <span>based on over 12,000 verified owners</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.slice(0, 4).map((rev) => (
            <div
              key={rev.id}
              className="p-6 rounded-3xl bg-white dark:bg-[#18181a] border border-neutral-200/80 dark:border-neutral-800 shadow-sm flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-1 text-amber-400 mb-3">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>

                <h4 className="text-sm font-bold text-neutral-900 dark:text-white mb-2 line-clamp-1">
                  "{rev.title}"
                </h4>

                <p className="text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed line-clamp-4">
                  {rev.comment}
                </p>
              </div>

              <div className="pt-6 mt-6 border-t border-neutral-100 dark:border-neutral-800/80 flex items-center gap-3">
                {rev.userAvatar ? (
                  <img
                    src={rev.userAvatar}
                    alt={rev.userName}
                    className="w-8 h-8 rounded-full object-cover"
                  />
                ) : (
                  <div className="w-8 h-8 rounded-full bg-neutral-200 dark:bg-neutral-800 flex items-center justify-center text-xs font-bold text-neutral-700 dark:text-neutral-300">
                    {rev.userName.charAt(0)}
                  </div>
                )}
                <div>
                  <div className="flex items-center gap-1 text-xs font-bold text-neutral-900 dark:text-white">
                    <span>{rev.userName}</span>
                    {rev.verified && (
                      <CheckCircle2 className="w-3 h-3 text-emerald-500" />
                    )}
                  </div>
                  <span className="text-[10px] text-neutral-400">{rev.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
