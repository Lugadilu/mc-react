import { MapPin, Briefcase, Clock, ArrowRight } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import SectionHeader from '@/components/SectionHeader';
import { jobListings } from '@/data/careers';
import Seo from '@/components/Seo';

export default function Careers() {
  return (
    <div>
      <Seo
        title="Careers"
        description="Join Muglocana Technologies in Nairobi. See current openings in software development, cybersecurity and IT infrastructure."
        path="/careers"
      />
      <PageHeader
        title="Careers"
        subtitle="Join our team of innovators and help shape the future of technology."
      />

      {/* Culture */}
      <section className="section-padding bg-white dark:bg-navy-950">
        <div className="container-custom">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <SectionHeader
                label="Why Join Us"
                title="Build Your Career With Us"
                centered={false}
              />
              <p className="text-lg text-slate-600 dark:text-slate-300">
                At Itsulu, we believe our people are our greatest asset. We foster a culture of continuous learning, innovation, and collaboration. Whether you're a seasoned expert or just starting out, you'll find opportunities to grow and make a real impact.
              </p>
              <div className="mt-8 grid grid-cols-2 gap-4">
                {[
                  'Remote-First Culture',
                  'Competitive Compensation',
                  'Health & Wellness',
                  'Learning Budget',
                  'Flexible PTO',
                  'Stock Options',
                ].map((benefit) => (
                  <div key={benefit} className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-accent" />
                    <span className="text-sm font-medium text-navy-900 dark:text-white">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-2xl bg-gradient-to-br from-navy-800 to-navy-900 p-8">
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-xl bg-navy-700/50 p-6 text-center">
                  <div className="text-3xl font-bold text-accent">50+</div>
                  <div className="mt-1 text-sm text-slate-300">Team Members</div>
                </div>
                <div className="rounded-xl bg-navy-700/50 p-6 text-center">
                  <div className="text-3xl font-bold text-accent">4.9</div>
                  <div className="mt-1 text-sm text-slate-300">Glassdoor Rating</div>
                </div>
                <div className="rounded-xl bg-navy-700/50 p-6 text-center">
                  <div className="text-3xl font-bold text-accent">12</div>
                  <div className="mt-1 text-sm text-slate-300">Countries</div>
                </div>
                <div className="rounded-xl bg-navy-700/50 p-6 text-center">
                  <div className="text-3xl font-bold text-accent">100%</div>
                  <div className="mt-1 text-sm text-slate-300">Remote</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Job Listings */}
      <section className="section-padding bg-slate-50 dark:bg-navy-900">
        <div className="container-custom">
          <SectionHeader
            label="Open Positions"
            title="Current Opportunities"
            description="Find your next challenge and help us build the future."
          />
          <div className="space-y-4">
            {jobListings.map((job) => (
              <div
                key={job.id}
                className="rounded-2xl bg-white p-6 shadow-sm transition-all hover:shadow-md dark:bg-navy-800"
              >
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                  <div>
                    <h3 className="text-xl font-bold text-navy-900 dark:text-white">{job.title}</h3>
                    <div className="mt-2 flex flex-wrap gap-3 text-sm text-slate-500">
                      <span className="flex items-center gap-1"><Briefcase className="h-4 w-4" /> {job.department}</span>
                      <span className="flex items-center gap-1"><MapPin className="h-4 w-4" /> {job.location}</span>
                      <span className="flex items-center gap-1"><Clock className="h-4 w-4" /> {job.type}</span>
                    </div>
                  </div>
                  <button className="flex shrink-0 items-center gap-2 rounded-full bg-navy-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-accent hover:text-navy-900 dark:bg-white dark:text-navy-900 dark:hover:bg-accent dark:hover:text-navy-900">
                    Apply Now <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
                <div className="mt-4 border-t border-slate-100 pt-4 dark:border-navy-700">
                  <p className="text-sm text-slate-600 dark:text-slate-300">{job.description}</p>
                  <div className="mt-3">
                    <span className="text-xs font-semibold text-slate-500">Requirements:</span>
                    <ul className="mt-1 space-y-1">
                      {job.requirements.map((req) => (
                        <li key={req} className="flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                          {req}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}