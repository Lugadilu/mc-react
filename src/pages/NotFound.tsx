import { Link } from 'react-router-dom';
import { Home, AlertTriangle } from 'lucide-react';
import Seo from '@/components/Seo';

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-50 dark:bg-navy-950">
      <Seo
        title="Page Not Found"
        description="The page you are looking for does not exist."
        path="/404"
        noindex
      />
      <div className="text-center">
        <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-accent/10">
          <AlertTriangle className="h-12 w-12 text-accent" />
        </div>
        <h1 className="text-6xl font-bold text-navy-900 dark:text-white">404</h1>
        <p className="mt-4 text-xl text-slate-600 dark:text-slate-300">Page not found</p>
        <p className="mt-2 text-slate-500">The page you're looking for doesn't exist or has been moved.</p>
        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-8 py-3.5 text-sm font-semibold text-navy-900 transition-colors hover:bg-accent-hover"
        >
          <Home className="h-4 w-4" /> Back to Home
        </Link>
      </div>
    </div>
  );
}