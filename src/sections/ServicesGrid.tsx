// src/components/ServicesGrid.tsx (or wherever this file lives)

import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Cloud, Shield, BarChart3, Code2, Lightbulb, Network, type IconComponent, Infrastructure, Drone } from '@/components/icons';
import SectionHeader from '@/components/SectionHeader';
import ServiceCard from '@/components/ServiceCard';
import { services } from '@/data/services';

const iconMap: Record<string, IconComponent> = {
  Cloud, Shield, BarChart3, Code2, Lightbulb, Network, Infrastructure, Drone,
};

export default function ServicesGrid() {
  return (
    <section className="section-padding bg-slate-50 dark:bg-navy-900">
      <div className="container-custom">
        <SectionHeader
          label="Our Services"
          title="Solutions That Drive Business Forward"
          description="From cloud infrastructure to cybersecurity, we offer comprehensive IT services tailored to your unique challenges."
        />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} icon={iconMap[service.iconName] || Cloud} />
          ))}
        </div>
        <div className="mt-12 text-center">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 rounded-full bg-navy-900 px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-navy-800 dark:bg-white dark:text-navy-900 dark:hover:bg-slate-100"
          >
            View All Services <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}



// import { Link } from 'react-router-dom';
// import { Cloud, Shield, BarChart3, Code2, Lightbulb, Network, ArrowRight } from 'lucide-react';
// import type { LucideIcon } from 'lucide-react';
// import SectionHeader from '@/components/SectionHeader';
// import ServiceCard from '@/components/ServiceCard';
// import { services } from '@/data/services';

// const iconMap: Record<string, LucideIcon> = {
//   Cloud, Shield, BarChart3, Code2, Lightbulb, Network,
// };

// export default function ServicesGrid() {
//   return (
//     <section className="section-padding bg-slate-50 dark:bg-navy-900">
//       <div className="container-custom">
//         <SectionHeader
//           label="Our Services"
//           title="Solutions That Drive Business Forward"
//           description="From cloud infrastructure to cybersecurity, we offer comprehensive IT services tailored to your unique challenges."
//         />
//         <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
//           {services.map((service) => (
//             <ServiceCard key={service.id} service={service} icon={iconMap[service.iconName] || Cloud} />
//           ))}
//         </div>
//         <div className="mt-12 text-center">
//           <Link
//             to="/services"
//             className="inline-flex items-center gap-2 rounded-full bg-navy-900 px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-navy-800 dark:bg-white dark:text-navy-900 dark:hover:bg-slate-100"
//           >
//             View All Services <ArrowRight className="h-4 w-4" />
//           </Link>
//         </div>
//       </div>
//     </section>
//   );
// }
