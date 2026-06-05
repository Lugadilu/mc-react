import HeroSection from '@/components/HeroSection';

export default function Hero() {
  return (
    <HeroSection
      title="Transforming Ideas Into Digital Reality"
      description="We build cutting-edge technology solutions that drive growth, enhance security, and future-proof your business in an ever-evolving digital landscape."
      primaryCta={{ label: 'Explore Services', to: '/services' }}
      secondaryCta={{ label: 'View Portfolio', to: '/portfolio' }}
    />
  );
}
