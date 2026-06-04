import { useParams, Navigate, Link } from 'react-router-dom';
import { ArrowLeft, Clock, User, Calendar } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import { blogPosts } from '@/data/blog';

export default function BlogDetails() {
  const { slug } = useParams<{ slug: string }>();
  const post = blogPosts.find((p) => p.slug === slug);

  if (!post) return <Navigate to="/blog" replace />;

  const relatedPosts = blogPosts
    .filter((p) => p.category === post.category && p.id !== post.id)
    .slice(0, 3);

  return (
    <div>
      <PageHeader title={post.title} />

      <section className="section-padding bg-white dark:bg-navy-950">
        <div className="container-custom">
          <Link
            to="/blog"
            className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-accent"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Blog
          </Link>

          <div className="grid gap-12 lg:grid-cols-3">
            <article className="lg:col-span-2">
              <div className="mb-6 flex flex-wrap items-center gap-4 text-sm text-slate-500">
                <span className="rounded-full bg-accent/10 px-3 py-1 font-medium text-accent">{post.category}</span>
                <span className="flex items-center gap-1"><User className="h-4 w-4" /> {post.author}</span>
                <span className="flex items-center gap-1"><Calendar className="h-4 w-4" /> {post.date}</span>
                <span className="flex items-center gap-1"><Clock className="h-4 w-4" /> {post.readTime}</span>
              </div>

              <div className="mb-8 aspect-video overflow-hidden rounded-2xl bg-gradient-to-br from-navy-700 to-navy-800">
                <div className="flex h-full w-full items-center justify-center">
                  <span className="text-xl font-bold text-slate-600">{post.category} Article</span>
                </div>
              </div>

              <div className="prose dark:prose-invert max-w-none">
                <p className="text-lg leading-relaxed text-slate-700 dark:text-slate-300">{post.content}</p>
                <p className="mt-4 text-slate-700 dark:text-slate-300">
                  [This is a placeholder for the full article content. In a production environment, this would contain the complete rich text content of the blog post.]
                </p>
              </div>
            </article>

            {/* Sidebar */}
            <aside className="space-y-8">
              <div className="rounded-2xl bg-slate-50 p-6 dark:bg-navy-800">
                <h3 className="mb-4 text-lg font-bold text-navy-900 dark:text-white">Related Articles</h3>
                <div className="space-y-4">
                  {relatedPosts.length > 0 ? (
                    relatedPosts.map((p) => (
                      <Link
                        key={p.id}
                        to={`/blog/${p.slug}`}
                        className="group block"
                      >
                        <h4 className="font-medium text-navy-900 transition-colors group-hover:text-accent dark:text-white">
                          {p.title}
                        </h4>
                        <span className="text-xs text-slate-500">{p.date}</span>
                      </Link>
                    ))
                  ) : (
                    <p className="text-sm text-slate-500">No related articles found.</p>
                  )}
                </div>
              </div>

              <div className="rounded-2xl bg-accent p-6 text-navy-900">
                <h3 className="mb-2 text-lg font-bold">Subscribe</h3>
                <p className="mb-4 text-sm">Get notified when we publish new articles.</p>
                <Link
                  to="/contact"
                  className="block rounded-full bg-navy-900 px-6 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-navy-800"
                >
                  Subscribe Now
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}