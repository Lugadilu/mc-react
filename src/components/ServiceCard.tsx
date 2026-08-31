import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import type { IconComponent } from '@/components/icons';
import type { Service } from '@/types/index';

interface ServiceCardProps {
  service: Service;
  icon: IconComponent;
  variant?: 'default' | 'compact';
}

export default function ServiceCard({ service, icon: Icon, variant = 'default' }: ServiceCardProps) {
  if (variant === 'compact') {
    return (
      <Link
        to={`/services/${service.slug}`}
        className="group flex items-start gap-4 rounded-2xl bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md dark:bg-navy-800"
      >
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-navy-900">
          <Icon className="h-6 w-6" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-navy-900 dark:text-white">{service.title}</h3>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300 line-clamp-2">{service.description}</p>
        </div>
      </Link>
    );
  }

  return (
    <div className="group rounded-2xl bg-white p-8 shadow-sm transition-all hover:-translate-y-2 hover:shadow-xl dark:bg-navy-800">
      <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-navy-900">
        <Icon className="h-8 w-8" />
      </div>
      <h3 className="mb-3 text-xl font-bold text-navy-900 dark:text-white">{service.title}</h3>
      <p className="mb-6 text-slate-600 dark:text-slate-300">{service.description}</p>
      <ul className="mb-6 space-y-2">
        {service.features.slice(0, 3).map((feature) => (
          <li key={feature} className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            {feature}
          </li>
        ))}
      </ul>
      <Link
        to={`/services/${service.slug}`}
        className="inline-flex items-center gap-2 text-sm font-semibold text-accent transition-colors hover:text-accent-hover"
      >
        Learn More <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </Link>
    </div>
  );
}




// import { Link } from 'react-router-dom';
// import { ArrowRight, type LucideIcon } from 'lucide-react';
// //import type { Service } from '@/types';
// import type { Service } from '@/types/index';

// interface ServiceCardProps {
//   service: Service;
//   icon: LucideIcon;
//   variant?: 'default' | 'compact';
// }

// export default function ServiceCard({ service, icon: Icon, variant = 'default' }: ServiceCardProps) {
//   if (variant === 'compact') {
//     return (
//       <Link
//         to={`/services/${service.slug}`}
//         className="group flex items-start gap-4 rounded-2xl bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md dark:bg-navy-800"
//       >
//         <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-navy-900">
//           <Icon className="h-6 w-6" />
//         </div>
//         <div>
//           <h3 className="text-lg font-bold text-navy-900 dark:text-white">{service.title}</h3>
//           <p className="mt-1 text-sm text-slate-600 dark:text-slate-300 line-clamp-2">{service.description}</p>
//         </div>
//       </Link>
//     );
//   }

//   return (
//     <div className="group rounded-2xl bg-white p-8 shadow-sm transition-all hover:-translate-y-2 hover:shadow-xl dark:bg-navy-800">
//       <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-accent/10 text-accent transition-colors group-hover:bg-accent group-hover:text-navy-900">
//         <Icon className="h-8 w-8" />
//       </div>
//       <h3 className="mb-3 text-xl font-bold text-navy-900 dark:text-white">{service.title}</h3>
//       <p className="mb-6 text-slate-600 dark:text-slate-300">{service.description}</p>
//       <ul className="mb-6 space-y-2">
//         {service.features.slice(0, 3).map((feature) => (
//           <li key={feature} className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
//             <span className="h-1.5 w-1.5 rounded-full bg-accent" />
//             {feature}
//           </li>
//         ))}
//       </ul>
//       <Link
//         to={`/services/${service.slug}`}
//         className="inline-flex items-center gap-2 text-sm font-semibold text-accent transition-colors hover:text-accent-hover"
//       >
//         Learn More <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
//       </Link>
//     </div>
//   );
// }