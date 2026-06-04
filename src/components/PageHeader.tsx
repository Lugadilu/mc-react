import { Link, useLocation } from 'react-router-dom';
import { ChevronRight, Home } from 'lucide-react';

export default function PageHeader({ title, subtitle }: { title: string; subtitle?: string }) {
  const location = useLocation();
  const paths = location.pathname.split('/').filter(Boolean);

  return (
    <section className="bg-navy-900 pt-32 pb-16">
      <div className="container-custom">
        <div className="flex flex-col items-center text-center">
          {/* Breadcrumbs */}
          <nav className="mb-6 flex items-center gap-2 text-sm text-slate-400">
            <Link to="/" className="flex items-center gap-1 hover:text-accent">
              <Home className="h-4 w-4" />
            </Link>
            {paths.map((path, i) => (
              <span key={i} className="flex items-center gap-2">
                <ChevronRight className="h-4 w-4" />
                <span className={i === paths.length - 1 ? 'text-accent capitalize' : 'capitalize'}>
                  {path.replace(/-/g, ' ')}
                </span>
              </span>
            ))}
          </nav>
          
          <h1 className="text-4xl font-bold text-white md:text-5xl">{title}</h1>
          {subtitle && <p className="mt-4 max-w-2xl text-lg text-slate-300">{subtitle}</p>}
        </div>
      </div>
    </section>
  );
}