import type { JobListing } from '@/types';

export const jobListings: JobListing[] = [
  {
    id: '1',
    title: 'Senior Cloud Architect',
    department: 'Engineering',
    location: 'Remote / New York',
    type: 'Full-time',
    description: 'Lead cloud infrastructure design for enterprise clients. Architect scalable, secure, and cost-effective solutions across AWS, Azure, and GCP.',
    requirements: [
      '8+ years in cloud engineering',
      'AWS Solutions Architect Professional or equivalent',
      'Experience with Kubernetes and Terraform',
      'Strong client communication skills',
    ],
  },
  {
    id: '2',
    title: 'Cybersecurity Analyst',
    department: 'Security',
    location: 'London / Remote',
    type: 'Full-time',
    description: 'Perform security assessments, vulnerability management, and incident response for our diverse client portfolio.',
    requirements: [
      '5+ years in cybersecurity',
      'CISSP or OSCP certification preferred',
      'Experience with SIEM tools',
      'Knowledge of compliance frameworks (SOC2, ISO 27001)',
    ],
  },
  {
    id: '3',
    title: 'Data Engineer',
    department: 'Data Science',
    location: 'San Francisco / Remote',
    type: 'Full-time',
    description: 'Build and maintain data pipelines, warehouses, and analytics platforms that power business intelligence for our clients.',
    requirements: [
      '4+ years in data engineering',
      'Proficiency in Python, SQL, and Spark',
      'Experience with Snowflake or BigQuery',
      'ETL/ELT pipeline design expertise',
    ],
  },
  {
    id: '4',
    title: 'UX/UI Designer',
    department: 'Design',
    location: 'Remote',
    type: 'Full-time',
    description: 'Create intuitive, accessible, and visually compelling interfaces for enterprise software and consumer applications.',
    requirements: [
      '5+ years in product design',
      'Strong portfolio demonstrating enterprise UX',
      'Proficiency in Figma and prototyping tools',
      'Experience with design systems',
    ],
  },
  {
    id: '5',
    title: 'DevOps Engineer',
    department: 'Engineering',
    location: 'Austin / Remote',
    type: 'Full-time',
    description: 'Implement CI/CD pipelines, infrastructure as code, and monitoring solutions to accelerate client development workflows.',
    requirements: [
      '4+ years in DevOps or SRE roles',
      'Deep Kubernetes and Docker experience',
      'Strong scripting skills (Bash, Python, Go)',
      'GitOps and CI/CD platform expertise',
    ],
  },
];