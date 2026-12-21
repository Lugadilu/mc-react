import { Link } from 'react-router-dom';
import { Clock, ArrowRight, User } from 'lucide-react';
import type { BlogPost } from '@/types/index';
import { responsiveImage, CARD_WIDTHS } from '@/utils/responsiveImage';

interface BlogCardProps {
  post: BlogPost;
  featured?: boolean;
}

export default function BlogCard({ post, featured = false }: BlogCardProps) {
  // Generate dummy image path - replace with your actual images
  const getImagePath = () => {
    // You can map specific images to specific posts
    const imageMap: Record<string, string> = {
      // Add your actual image paths here when ready
      '1': '/blog/cloud.jpg',
      '2': '/blog/cybersec.jpg',
      '3': '/blog/kubernetes2.jpg',
      '4': '/blog/ai.jpg',
      '5': '/blog/dotnet.jpg',
      '6': '/blog/engineering.jpg',
    };
    
    // Use mapped image or fallback to category-based image
    return imageMap[post.id] || `/blog/${post.category.toLowerCase().replace(/\s+/g, '-')}.jpg`;
  };

  if (featured) {
    return (
      <Link
        to={`/blog/${post.slug}`}
        className="group grid gap-8 lg:grid-cols-2"
      >
        {/* Featured Image Container */}
        <div className="aspect-video overflow-hidden rounded-2xl bg-gradient-to-br from-navy-700 to-navy-800">
          <img
            {...responsiveImage(getImagePath(), CARD_WIDTHS)}
            sizes="(min-width: 1024px) 50vw, 100vw"
            alt={post.title}
            width={960}
            height={540}
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        </div>
        <div className="flex flex-col justify-center">
          <div className="mb-3 flex items-center gap-4 text-sm text-slate-500">
            <span className="rounded-full bg-accent/10 px-3 py-1 font-medium text-accent">{post.category}</span>
            <span className="flex items-center gap-1"><Clock className="h-4 w-4" /> {post.readTime}</span>
          </div>
          <h3 className="text-2xl font-bold text-navy-900 transition-colors group-hover:text-accent dark:text-white">
            {post.title}
          </h3>
          <p className="mt-3 text-slate-600 dark:text-slate-300">{post.excerpt}</p>
          <div className="mt-4 flex items-center gap-2 text-sm font-medium text-accent">
            <User className="h-4 w-4" /> {post.author}
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link
      to={`/blog/${post.slug}`}
      className="group flex flex-col rounded-2xl bg-white shadow-sm transition-all hover:-translate-y-1 hover:shadow-md dark:bg-navy-800"
    >
      {/* Regular Card Image */}
      <div className="aspect-video overflow-hidden rounded-t-2xl bg-gradient-to-br from-navy-700 to-navy-800">
        <img
          {...responsiveImage(getImagePath(), CARD_WIDTHS)}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          alt={post.title}
          width={960}
          height={540}
          decoding="async"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
      </div>
      <div className="flex flex-grow flex-col p-6">
        <div className="mb-3 flex items-center gap-3 text-xs text-slate-500">
          <span className="font-medium text-accent">{post.category}</span>
          <span>•</span>
          <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {post.readTime}</span>
        </div>
        <h3 className="mb-3 text-lg font-bold text-navy-900 transition-colors group-hover:text-accent dark:text-white">
          {post.title}
        </h3>
        <p className="mb-4 flex-grow text-sm text-slate-600 dark:text-slate-300">{post.excerpt}</p>
        <div className="flex items-center justify-between border-t border-slate-100 pt-4 dark:border-navy-700">
          <span className="text-xs text-slate-500">{post.date}</span>
          <span className="flex items-center gap-1 text-sm font-semibold text-accent">
            Read <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </span>
        </div>
      </div>
    </Link>
  );
}


