import SectionHeader from '@/components/SectionHeader';
import PortfolioCard from '@/components/PortfolioCard';
import { portfolioItems } from '@/data/portfolio';

export default function PortfolioPreview() {
  return (
    <section className="section-padding bg-white dark:bg-navy-900">
      <div className="container-custom">
        <SectionHeader
          label="Portfolio"
          title="Recent Success Stories"
          description="Explore how we've helped organizations across industries achieve their technology goals."
          light={false}
        />
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {portfolioItems.slice(0, 6).map((item) => (
            <PortfolioCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}




// import SectionHeader from '@/components/SectionHeader';
// import PortfolioCard from '@/components/PortfolioCard';
// import { portfolioItems } from '@/data/portfolio';

// export default function PortfolioPreview() {
//   return (
//     <section className="section-padding bg-navy-900">
//       <div className="container-custom">
//         <SectionHeader
//           label="Portfolio"
//           title="Recent Success Stories"
//           description="Explore how we've helped organizations across industries achieve their technology goals."
//           light
//         />
//         <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
//           {portfolioItems.slice(0, 6).map((item) => (
//             <PortfolioCard key={item.id} item={item} />
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }
