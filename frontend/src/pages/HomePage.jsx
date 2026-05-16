import React from 'react';
import { Hero3D } from '@/components/home/Hero3D';
import { ScrollExplodedView } from '@/components/home/ScrollExplodedView';
import { BenefitsGrid } from '@/components/home/BenefitsGrid';
import { FeaturedCatalog } from '@/components/home/FeaturedCatalog';
import { ComparatorPreview } from '@/components/home/ComparatorPreview';
import { FinancingTeaser } from '@/components/home/FinancingTeaser';
import { TrustSection } from '@/components/home/TrustSection';
import { VideoReel } from '@/components/home/VideoReel';
import { Testimonials } from '@/components/home/Testimonials';
import { FaqSection } from '@/components/home/FaqSection';
import { ContactCta } from '@/components/home/ContactCta';

export default function HomePage() {
  return (
    <main className="relative">
      <Hero3D />
      <ScrollExplodedView />
      <BenefitsGrid />
      <FeaturedCatalog />
      <ComparatorPreview />
      <FinancingTeaser />
      <TrustSection />
      <VideoReel />
      <Testimonials />
      <FaqSection />
      <ContactCta />
    </main>
  );
}
