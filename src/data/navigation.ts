import type { NavItem } from '@/types';

export const navigation: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  {
    label: 'Services',
    path: '/services',
    children: [
      { label: 'All Services', path: '/services' },
      { label: 'Cloud Solutions', path: '/services/cloud-solutions' },
      { label: 'Cyber Security', path: '/services/cyber-security' },
      { label: 'Data Analytics', path: '/services/data-analytics' },
    ],
  },
  { label: 'Portfolio', path: '/portfolio' },
  { label: 'Team', path: '/team' },
  { label: 'Blog', path: '/blog' },
  { label: 'Contact', path: '/contact' },
];




// import type { NavItem } from '@/types';

// export const navigation: NavItem[] = [
//   { label: 'Home', path: '/' },
//   { label: 'About', path: '/about' },
//   {
//     label: 'Services',
//     path: '/services',
//     children: [
//       { label: 'All Services', path: '/services' },
//       { label: 'Cloud Solutions', path: '/services/cloud-solutions' },
//       { label: 'Cyber Security', path: '/services/cyber-security' },
//       { label: 'Data Analytics', path: '/services/data-analytics' },
//     ],
//   },
//   { label: 'Portfolio', path: '/portfolio' },
//   { label: 'Team', path: '/team' },
//   { label: 'Blog', path: '/blog' },
//   { label: 'Pricing', path: '/pricing' },
//   { label: 'Careers', path: '/careers' },
//   { label: 'Contact', path: '/contact' },
// ];