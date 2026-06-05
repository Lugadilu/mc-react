import Hero from '@/sections/Hero';
import StatsCounter from '@/sections/StatsCounter';
import ServicesGrid from '@/sections/ServicesGrid';
import WhyUs from '@/sections/WhyUs';
import PortfolioPreview from '@/sections/PortfolioPreview';
import partnerLogos from '@/sections/PartnerLogos';
import Testimonials from '@/sections/Testimonials';
import CTABanner from '@/sections/CTABanner';
import PartnerLogos from '@/sections/PartnerLogos';

export default function Home() {
  return (
    <div>
      <Hero />
      <StatsCounter />
      <ServicesGrid />
      <WhyUs />
      <PortfolioPreview />
      
      <Testimonials />
      <PartnerLogos />
      <CTABanner />
    </div>
  );
}






// import { Link } from 'react-router-dom';
// import { Cloud, Shield, BarChart3, Code2, Lightbulb, Network, ArrowRight, Play, Pause } from 'lucide-react';
// import type { LucideIcon } from 'lucide-react';
// import { useState, useRef } from 'react';
// import HeroSection from '@/components/HeroSection';
// import SectionHeader from '@/components/SectionHeader';
// import ServiceCard from '@/components/ServiceCard';
// import PortfolioCard from '@/components/PortfolioCard';
// import TestimonialCard from '@/components/TestimonialCard';
// import Counter from '@/components/Counter';
// import CTASection from '@/components/CTASection';
// import { services } from '@/data/services';
// import { portfolioItems } from '@/data/portfolio';
// import { testimonials } from '@/data/testimonials';

// const iconMap: Record<string, LucideIcon> = {
//   Cloud, Shield, BarChart3, Code2, Lightbulb, Network,
// };

// export default function Home() {
//   const [isVideoPlaying, setIsVideoPlaying] = useState(true);
//   const videoRef = useRef<HTMLVideoElement>(null);

//   const toggleVideoPlay = () => {
//     if (videoRef.current) {
//       if (isVideoPlaying) {
//         videoRef.current.pause();
//       } else {
//         videoRef.current.play();
//       }
//       setIsVideoPlaying(!isVideoPlaying);
//     }
//   };

//   return (
//     <div>
//       {/* Hero */}
//       <HeroSection
//         title="Transforming Ideas Into Digital Reality"
//         description="We build cutting-edge technology solutions that drive growth, enhance security, and future-proof your business in an ever-evolving digital landscape."
//         primaryCta={{ label: 'Explore Services', to: '/services' }}
//         secondaryCta={{ label: 'View Portfolio', to: '/portfolio' }}
//       />

//       {/* Stats Counter Section */}
//       <section className="border-y border-slate-100 bg-white py-12 dark:border-navy-800 dark:bg-navy-950">
//         <div className="container-custom">
//           <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
//             {[
//               { value: 250, suffix: '+', label: 'Projects Delivered' },
//               { value: 50, suffix: '+', label: 'IT Experts' },
//               { value: 15, suffix: '+', label: 'Years Experience' },
//               { value: 98, suffix: '%', label: 'Client Satisfaction' },
//             ].map((stat) => (
//               <div key={stat.label} className="text-center">
//                 <div className="text-3xl font-bold text-navy-900 dark:text-white md:text-4xl">
//                   <Counter end={stat.value} suffix={stat.suffix} />
//                 </div>
//                 <div className="mt-1 text-sm text-slate-500">{stat.label}</div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Services Preview */}
//       <section className="section-padding bg-slate-50 dark:bg-navy-900">
//         <div className="container-custom">
//           <SectionHeader
//             label="Our Services"
//             title="Solutions That Drive Business Forward"
//             description="From cloud infrastructure to cybersecurity, we offer comprehensive IT services tailored to your unique challenges."
//           />
//           <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
//             {services.map((service) => (
//               <ServiceCard key={service.id} service={service} icon={iconMap[service.iconName] || Cloud} />
//             ))}
//           </div>
//           <div className="mt-12 text-center">
//             <Link
//               to="/services"
//               className="inline-flex items-center gap-2 rounded-full bg-navy-900 px-8 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-navy-800 dark:bg-white dark:text-navy-900 dark:hover:bg-slate-100"
//             >
//               View All Services <ArrowRight className="h-4 w-4" />
//             </Link>
//           </div>
//         </div>
//       </section>

//       {/* About / Why Us */}
//       <section className="section-padding bg-white dark:bg-navy-950">
//         <div className="container-custom">
//           <div className="grid items-center gap-12 lg:grid-cols-2">
//             <div className="relative">
//               <div className="aspect-square overflow-hidden rounded-3xl bg-gradient-to-br from-navy-800 to-navy-900">
//                 <video
//                   ref={videoRef}
//                   src="/board.mp4"
//                   className="h-full w-full object-cover"
//                   autoPlay
//                   loop
//                   muted={false}
//                   playsInline
//                 />
//                 {/* Video overlay with play/pause button */}
//                 <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 transition-opacity hover:opacity-100">
//                   <button
//                     onClick={toggleVideoPlay}
//                     className="rounded-full bg-white/90 p-4 text-navy-900 transition-transform hover:scale-110"
//                     aria-label={isVideoPlaying ? 'Pause video' : 'Play video'}
//                   >
//                     {isVideoPlaying ? (
//                       <Pause className="h-8 w-8" />
//                     ) : (
//                       <Play className="h-8 w-8" />
//                     )}
//                   </button>
//                 </div>
//               </div>
//               <div className="absolute -bottom-6 -right-6 rounded-2xl bg-accent p-6 shadow-xl">
//                 <div className="text-3xl font-bold text-navy-900">8+</div>
//                 <div className="text-sm font-medium text-navy-800">Years of Excellence</div>
//               </div>
//             </div>
//             <div>
//               <span className="mb-4 inline-block rounded-full bg-accent/10 px-4 py-1.5 text-sm font-semibold text-accent">
//                 Why Choose Us
//               </span>
//               <h2 className="text-3xl font-bold text-navy-900 dark:text-white md:text-4xl">
//                 Trusted Technology Partner for Global Enterprises
//               </h2>
//               <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">
//                  We don't just build technology, we build lasting partnerships. Our proven methodology combines deep technical expertise with strategic business insight to deliver solutions that drive real, measurable growth.
//               </p>
//               <div className="mt-8 grid gap-4 sm:grid-cols-2">
//                 {[
//                   'Certified Expert Team',
//                   'Agile Methodology',
//                   '24/7 Support',
//                   'Scalable Solutions',
//                 ].map((item) => (
//                   <div key={item} className="flex items-center gap-3">
//                     <div className="flex h-6 w-6 items-center justify-center rounded-full bg-accent/20">
//                       <span className="text-xs font-bold text-accent">✓</span>
//                     </div>
//                     <span className="font-medium text-navy-900 dark:text-white">{item}</span>
//                   </div>
//                 ))}
//               </div>
//               <div className="mt-8">
//                 <Link
//                   to="/about"
//                   className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-accent-hover"
//                 >
//                   Learn More About Us <ArrowRight className="h-4 w-4" />
//                 </Link>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Portfolio Preview */}
//       <section className="section-padding bg-navy-900">
//         <div className="container-custom">
//           <SectionHeader
//             label="Portfolio"
//             title="Recent Success Stories"
//             description="Explore how we've helped organizations across industries achieve their technology goals."
//             light
//           />
//           <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
//             {portfolioItems.slice(0, 6).map((item) => (
//               <PortfolioCard key={item.id} item={item} />
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Testimonials */}
//       <section className="section-padding bg-slate-50 dark:bg-navy-900">
//         <div className="container-custom">
//           <SectionHeader
//             label="Testimonials"
//             title="What Our Clients Say"
//             description="Don't just take our word for it—hear from the organizations we've partnered with."
//           />
//           <div className="grid gap-6 md:grid-cols-2">
//             {testimonials.map((t) => (
//               <TestimonialCard key={t.id} testimonial={t} />
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* CTA */}
//       <CTASection
//         title="Ready to Start Your Project?"
//         description="Let's discuss how we can help transform your business with cutting-edge technology solutions."
//         primaryCta={{ label: 'Get a Free Consultation', to: '/contact' }}
//         secondaryCta={{ label: 'View Pricing', to: '/pricing' }}
//       />
//     </div>
//   );
// }




