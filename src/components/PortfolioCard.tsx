import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { PortfolioItem } from '@/types/index';
import { getPortfolioImagePath } from '@/utils/portfolioImages';

interface PortfolioCardProps {
  item: PortfolioItem;
}

export default function PortfolioCard({ item }: PortfolioCardProps) {
  return (
    <Link
      to={`/portfolio/${item.slug}`}
      className="group relative overflow-hidden rounded-2xl bg-navy-800 transition-transform duration-300 hover:scale-[1.02]"
    >
      {/* Image Container */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={getPortfolioImagePath(item.id, item.slug)}
          alt={item.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="eager"
        />
        
        {/* Gradient Overlay on Image */}
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-navy-950/20 to-transparent" />
      </div>

      {/* Content - Always visible but slides up on hover */}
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

      {/* Corner Icon - Appears on hover */}
      <div className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-accent/90 opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100 group-hover:scale-110">
        <ArrowUpRight className="h-5 w-5 text-navy-900" />
      </div>
    </Link>
  );
}





// import { Link } from 'react-router-dom';
// import { ArrowUpRight } from 'lucide-react';
// import type { PortfolioItem } from '@/types/index';

// interface PortfolioCardProps {
//   item: PortfolioItem;
// }

// export default function PortfolioCard({ item }: PortfolioCardProps) {
//   // Generate image path based on item id or slug
//   const getImagePath = () => {
//     // You can customize this logic based on your naming convention
//     const imageMap: Record<string, string> = {
//       '1': '/portfolio/e-commerce.jpg',
//       '2': '/portfolio/pentest.jpg',
//       '3': '/portfolio/infrastructure.jpg',
//       '4': '/portfolio/tickets.jpg',
//     };
    
//     return imageMap[item.id] || `/portfolio/${item.slug}.jpg`;
//   };

//   return (
//     <Link
//       to={`/portfolio/${item.slug}`}
//       className="group relative overflow-hidden rounded-2xl bg-navy-800 transition-transform duration-300 hover:scale-[1.02]"
//     >
//       {/* Image Container */}
//       <div className="relative aspect-[4/3] overflow-hidden">
//         <img
//           src={getImagePath()}
//           alt={item.title}
//           className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
//           loading="lazy"
//         />
        
//         {/* Gradient Overlay on Image */}
//         <div className="absolute inset-0 bg-gradient-to-t from-navy-950/80 via-navy-950/20 to-transparent" />
//       </div>

//       {/* Content - Always visible but slides up on hover */}
//       <div className="absolute bottom-0 left-0 right-0 p-6 transition-all duration-300">
//         <span className="mb-2 inline-block rounded-full bg-accent/90 px-3 py-1 text-xs font-medium text-navy-900 backdrop-blur-sm">
//           {item.category}
//         </span>
//         <h3 className="text-lg font-bold text-white transition-transform duration-300 group-hover:translate-x-1">
//           {item.title}
//         </h3>
//         <p className="mt-1 text-sm text-slate-200 line-clamp-2 opacity-0 transition-all duration-300 group-hover:opacity-100">
//           {item.description}
//         </p>
//       </div>

//       {/* Corner Icon - Appears on hover */}
//       <div className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-accent/90 opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100 group-hover:scale-110">
//         <ArrowUpRight className="h-5 w-5 text-navy-900" />
//       </div>
//     </Link>
//   );
// }





