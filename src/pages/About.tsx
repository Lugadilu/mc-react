import { Target, Eye, Award, Users } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import SectionHeader from '@/components/SectionHeader';
import Counter from '@/components/Counter';
import TeamCard from '@/components/TeamCard';
import { teamMembers } from '@/data/team';

export default function About() {
  return (
    <div>
      <PageHeader title="About Us" subtitle="Building the future of technology, one solution at a time." />

      {/* Story */}
      <section className="section-padding bg-white dark:bg-navy-950">
        <div className="container-custom">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="order-2 lg:order-1">
              <h2 className="text-3xl font-bold text-navy-900 dark:text-white md:text-4xl">
                A Decade of Innovation & Excellence
              </h2>
              <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">
                Founded in 2018, Muglocana began with a simple mission: to make enterprise-grade technology accessible to businesses of all sizes. What started as a small team of tech enthusiasts has grown into a global force of over 15 technology experts.
              </p>
              <p className="mt-4 text-slate-600 dark:text-slate-300">
                Today, we serve clients across Kenya and beyond, delivering solutions that range from startup MVPs to complex digital transformations. Our commitment to excellence, continuous learning, and client success remains unchanged.
              </p>
            </div>
            <div className="order-1 lg:order-2">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <div className="h-40 overflow-hidden rounded-2xl bg-gradient-to-br from-navy-700 to-navy-800">
                    <img 
                      src="/gamingc.jpg" 
                      alt="Office workspace" 
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="h-56 overflow-hidden rounded-2xl bg-gradient-to-br from-accent/20 to-accent/5">
                    <img 
                      src="/firewall.jpg" 
                      alt="Team meeting" 
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
                <div className="space-y-4 pt-8">
                  <div className="h-56 overflow-hidden rounded-2xl bg-gradient-to-br from-navy-800 to-navy-900">
                    <img 
                      src="/drone.jpg" 
                      alt="Office collaboration" 
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="h-40 overflow-hidden rounded-2xl bg-gradient-to-br from-slate-200 to-slate-300 dark:from-navy-700 dark:to-navy-800">
                    <img 
                      src="/server.jpg" 
                      alt="Tech workspace" 
                      className="h-full w-full object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-slate-50 dark:bg-navy-900">
        <div className="container-custom">
          <SectionHeader
            label="Our Values"
            title="The Principles That Guide Us"
          />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Target, title: 'Mission', desc: 'Empower organizations with technology that creates lasting competitive advantage.' },
              { icon: Eye, title: 'Vision', desc: 'A world where every business can harness the full potential of digital innovation.' },
              { icon: Award, title: 'Excellence', desc: 'We hold ourselves to the highest standards in every line of code and strategy.' },
              { icon: Users, title: 'Collaboration', desc: 'We succeed when our clients succeed. Partnership is at the heart of everything.' },
            ].map(({ icon: Icon, title, desc }) => (
              <div key={title} className="rounded-2xl bg-white p-8 text-center shadow-sm dark:bg-navy-800">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-accent/10 text-accent">
                  <Icon className="h-7 w-7" />
                </div>
                <h3 className="mb-2 text-lg font-bold text-navy-900 dark:text-white">{title}</h3>
                <p className="text-sm text-slate-600 dark:text-slate-300">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-navy-900 py-16">
        <div className="container-custom">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {[
              { value: 10, suffix: '+', label: 'Clients Worldwide' },
              { value: 50, suffix: '+', label: 'Projects Completed' },
              { value: 15, suffix: '+', label: 'Team Members' },
              { value: 5, suffix: '+', label: 'Countries Served' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-4xl font-bold text-accent md:text-5xl">
                  <Counter end={stat.value} suffix={stat.suffix} />
                </div>
                <div className="mt-2 text-slate-400">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Preview */}
      <section className="section-padding bg-white dark:bg-navy-950">
        <div className="container-custom">
          <SectionHeader
            label="Our Team"
            title="Meet the Experts"
            description="The brilliant minds behind our innovative solutions."
          />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {teamMembers.map((member) => (
              <TeamCard key={member.id} member={member} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}








// import { Target, Eye, Award, Users } from 'lucide-react';
// import PageHeader from '@/components/PageHeader';
// import SectionHeader from '@/components/SectionHeader';
// import Counter from '@/components/Counter';
// import TeamCard from '@/components/TeamCard';
// import { teamMembers } from '@/data/team';

// export default function About() {
//   return (
//     <div>
//       <PageHeader title="About Us" subtitle="Building the future of technology, one solution at a time." />

//       {/* Story */}
//       <section className="section-padding bg-white dark:bg-navy-950">
//         <div className="container-custom">
//           <div className="grid items-center gap-12 lg:grid-cols-2">
//             <div className="order-2 lg:order-1">
//               <h2 className="text-3xl font-bold text-navy-900 dark:text-white md:text-4xl">
//                 A Decade of Innovation & Excellence
//               </h2>
//               <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">
//                 Founded in 2018, Muglocana began with a simple mission: to make enterprise-grade technology accessible to businesses of all sizes. What started as a small team of tech enthusiasts has grown into a global force of over 15 technology experts.
//               </p>
//               <p className="mt-4 text-slate-600 dark:text-slate-300">
//                 Today, we serve clients across Kenya and beyond, delivering solutions that range from startup MVPs to complex digital transformations. Our commitment to excellence, continuous learning, and client success remains unchanged.
//               </p>
//             </div>
//             <div className="order-1 lg:order-2">
//               <div className="grid grid-cols-2 gap-4">
//                 <div className="space-y-4">
//                   <div className="h-40 rounded-2xl bg-gradient-to-br from-navy-700 to-navy-800" />
//                   <div className="h-56 rounded-2xl bg-gradient-to-br from-accent/20 to-accent/5" />
//                 </div>
//                 <div className="space-y-4 pt-8">
//                   <div className="h-56 rounded-2xl bg-gradient-to-br from-navy-800 to-navy-900" />
//                   <div className="h-40 rounded-2xl bg-gradient-to-br from-slate-200 to-slate-300 dark:from-navy-700 dark:to-navy-800" />
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Values */}
//       <section className="section-padding bg-slate-50 dark:bg-navy-900">
//         <div className="container-custom">
//           <SectionHeader
//             label="Our Values"
//             title="The Principles That Guide Us"
//           />
//           <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
//             {[
//               { icon: Target, title: 'Mission', desc: 'Empower organizations with technology that creates lasting competitive advantage.' },
//               { icon: Eye, title: 'Vision', desc: 'A world where every business can harness the full potential of digital innovation.' },
//               { icon: Award, title: 'Excellence', desc: 'We hold ourselves to the highest standards in every line of code and strategy.' },
//               { icon: Users, title: 'Collaboration', desc: 'We succeed when our clients succeed. Partnership is at the heart of everything.' },
//             ].map(({ icon: Icon, title, desc }) => (
//               <div key={title} className="rounded-2xl bg-white p-8 text-center shadow-sm dark:bg-navy-800">
//                 <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-accent/10 text-accent">
//                   <Icon className="h-7 w-7" />
//                 </div>
//                 <h3 className="mb-2 text-lg font-bold text-navy-900 dark:text-white">{title}</h3>
//                 <p className="text-sm text-slate-600 dark:text-slate-300">{desc}</p>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Stats */}
//       <section className="bg-navy-900 py-16">
//         <div className="container-custom">
//           <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
//             {[
//               { value: 10, suffix: '+', label: 'Clients Worldwide' },
//               { value: 50, suffix: '+', label: 'Projects Completed' },
//               { value: 15, suffix: '+', label: 'Team Members' },
//               { value: 5, suffix: '+', label: 'Countries Served' },
//             ].map((stat) => (
//               <div key={stat.label} className="text-center">
//                 <div className="text-4xl font-bold text-accent md:text-5xl">
//                   <Counter end={stat.value} suffix={stat.suffix} />
//                 </div>
//                 <div className="mt-2 text-slate-400">{stat.label}</div>
//               </div>
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* Team Preview */}
//       <section className="section-padding bg-white dark:bg-navy-950">
//         <div className="container-custom">
//           <SectionHeader
//             label="Our Team"
//             title="Meet the Experts"
//             description="The brilliant minds behind our innovative solutions."
//           />
//           <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
//             {teamMembers.map((member) => (
//               <TeamCard key={member.id} member={member} />
//             ))}
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// }