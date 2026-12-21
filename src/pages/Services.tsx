// src/pages/Services.tsx

import { Cloud, Shield, BarChart3, Code2, Lightbulb, Network, type IconComponent, Infrastructure, Drone } from '@/components/icons';
import PageHeader from '@/components/PageHeader';
import SectionHeader from '@/components/SectionHeader';
import ServiceCard from '@/components/ServiceCard';
import CTASection from '@/components/CTASection';
import { services } from '@/data/services';
import Seo from '@/components/Seo';

const iconMap: Record<string, IconComponent> = {
  Cloud, Shield, BarChart3, Code2, Lightbulb, Network, Infrastructure, Drone,
};

export default function Services() {
  return (
    <div>
      <Seo
        title="IT Services in Kenya"
        description="IT consulting, cybersecurity, software development, network and data centre infrastructure, and drone solutions for businesses in Kenya and East Africa."
        path="/services"
      />
      <PageHeader
        title="Our Services"
        subtitle="Comprehensive technology solutions tailored to your business needs."
      />

      <section className="section-padding bg-slate-50 dark:bg-navy-950">
        <div className="container-custom">
          <SectionHeader
            title="Expert IT Services for Modern Businesses"
            description="We deliver end-to-end technology services that help you innovate faster, operate more efficiently, and stay secure in a digital world."
          />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <ServiceCard key={service.id} service={service} icon={iconMap[service.iconName] || Cloud} />
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section-padding bg-white dark:bg-navy-900">
        <div className="container-custom">
          <SectionHeader
            label="How We Work"
            title="Our Proven Process"
            description="A battle-tested methodology that ensures consistent, high-quality delivery."
          />
          <div className="grid gap-8 md:grid-cols-4">
            {[
              { step: '01', title: 'Discovery', desc: 'Deep dive into your business, challenges, and objectives.' },
              { step: '02', title: 'Strategy', desc: 'Craft a tailored technology roadmap aligned with your goals.' },
              { step: '03', title: 'Implementation', desc: 'Agile development with transparent communication.' },
              { step: '04', title: 'Support', desc: 'Ongoing optimization, monitoring, and evolution.' },
            ].map(({ step, title, desc }) => (
              <div key={step} className="relative text-center">
                <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-accent text-2xl font-bold text-navy-900">
                  {step}
                </div>
                <h3 className="mb-2 text-xl font-bold text-navy-900 dark:text-white">{title}</h3>
                <p className="text-slate-600 dark:text-slate-300">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        title="Need a Custom Solution?"
        description="Every business is unique. Let's discuss how we can tailor our services to your specific challenges."
        primaryCta={{ label: 'Contact Us', to: '/contact' }}
      />
    </div>
  );
}






// import { Cloud, Shield, BarChart3, Code2, Lightbulb, Network, type LucideIcon } from 'lucide-react';
// import PageHeader from '@/components/PageHeader';
// import SectionHeader from '@/components/SectionHeader';
// import ServiceCard from '@/components/ServiceCard';
// import CTASection from '@/components/CTASection';
// import { services } from '@/data/services';
    

// const iconMap: Record<string, LucideIcon> = {
//   Cloud, Shield, BarChart3, Code2, Lightbulb, Network,
// };
// // const iconMap: Record<string, React.ElementType> = {
// //   Cloud, Shield, BarChart3, Code2, Lightbulb, Network,
// // };

// export default function Services() {
//   return (
//     <div>
//       <PageHeader
//         title="Our Services"
//         subtitle="Comprehensive technology solutions tailored to your business needs."
//       />

//       <section className="section-padding bg-slate-50 dark:bg-navy-950">
//         <div className="container-custom">
//           <SectionHeader
//             title="Expert IT Services for Modern Businesses"
//             description="We deliver end-to-end technology services that help you innovate faster, operate more efficiently, and stay secure in a digital world."
//           />
//           <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
//             {services.map((service) => (
//               <ServiceCard key={service.id} service={service} icon={iconMap[service.iconName] || Cloud} />
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Process */}
//       <section className="section-padding bg-white dark:bg-navy-900">
//         <div className="container-custom">
//           <SectionHeader
//             label="How We Work"
//             title="Our Proven Process"
//             description="A battle-tested methodology that ensures consistent, high-quality delivery."
//           />
//           <div className="grid gap-8 md:grid-cols-4">
//             {[
//               { step: '01', title: 'Discovery', desc: 'Deep dive into your business, challenges, and objectives.' },
//               { step: '02', title: 'Strategy', desc: 'Craft a tailored technology roadmap aligned with your goals.' },
//               { step: '03', title: 'Implementation', desc: 'Agile development with transparent communication.' },
//               { step: '04', title: 'Support', desc: 'Ongoing optimization, monitoring, and evolution.' },
//             ].map(({ step, title, desc }) => (
//               <div key={step} className="relative text-center">
//                 <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-accent text-2xl font-bold text-navy-900">
//                   {step}
//                 </div>
//                 <h3 className="mb-2 text-xl font-bold text-navy-900 dark:text-white">{title}</h3>
//                 <p className="text-slate-600 dark:text-slate-300">{desc}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       <CTASection
//         title="Need a Custom Solution?"
//         description="Every business is unique. Let's discuss how we can tailor our services to your specific challenges."
//         primaryCta={{ label: 'Contact Us', to: '/contact' }}
//       />
//     </div>
//   );
// }