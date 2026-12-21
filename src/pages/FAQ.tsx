import PageHeader from '@/components/PageHeader';
import SectionHeader from '@/components/SectionHeader';
import FAQItem from '@/components/FAQItem';
import { faqItems } from '@/data/faq';
import Seo from '@/components/Seo';

export default function FAQ() {
  return (
    <div>
      <Seo
        title="Frequently Asked Questions"
        description="Answers to common questions about Muglocana Technologies' IT services, project process, support and pricing."
        path="/faq"
      />
      <PageHeader
        title="Frequently Asked Questions"
        subtitle="Find answers to common questions about our services and process."
      />

      <section className="section-padding bg-slate-50 dark:bg-navy-950">
        <div className="container-custom max-w-3xl">
          <SectionHeader
            title="Common Questions"
            description="Everything you need to know before starting your project with us."
          />
          <div className="space-y-4">
            {faqItems.map((item) => (
              <FAQItem key={item.id} item={item} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}