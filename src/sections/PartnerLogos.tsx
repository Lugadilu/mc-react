import { motion, useMotionValue, useAnimationFrame } from 'motion/react';
import { useRef, useState } from 'react';
import { partnerLogos } from '@/data/partnerLogos';

function GoldBar() {
  return <div className="h-2.5 sm:h-3 w-full bg-golden" aria-hidden="true" />;
}

export default function PartnerLogos() {
  const [isPaused, setIsPaused] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  
  useAnimationFrame((t, delta) => {
    if (!isPaused) {
      let move = x.get() - 50 * (delta / 1000);
      if (containerRef.current) {
        const contentWidth = containerRef.current.scrollWidth / 2;
        if (move <= -contentWidth) {
          move = 0;
        }
        x.set(move);
      }
    }
  });

  return (
    <motion.section 
      className="bg-white"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true, amount: 0.2 }}
    >
      <GoldBar />

      <div className="container-custom px-6 sm:px-10 py-14 sm:py-20 lg:py-24">
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <h2 className="text-center text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#EE6A35] tracking-tight mb-12 sm:mb-16 lg:mb-20">
            Some of Our Partners
          </h2>
        </motion.div>

        {/* Marquee Scrolling Logos */}
        <div 
          className="relative overflow-hidden"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-16 bg-gradient-to-r from-white to-transparent" />
          <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-16 bg-gradient-to-l from-white to-transparent" />
          
          {/* Fixed: Use motion.div instead of regular div with style={{ x }} */}
          <motion.div 
            ref={containerRef} 
            className="flex gap-8 sm:gap-12 whitespace-nowrap"
            style={{ x }}
          >
            {[...partnerLogos, ...partnerLogos].map((partner, idx) => (
              <motion.div
                key={`${partner.name}-${idx}`}
                className="flex items-center justify-center w-[130px] sm:w-[150px] lg:w-[170px] min-h-[64px] sm:min-h-[72px] flex-shrink-0"
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.2 }}
              >
                <img
                  src={partner.logo}
                  alt={partner.name}
                  title={partner.name}
                  draggable="false"
                  className="max-h-12 sm:max-h-14 lg:max-h-16 w-full max-w-full object-contain"
                  loading="lazy"
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>

      <GoldBar />
    </motion.section>
  );
}



// import { motion } from 'motion/react';
// import { partnerLogos } from '@/data/partnerLogos';

// function GoldBar() {
//   return <div className="h-2.5 sm:h-3 w-full bg-golden" aria-hidden="true" />;
// }

// export default function PartnerLogos() {
//   return (
//     <motion.section 
//       className="bg-white"
//       initial={{ opacity: 0 }}
//       whileInView={{ opacity: 1 }}
//       transition={{ duration: 0.6 }}
//       viewport={{ once: true, amount: 0.2 }}
//     >
//       <GoldBar />

//       <div className="container-custom px-6 sm:px-10 py-14 sm:py-20 lg:py-24">
//         <motion.div
//           initial={{ y: 30, opacity: 0 }}
//           whileInView={{ y: 0, opacity: 1 }}
//           transition={{ duration: 0.5 }}
//           viewport={{ once: true }}
//         >
//           <h2 className="text-center text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#EE6A35] tracking-tight mb-12 sm:mb-16 lg:mb-20">
//             Some of Our Partners
//           </h2>
//         </motion.div>

//         {/* Marquee Scrolling Logos */}
//         <div className="relative overflow-hidden">
//           {/* Fade effect overlays */}
//           <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-16 bg-gradient-to-r from-white to-transparent" />
//           <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-16 bg-gradient-to-l from-white to-transparent" />
          
//           {/* Animated Marquee Track */}
//           <motion.div
//             className="flex gap-8 sm:gap-12 whitespace-nowrap"
//             animate={{ x: [0, -1920] }}
//             transition={{
//               duration: 25,
//               repeat: Infinity,
//               ease: "linear",
//               repeatType: "loop"
//             }}
//             whileHover={{ animationPlayState: "paused" }}
//             onMouseEnter={(e) => {
//               const target = e.currentTarget;
//               target.style.animationPlayState = 'paused';
//             }}
//             onMouseLeave={(e) => {
//               const target = e.currentTarget;
//               target.style.animationPlayState = 'running';
//             }}
//           >
//             {/* Double the logos for seamless loop */}
//             {[...partnerLogos, ...partnerLogos].map((partner, idx) => (
//               <motion.div
//                 key={`${partner.name}-${idx}`}
//                 className="flex items-center justify-center w-[130px] sm:w-[150px] lg:w-[170px] min-h-[64px] sm:min-h-[72px] flex-shrink-0"
//                 whileHover={{ scale: 1.1 }}
//                 transition={{ duration: 0.2 }}
//               >
//                 <img
//                   src={partner.logo}
//                   alt={partner.name}
//                   title={partner.name}
//                   draggable="false"
//                   //className="max-h-12 sm:max-h-14 lg:max-h-16 w-full max-w-full object-contain grayscale transition-all duration-300 hover:grayscale-0"
//                   className="max-h-12 sm:max-h-14 lg:max-h-16 w-full max-w-full object-contain brightness-90 transition-all duration-300 hover:brightness-100"
//                   loading="lazy"
//                 />
//               </motion.div>
//             ))}
//           </motion.div>
//         </div>
//       </div>

//       <GoldBar />
//     </motion.section>
//   );
// }




