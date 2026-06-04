import PageHeader from '@/components/PageHeader';
import SectionHeader from '@/components/SectionHeader';
import PricingCard from '@/components/PricingCard';
import { pricingPlans } from '@/data/pricing';

export default function Pricing() {
  return (
    <div>
      <PageHeader
        title="Pricing Plans"
        subtitle="Transparent pricing for every stage of your business growth."
      />

      <section className="section-padding bg-slate-50 dark:bg-navy-950">
        <div className="container-custom">
          <SectionHeader
            title="Choose Your Plan"
            description="Flexible engagement models designed to scale with your needs. All plans include our core commitment to excellence."
          />
          <div className="grid gap-8 md:grid-cols-3">
            {pricingPlans.map((plan) => (
              <PricingCard key={plan.id} plan={plan} />
            ))}
          </div>

          {/* FAQ Note */}
          <div className="mt-16 text-center">
            <p className="text-slate-600 dark:text-slate-300">
              Have questions about our pricing?{' '}
              <a href="/faq" className="font-semibold text-accent hover:text-accent-hover">Visit our FAQ</a>{' '}
              or <a href="/contact" className="font-semibold text-accent hover:text-accent-hover">contact us</a>.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}