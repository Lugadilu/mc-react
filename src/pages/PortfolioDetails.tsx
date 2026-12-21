import { useParams, Navigate, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, User, Tag } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import { portfolioItems } from '@/data/portfolio';
import { responsiveImage, CARD_WIDTHS } from '@/utils/responsiveImage';
import Seo from '@/components/Seo';

// Add the same image mapping function
const getImagePath = (id: string, slug: string): string => {
  const imageMap: Record<string, string> = {
    '1': '/portfolio/e-commerce.jpg',
    '2': '/portfolio/pentest.jpg',
    '3': '/portfolio/infrastructure.jpg',
    '4': '/portfolio/tickets.jpg',
  };
  
  return imageMap[id] || `/portfolio/${slug}.jpg`;
};

export default function PortfolioDetails() {
  const { slug } = useParams<{ slug: string }>();
  const item = portfolioItems.find((p) => p.slug === slug);

  if (!item) return <Navigate to="/portfolio" replace />;

  return (
    <div>
      <Seo
        title={item.title}
        description={item.description}
        path={`/portfolio/${item.slug}`}
        image={responsiveImage(getImagePath(item.id, item.slug), CARD_WIDTHS).src}
      />
      <PageHeader title={item.title} />

      <section className="section-padding bg-white dark:bg-navy-950">
        <div className="container-custom">
          <Link
            to="/portfolio"
            className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-accent"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Portfolio
          </Link>

          <div className="grid gap-12 lg:grid-cols-3">
            <div className="lg:col-span-2">
              {/* Main Image - Reduced size with better constraints */}
              <div className="mb-8 overflow-hidden rounded-2xl shadow-lg">
                <img
                  {...responsiveImage(getImagePath(item.id, item.slug), CARD_WIDTHS)}
                  sizes="(min-width: 1024px) 66vw, 100vw"
                  alt={item.title}
                  width={1600}
                  height={1067}
                  decoding="async"
                  className="h-auto max-h-[400px] w-full object-cover object-center"
                  loading="lazy"
                />
              </div>

              <div className="prose dark:prose-invert max-w-none">
                <h2 className="text-2xl font-bold text-navy-900 dark:text-white">Project Overview</h2>
                <p className="mt-4 text-slate-600 dark:text-slate-300">{item.description}</p>

                <h3 className="mt-8 text-xl font-bold text-navy-900 dark:text-white">The Challenge</h3>
                <p className="mt-2 text-slate-600 dark:text-slate-300">{item.challenge}</p>

                <h3 className="mt-8 text-xl font-bold text-navy-900 dark:text-white">Our Solution</h3>
                <p className="mt-2 whitespace-pre-wrap text-slate-600 dark:text-slate-300">{item.solution}</p>

                <h3 className="mt-8 text-xl font-bold text-navy-900 dark:text-white">Results</h3>
                <p className="mt-2 whitespace-pre-wrap text-slate-600 dark:text-slate-300">{item.results}</p>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <div className="rounded-2xl bg-slate-50 p-6 dark:bg-navy-800">
                <h3 className="mb-4 text-lg font-bold text-navy-900 dark:text-white">Project Details</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <User className="h-5 w-5 text-accent" />
                    <div>
                      <div className="text-xs text-slate-500">Client</div>
                      <div className="font-medium text-navy-900 dark:text-white">{item.client}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Calendar className="h-5 w-5 text-accent" />
                    <div>
                      <div className="text-xs text-slate-500">Date</div>
                      <div className="font-medium text-navy-900 dark:text-white">{item.date}</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Tag className="mt-0.5 h-5 w-5 text-accent" />
                    <div>
                      <div className="text-xs text-slate-500">Technologies</div>
                      <div className="mt-1 flex flex-wrap gap-2">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full bg-navy-800 px-3 py-1 text-xs text-slate-300 dark:bg-navy-700"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl bg-accent p-6 text-navy-900">
                <h3 className="mb-2 text-lg font-bold">Have a similar project?</h3>
                <p className="mb-4 text-sm">Let's discuss how we can help you achieve similar results.</p>
                <Link
                  to="/contact"
                  className="block rounded-full bg-navy-900 px-6 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-navy-800"
                >
                  Start a Project
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}





