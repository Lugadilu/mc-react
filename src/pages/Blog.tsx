import PageHeader from '@/components/PageHeader';
import SectionHeader from '@/components/SectionHeader';
import BlogCard from '@/components/BlogCard';
import { blogPosts } from '@/data/blog';

export default function Blog() {
  const [featured, ...posts] = blogPosts;

  return (
    <div>
      <PageHeader title="Blog" subtitle="Insights, tutorials, and thought leadership from our experts." />

      {/* Featured Post */}
      <section className="section-padding bg-white dark:bg-navy-950">
        <div className="container-custom">
          <BlogCard post={featured} featured />
        </div>
      </section>

      {/* All Posts */}
      <section className="section-padding bg-slate-50 dark:bg-navy-900">
        <div className="container-custom">
          <SectionHeader title="Latest Articles" />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}