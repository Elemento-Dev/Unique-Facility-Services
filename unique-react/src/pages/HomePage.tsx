import React from 'react';
import { Hero } from '../components/Hero';
import { Services } from '../components/Services';
import { MintFeature } from '../components/MintFeature';
import { Testimonials } from '../components/Testimonials';
import { Faq } from '../components/Faq';
import { QuoteSection } from '../components/QuoteSection';

export function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <MintFeature />
      <div className="pt-24 sm:pt-32">
        <Testimonials />
        <Faq />
        <QuoteSection />
      </div>
    </>
  );
}
