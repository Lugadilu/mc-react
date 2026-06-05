import CTASection from '@/components/CTASection';

export default function CTABanner() {
  return (
    <CTASection
      title="Ready to Start Your Project?"
      description="Let's discuss how we can help transform your business with cutting-edge technology solutions."
      primaryCta={{ label: 'Get a Free Consultation', to: '/contact' }}
      secondaryCta={{ label: 'View Pricing', to: '/pricing' }}
    />
  );
}
