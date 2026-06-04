import { useEffect, useState, useCallback, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Button from './Button';

// Define props interface
interface HeroSectionProps {
  title?: string;
  description?: string;
  primaryCta?: { label: string; to: string };
  secondaryCta?: { label: string; to: string };
}

// Default slides (your existing ones)
const defaultSlides = [
  {
    title: 'Enterprise-Grade Hardware & Systems Solutions for East Africa',
    description: 'From high-performance workstations to computers and networking equipment, get the latest technology at competitive prices',
    primaryCta: { label: 'Discover More', to: '/solutions' },
    secondaryCta: { label: 'Contact Us', to: '/contact' },
    image: '/codingh.jpg', 
  },
  {
    title: 'Licensed Software & Digital Transformation',
    description: 'Deploy enterprise software, cloud solutions, and custom applications to streamline operations',
    primaryCta: { label: 'Our Services', to: '/services' },
    secondaryCta: { label: 'Contact Us', to: '/contact' },
    image: '/cyberh.jpg',
  },
  {
    title: 'Fortify Your Digital Assets',
    description: 'Proactive threat detection, penetration testing, application security, and compliance management to keep your business safe',
    primaryCta: { label: 'Meet Our Team', to: '/about' },
    secondaryCta: { label: 'Get in Touch', to: '/contact' },
    image: '/droneh.jpg',
  },
];

const stats = [
  { value: '250+', label: 'Projects' },
  { value: '50+', label: 'Experts' },
  { value: '15+', label: 'Years' },
  { value: '98%', label: 'Satisfaction' },
];

export default function HeroSection(props: HeroSectionProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [transitioning, setTransitioning] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  // Always use default slides, but override the first slide with props if provided
  const slides = [...defaultSlides];
  if (props.title) {
    // Override the first slide with props data
    slides[0] = {
      ...slides[0],
      title: props.title,
      description: props.description || slides[0].description,
      primaryCta: props.primaryCta || slides[0].primaryCta,
      secondaryCta: props.secondaryCta || slides[0].secondaryCta,
    };
  }

  const goToSlide = useCallback(
    (index: number) => {
      if (transitioning || index === activeSlide) return;
      setTransitioning(true);
      setActiveSlide(index);
      setTimeout(() => setTransitioning(false), 800);
    },
    [activeSlide, transitioning]
  );

  const nextSlide = useCallback(() => {
    goToSlide((activeSlide + 1) % slides.length);
  }, [activeSlide, goToSlide, slides.length]);

  const prevSlide = useCallback(() => {
    goToSlide((activeSlide - 1 + slides.length) % slides.length);
  }, [activeSlide, goToSlide, slides.length]);

  // Auto-play every 6 seconds
  useEffect(() => {
    if (slides.length <= 1) return;
    const timer = setInterval(nextSlide, 6000);
    return () => clearInterval(timer);
  }, [nextSlide, slides.length]);

  // Staggered entrance animation when slide changes
  useEffect(() => {
    if (!contentRef.current) return;
    const elements = contentRef.current.querySelectorAll<HTMLDivElement>('.hero-animate');

    elements.forEach((el) => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(30px)';
      el.style.transition = 'none';
    });

    requestAnimationFrame(() => {
      elements.forEach((el, i) => {
        setTimeout(() => {
          el.style.transition = 'opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)';
          el.style.opacity = '1';
          el.style.transform = 'translateY(0)';
        }, i * 150 + 100);
      });
    });
  }, [activeSlide]);

  const slide = slides[activeSlide];

  return (
    <section className="relative w-full min-h-screen flex flex-col overflow-hidden">
      {/* Background images */}
      {slides.map((s, i) => (
        <div
          key={i}
          className="absolute inset-0 transition-opacity duration-[800ms]"
          style={{
            opacity: i === activeSlide ? 1 : 0,
            zIndex: i === activeSlide ? 1 : 0,
          }}
        >
          <img src={s.image} alt="" className="w-full h-full object-cover" />
          {/* Reduced overlay opacity from /80 to /60 for brighter background */}
          <div className="absolute inset-0 bg-navy-900/60" />
        </div>
      ))}

      {/* Decorative blur orbs */}
      <div className="absolute inset-0 overflow-hidden z-[2] pointer-events-none">
        <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-accent/5 blur-3xl" />
        <div className="absolute top-1/2 -left-24 h-72 w-72 rounded-full bg-blue-500/5 blur-3xl" />
      </div>

      {/* Content */}
      <div
        ref={contentRef}
        className="relative z-[4] flex flex-col justify-center flex-1 min-h-screen pt-32 pb-20 lg:pt-48 lg:pb-32"
      >
        <div className="container-custom w-full">
          <div className="max-w-3xl">
            <h1
              key={`title-${activeSlide}`}
              className="hero-animate text-4xl font-bold leading-tight text-white md:text-5xl lg:text-6xl xl:text-7xl"
            >
              {slide.title}
            </h1>

            <p
              key={`desc-${activeSlide}`}
              className="hero-animate mt-6 text-lg leading-relaxed text-slate-300 md:text-xl"
            >
              {slide.description}
            </p>

            {/* CTAs */}
            <div className="hero-animate mt-10 flex flex-wrap gap-4">
              {slide.primaryCta && (
                <Button to={slide.primaryCta.to} size="lg">
                  {slide.primaryCta.label}
                </Button>
              )}
              {slide.secondaryCta && (
                <Button
                  to={slide.secondaryCta.to}
                  variant="outline"
                  size="lg"
                  className="border-slate-600 text-white hover:border-accent hover:text-accent"
                >
                  {slide.secondaryCta.label}
                </Button>
              )}
            </div>
          </div>
        </div>

        {/* Side arrows (desktop) */}
        {slides.length > 1 && (
          <div className="absolute right-6 lg:right-12 top-1/2 -translate-y-1/2 z-[5] hidden lg:flex flex-col gap-3">
            <button
              onClick={prevSlide}
              className="w-[52px] h-[52px] rounded-full bg-white flex items-center justify-center text-navy-900 hover:bg-accent hover:text-white transition-colors shadow-lg"
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={nextSlide}
              className="w-[52px] h-[52px] rounded-full bg-white flex items-center justify-center text-navy-900 hover:bg-accent hover:text-white transition-colors shadow-lg"
              aria-label="Next slide"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        )}

        {/* Bottom stats bar + dot indicators */}
        <div className="relative z-[4] border-t border-white/10 bg-navy-900/40 backdrop-blur-sm mt-auto">
          <div className="container-custom">
            <div className="flex flex-col sm:flex-row items-stretch">
              {stats.map((stat, i) => (
                <div
                  key={stat.label}
                  className={`flex-1 py-6 px-6 ${i !== 0 ? 'border-t sm:border-t-0 sm:border-l border-white/10' : ''}`}
                >
                  <div className="text-2xl font-bold text-accent md:text-3xl">
                    {stat.value}
                  </div>
                  <div className="mt-1 text-sm text-slate-400 uppercase tracking-wider">
                    {stat.label}
                  </div>
                </div>
              ))}

              {/* Dot indicators */}
              {slides.length > 1 && (
                <div className="flex items-center justify-center gap-2 py-6 px-6 border-t sm:border-t-0 sm:border-l border-white/10">
                  {slides.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => goToSlide(i)}
                      className={`transition-all duration-300 rounded-full ${
                        i === activeSlide
                          ? 'bg-accent w-8 h-2'
                          : 'bg-white/30 w-2 h-2 hover:bg-white/60'
                      }`}
                      aria-label={`Go to slide ${i + 1}`}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}




// import { useEffect, useState, useCallback, useRef } from 'react';
// import { ChevronLeft, ChevronRight } from 'lucide-react';
// import Button from './Button';

// // Define props interface
// interface HeroSectionProps {
//   title?: string;
//   description?: string;
//   primaryCta?: { label: string; to: string };
//   secondaryCta?: { label: string; to: string };
// }

// // Default slides (your existing ones)
// const defaultSlides = [
//   {
//     title: 'Enterprise-Grade Hardware & Systems Solutions for East Africa',
//     description: 'From high-performance workstations to computers and networking equipment, get the latest technology at competitive prices',
//     primaryCta: { label: 'Discover More', to: '/solutions' },
//     secondaryCta: { label: 'Contact Us', to: '/contact' },
//     image: '/codingh.jpg', 
//   },
//   {
//     title: 'Licensed Software & Digital Transformation',
//     description: 'Deploy enterprise software, cloud solutions, and custom applications to streamline operations',
//     primaryCta: { label: 'Our Services', to: '/services' },
//     secondaryCta: { label: 'Contact Us', to: '/contact' },
//     image: '/cyberh.jpg',
//   },
//   {
//     title: 'Fortify Your Digital Assets',
//     description: 'Proactive threat detection, penetration testing, application security, and compliance management to keep your business safe',
//     primaryCta: { label: 'Meet Our Team', to: '/about' },
//     secondaryCta: { label: 'Get in Touch', to: '/contact' },
//     image: '/dro',
//   },
// ];

// const stats = [
//   { value: '250+', label: 'Projects' },
//   { value: '50+', label: 'Experts' },
//   { value: '15+', label: 'Years' },
//   { value: '98%', label: 'Satisfaction' },
// ];

// export default function HeroSection(props: HeroSectionProps) {
//   const [activeSlide, setActiveSlide] = useState(0);
//   const [transitioning, setTransitioning] = useState(false);
//   const contentRef = useRef<HTMLDivElement>(null);

//   // Always use default slides, but override the first slide with props if provided
//   const slides = [...defaultSlides];
//   if (props.title) {
//     // Override the first slide with props data
//     slides[0] = {
//       ...slides[0],
//       title: props.title,
//       description: props.description || slides[0].description,
//       primaryCta: props.primaryCta || slides[0].primaryCta,
//       secondaryCta: props.secondaryCta || slides[0].secondaryCta,
//     };
//   }

//   const goToSlide = useCallback(
//     (index: number) => {
//       if (transitioning || index === activeSlide) return;
//       setTransitioning(true);
//       setActiveSlide(index);
//       setTimeout(() => setTransitioning(false), 800);
//     },
//     [activeSlide, transitioning]
//   );

//   const nextSlide = useCallback(() => {
//     goToSlide((activeSlide + 1) % slides.length);
//   }, [activeSlide, goToSlide, slides.length]);

//   const prevSlide = useCallback(() => {
//     goToSlide((activeSlide - 1 + slides.length) % slides.length);
//   }, [activeSlide, goToSlide, slides.length]);

//   // Auto-play every 6 seconds
//   useEffect(() => {
//     if (slides.length <= 1) return;
//     const timer = setInterval(nextSlide, 6000);
//     return () => clearInterval(timer);
//   }, [nextSlide, slides.length]);

//   // Staggered entrance animation when slide changes
//   useEffect(() => {
//     if (!contentRef.current) return;
//     const elements = contentRef.current.querySelectorAll<HTMLDivElement>('.hero-animate');

//     elements.forEach((el) => {
//       el.style.opacity = '0';
//       el.style.transform = 'translateY(30px)';
//       el.style.transition = 'none';
//     });

//     requestAnimationFrame(() => {
//       elements.forEach((el, i) => {
//         setTimeout(() => {
//           el.style.transition = 'opacity 0.8s cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s cubic-bezier(0.16, 1, 0.3, 1)';
//           el.style.opacity = '1';
//           el.style.transform = 'translateY(0)';
//         }, i * 150 + 100);
//       });
//     });
//   }, [activeSlide]);

//   const slide = slides[activeSlide];

//   return (
//     <section className="relative w-full min-h-screen flex flex-col overflow-hidden">
//       {/* Background images */}
//       {slides.map((s, i) => (
//         <div
//           key={i}
//           className="absolute inset-0 transition-opacity duration-[800ms]"
//           style={{
//             opacity: i === activeSlide ? 1 : 0,
//             zIndex: i === activeSlide ? 1 : 0,
//           }}
//         >
//           <img src={s.image} alt="" className="w-full h-full object-cover" />
//           <div className="absolute inset-0 bg-navy-900/80" />
//         </div>
//       ))}

//       {/* Decorative blur orbs */}
//       <div className="absolute inset-0 overflow-hidden z-[2] pointer-events-none">
//         <div className="absolute -top-24 -right-24 h-96 w-96 rounded-full bg-accent/5 blur-3xl" />
//         <div className="absolute top-1/2 -left-24 h-72 w-72 rounded-full bg-blue-500/5 blur-3xl" />
//       </div>

//       {/* Content */}
//       <div
//         ref={contentRef}
//         className="relative z-[4] flex flex-col justify-center flex-1 min-h-screen pt-32 pb-20 lg:pt-48 lg:pb-32"
//       >
//         <div className="container-custom w-full">
//           <div className="max-w-3xl">
//             <h1
//               key={`title-${activeSlide}`}
//               className="hero-animate text-4xl font-bold leading-tight text-white md:text-5xl lg:text-6xl xl:text-7xl"
//             >
//               {slide.title}
//             </h1>

//             <p
//               key={`desc-${activeSlide}`}
//               className="hero-animate mt-6 text-lg leading-relaxed text-slate-300 md:text-xl"
//             >
//               {slide.description}
//             </p>

//             {/* CTAs */}
//             <div className="hero-animate mt-10 flex flex-wrap gap-4">
//               {slide.primaryCta && (
//                 <Button to={slide.primaryCta.to} size="lg">
//                   {slide.primaryCta.label}
//                 </Button>
//               )}
//               {slide.secondaryCta && (
//                 <Button
//                   to={slide.secondaryCta.to}
//                   variant="outline"
//                   size="lg"
//                   className="border-slate-600 text-white hover:border-accent hover:text-accent"
//                 >
//                   {slide.secondaryCta.label}
//                 </Button>
//               )}
//             </div>
//           </div>
//         </div>

//         {/* Side arrows (desktop) */}
//         {slides.length > 1 && (
//           <div className="absolute right-6 lg:right-12 top-1/2 -translate-y-1/2 z-[5] hidden lg:flex flex-col gap-3">
//             <button
//               onClick={prevSlide}
//               className="w-[52px] h-[52px] rounded-full bg-white flex items-center justify-center text-navy-900 hover:bg-accent hover:text-white transition-colors shadow-lg"
//               aria-label="Previous slide"
//             >
//               <ChevronLeft className="w-5 h-5" />
//             </button>
//             <button
//               onClick={nextSlide}
//               className="w-[52px] h-[52px] rounded-full bg-white flex items-center justify-center text-navy-900 hover:bg-accent hover:text-white transition-colors shadow-lg"
//               aria-label="Next slide"
//             >
//               <ChevronRight className="w-5 h-5" />
//             </button>
//           </div>
//         )}

//         {/* Bottom stats bar + dot indicators */}
//         <div className="relative z-[4] border-t border-white/10 bg-navy-900/40 backdrop-blur-sm mt-auto">
//           <div className="container-custom">
//             <div className="flex flex-col sm:flex-row items-stretch">
//               {stats.map((stat, i) => (
//                 <div
//                   key={stat.label}
//                   className={`flex-1 py-6 px-6 ${i !== 0 ? 'border-t sm:border-t-0 sm:border-l border-white/10' : ''}`}
//                 >
//                   <div className="text-2xl font-bold text-accent md:text-3xl">
//                     {stat.value}
//                   </div>
//                   <div className="mt-1 text-sm text-slate-400 uppercase tracking-wider">
//                     {stat.label}
//                   </div>
//                 </div>
//               ))}

//               {/* Dot indicators */}
//               {slides.length > 1 && (
//                 <div className="flex items-center justify-center gap-2 py-6 px-6 border-t sm:border-t-0 sm:border-l border-white/10">
//                   {slides.map((_, i) => (
//                     <button
//                       key={i}
//                       onClick={() => goToSlide(i)}
//                       className={`transition-all duration-300 rounded-full ${
//                         i === activeSlide
//                           ? 'bg-accent w-8 h-2'
//                           : 'bg-white/30 w-2 h-2 hover:bg-white/60'
//                       }`}
//                       aria-label={`Go to slide ${i + 1}`}
//                     />
//                   ))}
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }


