// src/pages/Portfolio.tsx
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import PageHeader from '@/components/PageHeader';
import SectionHeader from '@/components/SectionHeader';
import PortfolioCard from '@/components/PortfolioCard';  // ← Import the CARD, not the page
import { portfolioItems } from '@/data/portfolio';
import Seo from '@/components/Seo';

const categories = ['All', ...Array.from(new Set(portfolioItems.map((i) => i.category)))];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = activeCategory === 'All'
    ? portfolioItems
    : portfolioItems.filter((i) => i.category === activeCategory);

  return (
    <div>
      <Seo
        title="Portfolio & Case Studies"
        description="Case studies of IT infrastructure, security assessments, web platforms and helpdesk systems Muglocana Technologies has delivered for clients in Kenya."
        path="/portfolio"
      />
      <PageHeader title="Our Portfolio" subtitle="A showcase of our most impactful technology projects." />

      <section className="section-padding bg-slate-50 dark:bg-navy-950">
        <div className="container-custom">
          <SectionHeader
            title="Featured Case Studies"
            description="Explore how we've helped organizations solve complex challenges and achieve digital transformation."
          />

          {/* Filter Buttons */}
          <motion.div 
            className="mb-12 flex flex-wrap justify-center gap-3"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            {categories.map((cat) => (
              <motion.button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`rounded-full px-6 py-2.5 text-sm font-medium transition-all ${
                  activeCategory === cat
                    ? 'bg-navy-900 text-white dark:bg-accent dark:text-navy-900'
                    : 'bg-white text-slate-600 shadow-sm hover:text-accent dark:bg-navy-800 dark:text-slate-300'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {cat}
              </motion.button>
            ))}
          </motion.div>

          {/* Portfolio Cards Grid */}
          <AnimatePresence mode="wait">
            <motion.div 
              key={activeCategory}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
            >
              {filtered.map((item, index) => (
                <PortfolioCard key={item.id} item={item} index={index} />
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
}


