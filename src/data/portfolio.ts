import type { PortfolioItem } from '@/types';

export const portfolioItems: PortfolioItem[] = [
  {
    id: '1',
    title: 'E-Commerce Platform design',
    category: 'Web Application Development',
    description: 'A complete design and modernization of a financial technology online platform serving over 1000 users.',
    slug: 'ecommerce-platform-design',
    client: 'Muyocana technologies',
    date: 'March 2026',
    tags: ['React', 'dotnet', 'postgresql', 'azure'],
    challenge: 'Building a scalable, secure, and user-friendly e-commerce platform to support rapid growth and complex transactions.',
    solution: 'Designed and developed a cloud-native architecture using React for the frontend and .NET for the backend, with PostgreSQL for data management. Implemented robust security measures and optimized performance for high traffic.',
    results: 'Successfully launched the platform, achieving a 99.9% uptime and supporting over 1000 concurrent users with seamless transactions. The new design improved user engagement and increased conversion rates by 25%.',
  },
  {
    id: '2',
    title: 'Enterprise Security Assessment & Penetration Testing',
    category: 'Cybersecurity',
    description: 'Comprehensive end-to-end application security assessment identifying critical vulnerabilities including SQL Injection, XSS, IDOR, and cryptographic weaknesses across full software stack.',
    slug: 'enterprise-security-assessment',
    client: 'EncryptEdge Labs',
    date: 'December 2025',
    tags:  ['OWASP Top 10', 'Penetration Testing', 'Security Assessment', 'Burp Suite', 'JWT Security'],
    challenge: 'Organizations face increasing cyber threats but lack visibility into their application security posture. The client needed a comprehensive security assessment to identify vulnerabilities before malicious actors could exploit them. Key challenges included: unprotected APIs, weak authentication mechanisms, hardcoded secrets in source code, and lack of input validation across critical endpoints.',
    solution: 'Executed full security assessment lifecycle: reconnaissance (Nmap, ZAP), manual exploitation (Burp Suite), source code review (hardcoded secrets, eval() usage), and JWT security analysis. Identified 15+ critical vulnerabilities including authentication bypass via SQLi, XSS-based token theft, and IDOR across API endpoints.',
    results: 'Patched all critical vulnerabilities within 2 weeks. Implemented parameterized queries, CSP headers, and secure secret management. Achieved 99.9% reduction in injection attack surface and passed compliance audit with zero findings.'
  },
  {
    id: '3',
    title: 'Enterprise Infrastructure & Disaster Recovery for Soundcrew Africa',
    category: 'Infrastructure & Cloud',
    description: 'Complete IT infrastructure transformation including redundant servers, 150TB NAS storage, and comprehensive disaster recovery system for Africa\'s premier sound engineering company.',
    slug: 'soundcrew-africa-infrastructure',
    client: 'Soundcrew Africa',
    date: 'February 2025',
    tags: ['Servers', 'NAS Storage', 'Disaster Recovery', 'High Availability', 'Infrastructure'],
    challenge: 'Soundcrew Africa struggled with unreliable servers, complete lack of disaster recovery, insufficient storage for growing audio/video library, and zero redundancy causing costly production delays and risking years of client masters.',
    solution: 'Deployed redundant Dell PowerEdge servers with failover clustering, 150TB Synology enterprise NAS with 10GbE networking, 3-2-1 backup strategy with offsite cloud replication (15min RPO/2hr RTO), centralized Active Directory access control, and comprehensive monitoring with automated alerting.',
    results: 'Achieved 100% uptime over 6 months, zero data loss in DR tests, 500% storage increase to 150TB, 75% faster file access via 10GbE, supported 50+ concurrent users (up from 15), and saved $50K+ annually in prevented downtime costs.'
  },
  {
    id: '4',
    title: 'Customer Support Ticketing Platform for Infinite Cleaners',
    category: 'Software Solutions',
    description: 'Multi-channel customer support ticketing system with automated routing, SLA management, and real-time tracking for cleaning service operations.',
    slug: 'infinite-cleaners-helpdesk',
    client: 'Infinite Cleaners',
    date: 'March 2025',
    tags: ['Ticketing System', 'Customer Support', 'Automation', 'CRM'],
    challenge: 'Infinite Cleaners managed customer requests through scattered WhatsApp messages and spreadsheets, resulting in 48-hour response times, 30% lost tickets, no emergency prioritization, and declining customer satisfaction.',
    solution: 'Deployed comprehensive ticketing system with multi-channel intake (web, email, SMS, WhatsApp), automated SLA-based routing (urgent 1hr response), customer self-service portal, mobile app for field crews, real-time notifications, and analytics dashboard tracking agent performance and customer satisfaction.',
    results: 'Reduced response time from 48 hours to 2 hours (90% improvement), eliminated lost tickets (100% tracking), achieved 85% SLA compliance, increased customer satisfaction from 45% to 95%, processed 1000+ tickets in 3 months, and saved $30K+ annually.'
  },
  
];