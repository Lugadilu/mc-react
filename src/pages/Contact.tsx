import { Mail, Phone, MapPin, Clock } from 'lucide-react';
import PageHeader from '@/components/PageHeader';
import SectionHeader from '@/components/SectionHeader';
import ContactForm from '@/components/ContactForm';

export default function Contact() {
  return (
    <div>
      <PageHeader
        title="Contact Us"
        subtitle="Let's discuss how we can help transform your business."
      />

      <section className="section-padding bg-white dark:bg-navy-950">
        <div className="container-custom">
          <div className="grid gap-12 lg:grid-cols-3">
            {/* Contact Info */}
            <div className="space-y-8">
              <SectionHeader
                title="Get in Touch"
                description="Have a project in mind? We'd love to hear from you."
                centered={false}
              />
              
              <div className="space-y-6">
                {[
                  { icon: MapPin, title: 'Visit Us', lines: ['Digital Shopping Mall', 'Nairobi, Kenya'] },
                  { icon: Mail, title: 'Email Us', lines: ['mctechnologies26@gmail.com', 'muglocanatechnologieslimited@gmail.com'] },
                  { icon: Phone, title: 'Call Us', lines: ['+254 714 665 512', '+254 112 496 049'] },
                  { icon: Clock, title: 'Working Hours', lines: ['Mon - Sat: 9:00 - 20:00', 'Sun: Closed'] },
                ].map(({ icon: Icon, title, lines }) => (
                  <div key={title} className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
                      <Icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="font-bold text-navy-900 dark:text-white">{title}</h4>
                      {lines.map((line) => (
                        <p key={line} className="text-sm text-slate-600 dark:text-slate-300">{line}</p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Form */}
            <div className="rounded-2xl bg-slate-50 p-8 dark:bg-navy-800 lg:col-span-2">
              <h3 className="mb-6 text-2xl font-bold text-navy-900 dark:text-white">Send us a Message</h3>
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="h-96 bg-slate-200 dark:bg-navy-800">
        <div className="flex h-full w-full items-center justify-center">
          <div className="text-center">
            <MapPin className="mx-auto mb-2 h-10 w-10 text-slate-400" />
            <span className="text-slate-500">Interactive Map Placeholder</span>
          </div>
        </div>
      </section>
    </div>
  );
}