import { Quote } from 'lucide-react';
import type { Testimonial } from '@/types';

interface TestimonialCardProps {
  testimonial: Testimonial;
}

export default function TestimonialCard({ testimonial }: TestimonialCardProps) {
  return (
    <div className="relative rounded-2xl bg-white p-8 shadow-sm dark:bg-navy-800">
      <Quote className="mb-4 h-8 w-8 text-accent/40" />
      <p className="mb-6 text-lg leading-relaxed text-slate-700 dark:text-slate-300">
        "{testimonial.content}"
      </p>
      <div className="flex items-center gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-navy-700 text-sm font-bold text-white">
          {testimonial.name.split(' ').map(n => n[0]).join('')}
        </div>
        <div>
          <div className="font-bold text-navy-900 dark:text-white">{testimonial.name}</div>
          <div className="text-sm text-slate-500">{testimonial.role}, {testimonial.company}</div>
        </div>
      </div>
    </div>
  );
}