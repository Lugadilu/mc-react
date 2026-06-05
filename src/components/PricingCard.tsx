// src/components/PortfolioCard.tsx (updated)
import { motion } from "motion/react";
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { PortfolioItem } from '@/types/index';
import { getPortfolioImagePath } from '@/utils/portfolioImages';

interface PortfolioCardProps {
  item: PortfolioItem;
  index?: number; // for staggered animations
}

export default function PortfolioCard({ item, index = 0 }: PortfolioCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true, amount: 0.2 }}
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




// import { Check } from 'lucide-react';
// import Button from './Button';
// //import type { PricingPlan } from '@/types';
// import type { PricingPlan } from '@/types/index';

// interface PricingCardProps {
//   plan: PricingPlan;
// }

// export default function PricingCard({ plan }: PricingCardProps) {
//   return (
//     <div
//       className={`relative rounded-2xl p-8 ${
//         plan.highlighted
//           ? 'bg-navy-900 text-white shadow-xl ring-2 ring-accent'
//           : 'bg-white shadow-sm dark:bg-navy-800'
//       }`}
//     >
//       {plan.highlighted && (
//         <span className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-accent px-4 py-1 text-xs font-bold text-navy-900">
//           Most Popular
//         </span>
//       )}

//       <h3 className={`text-lg font-semibold ${plan.highlighted ? 'text-white' : 'text-navy-900 dark:text-white'}`}>
//         {plan.name}
//       </h3>
//       <p className={`mt-2 text-sm ${plan.highlighted ? 'text-slate-300' : 'text-slate-500 dark:text-slate-400'}`}>
//         {plan.description}
//       </p>

//       <div className="my-6">
//         <span className={`text-4xl font-bold ${plan.highlighted ? 'text-white' : 'text-navy-900 dark:text-white'}`}>
//           {plan.price}
//         </span>
//         <span className={plan.highlighted ? 'text-slate-400' : 'text-slate-500'}>{plan.period}</span>
//       </div>

//       <ul className="mb-8 space-y-3">
//         {plan.features.map((feature) => (
//           <li key={feature} className="flex items-start gap-3 text-sm">
//             <Check className={`mt-0.5 h-5 w-5 shrink-0 ${plan.highlighted ? 'text-accent' : 'text-green-500'}`} />
//             <span className={plan.highlighted ? 'text-slate-300' : 'text-slate-600 dark:text-slate-300'}>{feature}</span>
//           </li>
//         ))}
//       </ul>

//       <Button
//         to="/contact"
//         variant={plan.highlighted ? 'primary' : 'outline'}
//         className="w-full"
//       >
//         Get Started
//       </Button>
//     </div>
//   );
// }