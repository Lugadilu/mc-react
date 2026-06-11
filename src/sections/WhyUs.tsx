import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export default function WhyUs() {
  return (
    <section className="section-padding bg-white dark:bg-navy-950">
      <div className="container-custom">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div className="relative">
            <div className="aspect-square overflow-hidden rounded-3xl bg-gradient-to-br from-navy-800 to-navy-900">
              <video
                className="h-full w-full object-cover"
                autoPlay
                loop
                muted
                playsInline
              >
                <source src="/avatar_no_logo.webm" type="video/webm" />
                <source src="/avatar_no_logo.mp4" type="video/mp4" />
              </video>
            </div>
            <div className="absolute -bottom-6 -right-6 rounded-2xl bg-accent p-6 shadow-xl">
              <div className="text-3xl font-bold text-navy-900">8+</div>
              <div className="text-sm font-medium text-navy-800">Years of Excellence</div>
            </div>
          </div>

          <div>
            <span className="mb-4 inline-block rounded-full bg-accent/10 px-4 py-1.5 text-sm font-semibold text-accent">
              Why Choose Us
            </span>
            <h2 className="text-3xl font-bold text-navy-900 dark:text-white md:text-4xl">
              Trusted Technology Partner for Global Enterprises
            </h2>
            <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">
              We don't just build technology, we build lasting partnerships. Our proven methodology
              combines deep technical expertise with strategic business insight to deliver solutions
              that drive real, measurable growth.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                'Certified Expert Team',
                'Agile Methodology',
                '24/7 Support',
                'Scalable Solutions',
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-accent/20">
                    <span className="text-xs font-bold text-accent">✓</span>
                  </div>
                  <span className="font-medium text-navy-900 dark:text-white">{item}</span>
                </div>
              ))}
            </div>
            <div className="mt-8">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-accent-hover"
              >
                Learn More About Us <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}











// import { Link } from 'react-router-dom';
// import { ArrowRight, Play, Pause } from 'lucide-react';
// import { useState, useRef } from 'react';

// export default function WhyUs() {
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
//     <section className="section-padding bg-white dark:bg-navy-950">
//       <div className="container-custom">
//         <div className="grid items-center gap-12 lg:grid-cols-2">
//           <div className="relative">
//             <div className="aspect-square overflow-hidden rounded-3xl bg-gradient-to-br from-navy-800 to-navy-900">
//               <video
//                 ref={videoRef}
//                 src="/board.mp4"
//                 className="h-full w-full object-cover"
//                 autoPlay
//                 loop
//                 muted={false}
//                 playsInline
//               />
//               <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 transition-opacity hover:opacity-100">
//                 <button
//                   onClick={toggleVideoPlay}
//                   className="rounded-full bg-white/90 p-4 text-navy-900 transition-transform hover:scale-110"
//                   aria-label={isVideoPlaying ? 'Pause video' : 'Play video'}
//                 >
//                   {isVideoPlaying ? <Pause className="h-8 w-8" /> : <Play className="h-8 w-8" />}
//                 </button>
//               </div>
//             </div>
//             <div className="absolute -bottom-6 -right-6 rounded-2xl bg-accent p-6 shadow-xl">
//               <div className="text-3xl font-bold text-navy-900">8+</div>
//               <div className="text-sm font-medium text-navy-800">Years of Excellence</div>
//             </div>
//           </div>

//           <div>
//             <span className="mb-4 inline-block rounded-full bg-accent/10 px-4 py-1.5 text-sm font-semibold text-accent">
//               Why Choose Us
//             </span>
//             <h2 className="text-3xl font-bold text-navy-900 dark:text-white md:text-4xl">
//               Trusted Technology Partner for Global Enterprises
//             </h2>
//             <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">
//               We don't just build technology, we build lasting partnerships. Our proven methodology
//               combines deep technical expertise with strategic business insight to deliver solutions
//               that drive real, measurable growth.
//             </p>
//             <div className="mt-8 grid gap-4 sm:grid-cols-2">
//               {[
//                 'Certified Expert Team',
//                 'Agile Methodology',
//                 '24/7 Support',
//                 'Scalable Solutions',
//               ].map((item) => (
//                 <div key={item} className="flex items-center gap-3">
//                   <div className="flex h-6 w-6 items-center justify-center rounded-full bg-accent/20">
//                     <span className="text-xs font-bold text-accent">✓</span>
//                   </div>
//                   <span className="font-medium text-navy-900 dark:text-white">{item}</span>
//                 </div>
//               ))}
//             </div>
//             <div className="mt-8">
//               <Link
//                 to="/about"
//                 className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:text-accent-hover"
//               >
//                 Learn More About Us <ArrowRight className="h-4 w-4" />
//               </Link>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }
