import React from 'react';
import HeroSection from '@/components/home/HeroSection';
import TrustStrip from '@/components/home/TrustStrip';
import TentangSingkat from '@/components/home/TentangSingkat';
import ProductShowcase from '@/components/home/ProductShowcase';
import DeviceProtection from '@/components/home/DeviceProtection';
import WhyTrendMicro from '@/components/home/WhyTrendMicro';
import DuaJalur from '@/components/home/DuaJalur';
import MitraResmi from '@/components/home/MitraResmi';
import IndonesiaCoverageMap from '@/components/home/IndonesiaCoverageMap';
import TestimonialsSection from '@/components/home/TestimonialsSection';
import BeritaTerbaru from '@/components/home/BeritaTerbaru';
import ExecutiveQuote from '@/components/home/ExecutiveQuote';
import ContactSection from '@/components/home/ContactSection';

export default function Home() {
  return (
    <div style={{ '--primary': '24 95% 52%', '--accent': '24 95% 52%', '--ring': '24 95% 52%' }}>
      <HeroSection />
      <TentangSingkat />
      <ProductShowcase />
      <DeviceProtection />
      <WhyTrendMicro />
      <DuaJalur />
      <MitraResmi />
      <IndonesiaCoverageMap />
      <TestimonialsSection />
      <BeritaTerbaru />
      <ExecutiveQuote />
      <ContactSection />
    </div>
  );
}