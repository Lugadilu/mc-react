import PageHeader from '@/components/PageHeader';
import SectionHeader from '@/components/SectionHeader';
import TeamCard from '@/components/TeamCard';
import { teamMembers } from '@/data/team';
import { Link } from 'react-router-dom';
import Seo from '@/components/Seo';

export default function Team() {
  return (
    <div>
      <Seo
        title="Our Team"
        description="Meet the engineers, consultants and security specialists behind Muglocana Technologies in Nairobi, Kenya."
        path="/team"
      />
      <PageHeader
        title="Our Team"
        subtitle="Meet the talented experts behind our innovative solutions."
      />

      <section className="section-padding bg-slate-50 dark:bg-navy-950">
        <div className="container-custom">
          <SectionHeader
            title="Leadership & Experts"
            description="A diverse team of engineers, designers, and strategists united by a passion for technology."
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {teamMembers.map((member) => (
              <TeamCard key={member.id} member={member} />
            ))}
          </div>
        </div>
      </section>

      {/* Join Team CTA */}
      <section className="bg-navy-900 py-20">
        <div className="container-custom text-center">
          <h2 className="text-3xl font-bold text-white">Want to Join Our Team?</h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-300">
            We're always looking for passionate individuals who want to make an impact in the world of technology.
          </p>
          <Link
            to="/careers"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-8 py-3.5 text-sm font-semibold text-navy-900 transition-colors hover:bg-accent-hover"
          >
            View Open Positions
          </Link>
        </div>
      </section>
    </div>
  );
}