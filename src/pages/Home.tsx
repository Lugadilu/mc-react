import Hero from '@/sections/Hero';
import StatsCounter from '@/sections/StatsCounter';
import ServicesGrid from '@/sections/ServicesGrid';
import WhyUs from '@/sections/WhyUs';
import PortfolioPreview from '@/sections/PortfolioPreview';
import partnerLogos from '@/sections/PartnerLogos';
import Testimonials from '@/sections/Testimonials';
import CTABanner from '@/sections/CTABanner';
import PartnerLogos from '@/sections/PartnerLogos';

export default function Home() {
  return (
    <div>
      <Hero />
      <StatsCounter />
      <ServicesGrid />
      <WhyUs />
      <PortfolioPreview />
      
      <Testimonials />
      <PartnerLogos />
      
    </div>
  );
}




