import { Check } from 'lucide-react';
import Button from './Button';
//import type { PricingPlan } from '@/types';
import type { PricingPlan } from '@/types/index';

interface PricingCardProps {
  plan: PricingPlan;
}

export default function PricingCard({ plan }: PricingCardProps) {
  return (
    <div
      className={`relative rounded-2xl p-8 ${
        plan.highlighted
          ? 'bg-navy-900 text-white shadow-xl ring-2 ring-accent'
          : 'bg-white shadow-sm dark:bg-navy-800'
      }`}
    >
      {plan.highlighted && (
        <span className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-accent px-4 py-1 text-xs font-bold text-navy-900">
          Most Popular
        </span>
      )}

      <h3 className={`text-lg font-semibold ${plan.highlighted ? 'text-white' : 'text-navy-900 dark:text-white'}`}>
        {plan.name}
      </h3>
      <p className={`mt-2 text-sm ${plan.highlighted ? 'text-slate-300' : 'text-slate-500 dark:text-slate-400'}`}>
        {plan.description}
      </p>

      <div className="my-6">
        <span className={`text-4xl font-bold ${plan.highlighted ? 'text-white' : 'text-navy-900 dark:text-white'}`}>
          {plan.price}
        </span>
        <span className={plan.highlighted ? 'text-slate-400' : 'text-slate-500'}>{plan.period}</span>
      </div>

      <ul className="mb-8 space-y-3">
        {plan.features.map((feature) => (
          <li key={feature} className="flex items-start gap-3 text-sm">
            <Check className={`mt-0.5 h-5 w-5 shrink-0 ${plan.highlighted ? 'text-accent' : 'text-green-500'}`} />
            <span className={plan.highlighted ? 'text-slate-300' : 'text-slate-600 dark:text-slate-300'}>{feature}</span>
          </li>
        ))}
      </ul>

      <Button
        to="/contact"
        variant={plan.highlighted ? 'primary' : 'outline'}
        className="w-full"
      >
        Get Started
      </Button>
    </div>
  );
}