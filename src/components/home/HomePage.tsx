import React from 'react';
import { HeroBanner } from './HeroBanner';
import { CategoryBento } from './CategoryBento';
import { CinematicShowcase } from './CinematicShowcase';
import { NewArrivalsCarousel } from './NewArrivalsCarousel';
import { EcosystemSection } from './EcosystemSection';
import { WhyChooseAura } from './WhyChooseAura';
import { ReviewsSection } from './ReviewsSection';

export const HomePage: React.FC = () => {
  return (
    <div className="space-y-0">
      <HeroBanner />
      <CategoryBento />
      <CinematicShowcase />
      <NewArrivalsCarousel />
      <EcosystemSection />
      <WhyChooseAura />
      <ReviewsSection />
    </div>
  );
};
