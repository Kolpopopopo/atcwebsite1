import HeroSection from '../sections/HeroSection';
import TrustedBySection from '../sections/TrustedBySection';
import WhatWeOfferSection from '../sections/WhatWeOfferSection';
import StatsSection from '../sections/StatsSection';
import CardsParallax from '../components/CardsParallax';
import WhyChooseSection from '../sections/WhyChooseSection';
import CTASection from '../sections/CTASection';

export default function Home() {
  return (
    <>
      <HeroSection />
      <TrustedBySection />
      <WhatWeOfferSection />
      <StatsSection />
      <CardsParallax />
      <WhyChooseSection />
      <CTASection />
    </>
  );
}
