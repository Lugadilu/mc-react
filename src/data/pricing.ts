import type { PricingPlan } from '@/types';

export const pricingPlans: PricingPlan[] = [
  {
    id: '1',
    name: 'Starter',
    price: '$2,499',
    period: '/month',
    description: 'Perfect for small teams getting started with IT transformation.',
    features: [
      '8/5 Technical Support',
      'Cloud Monitoring',
      'Monthly Security Reports',
      'Basic Data Backup',
      'Email Support',
    ],
  },
  {
    id: '2',
    name: 'Business',
    price: '$5,999',
    period: '/month',
    description: 'Comprehensive solution for growing businesses with advanced needs.',
    highlighted: true,
    features: [
      '24/7 Priority Support',
      'Advanced Cloud Management',
      'Weekly Security Audits',
      'Disaster Recovery',
      'Dedicated Account Manager',
      'Custom Integrations',
    ],
  },
  {
    id: '3',
    name: 'Enterprise',
    price: 'Custom',
    period: '',
    description: 'Tailored solutions for large organizations with complex requirements.',
    features: [
      'Dedicated On-Site Team',
      'Custom SLA',
      'Full Security Operations',
      'Global Infrastructure',
      'Executive Reporting',
      'Strategic Consulting',
      'White-Label Options',
    ],
  },
];