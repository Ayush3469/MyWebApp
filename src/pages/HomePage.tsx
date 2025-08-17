import React from 'react';
import { HeroSection } from '../components/home/HeroSection';
import { ServicesSection } from '../components/home/ServicesSection';
import { FeaturesSection } from '../components/home/FeaturesSection';

export function HomePage() {
  return (
    <div>
      <HeroSection />
      <ServicesSection />
      <FeaturesSection />
    </div>
  );
}