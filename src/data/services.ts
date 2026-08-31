//import type { Service } from '@/types';
import type { Service } from '../types/index';

export const services: Service[] = [
  {
    id: '1',
    title: 'IT Consulting',
    description: 'Strategic technology consulting, IT Hardware solutions with long term support.',
    slug: 'it-consulting',
    iconName: 'Lightbulb',
    features: ['Digital Strategy', 'Tech Stack Selection', 'Process Optimization', 'IT Roadmapping', 'Vendor Management'],
  },
  {
    id: '2',
    title: 'Cyber Security',
    description: 'Enterprise-grade security solutions to protect your data, networks, and applications from threats.',
    slug: 'cyber-security',
    iconName: 'Shield',
    features: ['Endpoint Security', 'Penetration Testing', 'Application Security', 'Compliance Management', 'Incident Response', 'SIEM Implementation'],
  },
  {
   id: '3',
    title: 'Software &  System Development',
    description: 'Custom software solutions built with cutting-edge technologies tailored to your business needs.',
    slug: 'software-development',
    iconName: 'Code2',
    features: ['Web Applications', 'Mobile Apps', 'API Development', 'Legacy Modernization', 'QA & Testing'],
  },
  {
    id: '4',
    title: 'Network Infrastructure',
    description: 'Design and implementation of robust, secure, and high-performance network solutions.',
    slug: 'network-infrastructure',
    iconName: 'Network',
    features: ['Network Design', 'Wi-Fi Solutions', 'SD-WAN', 'Firewall Configuration', 'Performance Tuning'],
  },
  {
    id: '5',
    title: 'Infrastructure',
    description: 'Design and implementation of robust, secure, and high-performance hardware, servers,backup solutions and storage.',
    slug: 'infrastructure',
    iconName: 'Infrastructure',
    features: ['Servers', 'Backup Solutions', 'Storage', 'Compute', 'Performance Tuning'],
  },
  {
    id: '6',
    title: 'Drone Solutions',
    description: 'Comprehensive drone services for various industries, including aerial photography, surveying, agriculture and inspection.',
    slug: 'drone-solutions',
    iconName: 'Drone',
    features: ['Aerial Photography', 'Surveying', 'Agriculture', 'Inspection', 'Mapping'],
  },
 
];


