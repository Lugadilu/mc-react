import { useEffect, useState, useCallback, useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Button from './Button';
import { responsiveImage, HERO_WIDTHS } from '@/utils/responsiveImage';

interface HeroSectionProps {
  title?: string;
  description?: string;
  primaryCta?: { label: string; to: string };
  secondaryCta?: { label: string; to: string };
}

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
  const [isTransitioning, setIsTransitioning] = useState(false);
  // Only the first slide's image loads up front; slides 2 and 3 load after the page has finished loading
  const [loadOtherSlides, setLoadOtherSlides] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (document.readyState === 'complete') {
      setLoadOtherSlides(true);
      return;
    }
    const onLoad = () => setLoadOtherSlides(true);
    window.addEventListener('load', onLoad, { once: true });
    return () => window.removeEventListener('load', onLoad);
  }, []);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const slides = [...defaultSlides];
  if (props.title) {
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
      if (isTransitioning || index === activeSlide) return;
      setIsTransitioning(true);
      setActiveSlide(index);
      setTimeout(() => setIsTransitioning(false), 1200);
    },
    [activeSlide, isTransitioning]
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
    timerRef.current = setInterval(nextSlide, 6000);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [nextSlide, slides.length]);

  // Reset timer on manual navigation
  const handleManualNav = (index: number) => {
    if (timerRef.current) clearInterval(timerRef.current);
    goToSlide(index);
    timerRef.current = setInterval(nextSlide, 6000);
  };

  // Staggered text entrance animation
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
        }, i * 150 + 300);
      });
    });
  }, [activeSlide]);

  const slide = slides[activeSlide];

  return (
    <section className="relative w-full min-h-screen flex flex-col overflow-hidden">
      {/* Background images with smooth crossfade + Ken Burns zoom */}
      {slides.map((s, i) => {
        const isActive = i === activeSlide;
        return (
          <div
            key={i}
            className="absolute inset-0"
            style={{
              opacity: isActive ? 1 : 0,
              transform: isActive ? 'scale(1)' : 'scale(1.08)',
              transition: 'opacity 1.2s cubic-bezier(0.4, 0, 0.2, 1), transform 8s cubic-bezier(0.25, 0.1, 0.25, 1)',
              zIndex: isActive ? 1 : 0,
            }}
          >
            {(i === 0 || loadOtherSlides) && (
            <img
              {...responsiveImage(s.image, HERO_WIDTHS)}
              sizes="100vw"
              alt=""
              fetchPriority={i === 0 ? 'high' : 'low'}
              decoding="async"
              className="w-full h-full object-cover"
              style={{
                filter: isActive ? 'brightness(1)' : 'brightness(0.7)',
                transition: 'filter 1.2s cubic-bezier(0.4, 0, 0.2, 1)',
              }}
            />
            )}
            <div
              className="absolute inset-0"
              style={{
                background: 'linear-gradient(to bottom, rgba(15, 23, 42, 0.3) 0%, rgba(15, 23, 42, 0.5) 50%, rgba(15, 23, 42, 0.75) 100%)',
                opacity: isActive ? 1 : 0,
                transition: 'opacity 1.2s ease',
              }}
            />
          </div>
        );
      })}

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
              className="w-[52px] h-[52px] rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white hover:bg-accent hover:text-white transition-all duration-300 shadow-lg border border-white/10"
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={nextSlide}
              className="w-[52px] h-[52px] rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center text-white hover:bg-accent hover:text-white transition-all duration-300 shadow-lg border border-white/10"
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
                      onClick={() => handleManualNav(i)}
                      className={`transition-all duration-500 rounded-full ${
                        i === activeSlide
                          ? 'bg-accent w-8 h-2'
                          : 'bg-white/20 w-2 h-2 hover:bg-white/50'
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
//     image: '/droneh.jpg',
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
//           {/* Reduced overlay opacity from /80 to /60 for brighter background */}
//           <div className="absolute inset-0 bg-navy-900/60" />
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


