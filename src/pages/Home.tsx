import Hero from '@/sections/Hero';
import StatsCounter from '@/sections/StatsCounter';
import ServicesGrid from '@/sections/ServicesGrid';
import WhyUs from '@/sections/WhyUs';
import PortfolioPreview from '@/sections/PortfolioPreview';
import partnerLogos from '@/sections/PartnerLogos';
import Testimonials from '@/sections/Testimonials';
import CTABanner from '@/sections/CTABanner';
import PartnerLogos from '@/sections/PartnerLogos';
import Seo from '@/components/Seo';

export default function Home() {
  return (
    <div>
      <Seo
        title="Muglocana Technologies | IT Solutions, Cybersecurity & Infrastructure in Kenya"
        description="Nairobi-based IT company delivering enterprise hardware, licensed software, cybersecurity, network infrastructure, software development and drone solutions across East Africa."
        path="/"
      />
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




