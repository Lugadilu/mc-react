import { useState } from 'react';
import PageHeader from '@/components/PageHeader';
import SectionHeader from '@/components/SectionHeader';
import PortfolioCard from '@/components/PortfolioCard';
import { portfolioItems } from '@/data/portfolio';

const categories = ['All', ...Array.from(new Set(portfolioItems.map((i) => i.category)))];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = activeCategory === 'All'
    ? portfolioItems
    : portfolioItems.filter((i) => i.category === activeCategory);

  return (
    <div>
      <PageHeader title="Our Portfolio" subtitle="A showcase of our most impactful technology projects." />

      <section className="section-padding bg-slate-50 dark:bg-navy-950">
        <div className="container-custom">
          <SectionHeader
            title="Featured Case Studies"
            description="Explore how we've helped organizations solve complex challenges and achieve digital transformation."
          />

          {/* Filter */}
          <div className="mb-12 flex flex-wrap justify-center gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full px-6 py-2.5 text-sm font-medium transition-all ${
                  activeCategory === cat
                    ? 'bg-navy-900 text-white dark:bg-accent dark:text-navy-900'
                    : 'bg-white text-slate-600 shadow-sm hover:text-accent dark:bg-navy-800 dark:text-slate-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item) => (
              <PortfolioCard key={item.id} item={item} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}