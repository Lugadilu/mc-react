// src/components/PortfolioCard.tsx
import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { PortfolioItem } from '@/types/index';
import { getPortfolioImagePath } from '@/utils/portfolioImages';

interface PortfolioCardProps {
  item: PortfolioItem;
  index?: number;  // Add this line - make it optional with ?
}

export default function PortfolioCard({ item, index = 0 }: PortfolioCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true, amount: 0.2 }}
      whileHover={{ y: -5 }}
    >
      <Link
        to={`/portfolio/${item.slug}`}
        className="group relative overflow-hidden rounded-2xl bg-navy-800 transition-transform duration-300 hover:scale-[1.02] block"
      >
        <div className="relative aspect-[4/3] overflow-hidden bg-navy-700">
          <img
            src={getPortfolioImagePath(item.id, item.slug)}
            alt={item.title}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-navy-950/20 to-transparent" />
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-6 transition-all duration-300">
          <span className="mb-2 inline-block rounded-full bg-accent/90 px-3 py-1 text-xs font-medium text-navy-900 backdrop-blur-sm">
            {item.category}
          </span>
          <h3 className="text-lg font-bold text-white transition-transform duration-300 group-hover:translate-x-1">
            {item.title}
          </h3>
          <p className="mt-1 text-sm text-slate-200 line-clamp-2 opacity-0 transition-all duration-300 group-hover:opacity-100">
            {item.description}
          </p>
        </div>

        <div className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-accent/90 opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100 group-hover:scale-110">
          <ArrowUpRight className="h-5 w-5 text-navy-900" />
        </div>
      </Link>
    </motion.div>
  );
}


// import { useState } from 'react';
// import PageHeader from '@/components/PageHeader';
// import SectionHeader from '@/components/SectionHeader';
// import PortfolioCard from '@/components/PortfolioCard';
// import { portfolioItems } from '@/data/portfolio';

// const categories = ['All', ...Array.from(new Set(portfolioItems.map((i) => i.category)))];

// export default function Portfolio() {
//   const [activeCategory, setActiveCategory] = useState('All');

//   const filtered = activeCategory === 'All'
//     ? portfolioItems
//     : portfolioItems.filter((i) => i.category === activeCategory);

//   return (
//     <div>
//       <PageHeader title="Our Portfolio" subtitle="A showcase of our most impactful technology projects." />

//       <section className="section-padding bg-slate-50 dark:bg-navy-950">
//         <div className="container-custom">
//           <SectionHeader
//             title="Featured Case Studies"
//             description="Explore how we've helped organizations solve complex challenges and achieve digital transformation."
//           />

//           {/* Filter */}
//           <div className="mb-12 flex flex-wrap justify-center gap-3">
//             {categories.map((cat) => (
//               <button
//                 key={cat}
//                 onClick={() => setActiveCategory(cat)}
//                 className={`rounded-full px-6 py-2.5 text-sm font-medium transition-all ${
//                   activeCategory === cat
//                     ? 'bg-navy-900 text-white dark:bg-accent dark:text-navy-900'
//                     : 'bg-white text-slate-600 shadow-sm hover:text-accent dark:bg-navy-800 dark:text-slate-300'
//                 }`}
//               >
//                 {cat}
//               </button>
//             ))}
//           </div>

//           <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
//             {filtered.map((item) => (
//               <PortfolioCard key={item.id} item={item} />
//             ))}
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// }