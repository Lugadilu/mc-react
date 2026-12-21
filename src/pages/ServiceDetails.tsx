// src/pages/ServiceDetail.tsx

import { useParams, Navigate, Link } from 'react-router-dom';
import { Check, ArrowLeft } from 'lucide-react';
import { Cloud, Shield, BarChart3, Code2, Lightbulb, Network, Infrastructure, Drone, type IconComponent } from '@/components/icons';
import PageHeader from '@/components/PageHeader';
import { services } from '@/data/services';
import Seo from '@/components/Seo';

const iconMap: Record<string, IconComponent> = {
  Cloud, Shield, BarChart3, Code2, Lightbulb, Network, Infrastructure, Drone,
};

export default function ServiceDetail() {
  const { slug } = useParams<{ slug: string }>();
  const service = services.find((s) => s.slug === slug);

  if (!service) return <Navigate to="/services" replace />;

  const Icon = iconMap[service.iconName] || Cloud;

  return (
    <div>
      <Seo
        title={`${service.title} in Kenya`}
        description={service.description}
        path={`/services/${service.slug}`}
      />
      <PageHeader title={service.title} />
      <section className="section-padding bg-white dark:bg-navy-950">
        <div className="container-custom">
          <Link to="/services" className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-accent">
            <ArrowLeft className="h-4 w-4" /> Back to Services
          </Link>
          <div className="grid gap-12 lg:grid-cols-3">
            <div className="lg:col-span-2">
              <div className="mb-8 flex h-20 w-20 items-center justify-center rounded-2xl bg-accent/10 text-accent">
                <Icon className="h-10 w-10" />
              </div>
              <h2 className="text-3xl font-bold text-navy-900 dark:text-white">{service.title}</h2>
              <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">{service.description}</p>
              <div className="mt-10">
                <h3 className="mb-6 text-xl font-bold text-navy-900 dark:text-white">What We Offer</h3>
                <div className="grid gap-4 sm:grid-cols-2">
                  {service.features.map((feature) => (
                    <div key={feature} className="flex items-start gap-3 rounded-xl bg-slate-50 p-4 dark:bg-navy-800">
                      <Check className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                      <span className="text-slate-700 dark:text-slate-300">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="mt-10 rounded-2xl bg-navy-900 p-8 text-white">
                <h3 className="text-xl font-bold">Why Choose Our {service.title}?</h3>
                <p className="mt-2 text-slate-300">
                  Our team brings certified expertise and years of hands-on experience. We don't just implement solutions—we ensure they align with your long-term business strategy and deliver measurable ROI.
                </p>
              </div>
            </div>
            <div className="space-y-6">
              <div className="rounded-2xl bg-slate-50 p-6 dark:bg-navy-800">
                <h3 className="mb-4 text-lg font-bold text-navy-900 dark:text-white">Other Services</h3>
                <div className="space-y-3">
                  {services.filter((s) => s.id !== service.id).map((s) => {
                    const SIcon = iconMap[s.iconName] || Cloud;
                    return (
                      <Link key={s.id} to={`/services/${s.slug}`} className="flex items-center gap-3 rounded-lg p-3 transition-colors hover:bg-white dark:hover:bg-navy-700">
                        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent">
                          <SIcon className="h-5 w-5" />
                        </div>
                        <span className="font-medium text-navy-900 dark:text-white">{s.title}</span>
                      </Link>
                    );
                  })}
                </div>
              </div>
              <div className="rounded-2xl bg-accent p-6 text-navy-900">
                <h3 className="mb-2 text-lg font-bold">Ready to get started?</h3>
                <p className="mb-4 text-sm">Schedule a free consultation to discuss your {service.title.toLowerCase()} needs.</p>
                <Link to="/contact" className="block rounded-full bg-navy-900 px-6 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-navy-800">
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}





// import { useParams, Navigate, Link } from 'react-router-dom';
// import { Check, ArrowLeft, Cloud, Shield, BarChart3, Code2, Lightbulb, Network } from 'lucide-react';
// import PageHeader from '@/components/PageHeader';
// import { services } from '@/data/services';

// const iconMap: Record<string, React.ElementType> = {
//   Cloud, Shield, BarChart3, Code2, Lightbulb, Network,
// };

// export default function ServiceDetails() {
//   const { slug } = useParams<{ slug: string }>();
//   const service = services.find((s) => s.slug === slug);

//   if (!service) return <Navigate to="/services" replace />;

//   const Icon = iconMap[service.iconName] || Cloud;

//   return (
//     <div>
//       <PageHeader title={service.title} />

//       <section className="section-padding bg-white dark:bg-navy-950">
//         <div className="container-custom">
//           <Link
//             to="/services"
//             className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-accent"
//           >
//             <ArrowLeft className="h-4 w-4" /> Back to Services
//           </Link>

//           <div className="grid gap-12 lg:grid-cols-3">
//             {/* Main Content */}
//             <div className="lg:col-span-2">
//               <div className="mb-8 flex h-20 w-20 items-center justify-center rounded-2xl bg-accent/10 text-accent">
//                 <Icon className="h-10 w-10" />
//               </div>
//               <h2 className="text-3xl font-bold text-navy-900 dark:text-white">{service.title}</h2>
//               <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">{service.description}</p>

//               <div className="mt-10">
//                 <h3 className="mb-6 text-xl font-bold text-navy-900 dark:text-white">What We Offer</h3>
//                 <div className="grid gap-4 sm:grid-cols-2">
//                   {service.features.map((feature) => (
//                     <div
//                       key={feature}
//                       className="flex items-start gap-3 rounded-xl bg-slate-50 p-4 dark:bg-navy-800"
//                     >
//                       <Check className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
//                       <span className="text-slate-700 dark:text-slate-300">{feature}</span>
//                     </div>
//                   ))}
//                 </div>
//               </div>

//               <div className="mt-10 rounded-2xl bg-navy-900 p-8 text-white">
//                 <h3 className="text-xl font-bold">Why Choose Our {service.title}?</h3>
//                 <p className="mt-2 text-slate-300">
//                   Our team brings certified expertise and years of hands-on experience. We don't just implement solutions—we ensure they align with your long-term business strategy and deliver measurable ROI.
//                 </p>
//               </div>
//             </div>

//             {/* Sidebar */}
//             <div className="space-y-6">
//               <div className="rounded-2xl bg-slate-50 p-6 dark:bg-navy-800">
//                 <h3 className="mb-4 text-lg font-bold text-navy-900 dark:text-white">Other Services</h3>
//                 <div className="space-y-3">
//                   {services
//                     .filter((s) => s.id !== service.id)
//                     .map((s) => (
//                       <Link
//                         key={s.id}
//                         to={`/services/${s.slug}`}
//                         className="flex items-center gap-3 rounded-lg p-3 transition-colors hover:bg-white dark:hover:bg-navy-700"
//                       >
//                         <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent">
//                           {(() => {
//                             const SIcon = iconMap[s.iconName] || Cloud;
//                             return <SIcon className="h-5 w-5" />;
//                           })()}
//                         </div>
//                         <span className="font-medium text-navy-900 dark:text-white">{s.title}</span>
//                       </Link>
//                     ))}
//                 </div>
//               </div>

//               <div className="rounded-2xl bg-accent p-6 text-navy-900">
//                 <h3 className="mb-2 text-lg font-bold">Ready to get started?</h3>
//                 <p className="mb-4 text-sm">Schedule a free consultation to discuss your {service.title.toLowerCase()} needs.</p>
//                 <Link
//                   to="/contact"
//                   className="block rounded-full bg-navy-900 px-6 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-navy-800"
//                 >
//                   Contact Us
//                 </Link>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// }