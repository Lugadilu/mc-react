export interface TeamMember {
    id: string;
    name: string;
    role: string;
    bio: string;
    social: {
        twitter?: string;
        linkedin?: string;
        github?: string;
    };
}
export interface Service {
    id: string;
    title: string;
    description: string;
    slug: string;
    features: string[];
    iconName: string;
}
export interface PortfolioItem {
    id: string;
    title: string;
    category: string;
    description: string;
    slug: string;
    client: string;
    date: string;
    tags: string[];
    challenge: string;
    solution: string;
    results: string;
}
export interface BlogPost {
    id: string;
    title: string;
    excerpt: string;
    content: string;
    date: string;
    author: string;
    category: string;
    slug: string;
    readTime: string;
}
export interface Testimonial {
    id: string;
    name: string;
    role: string;
    company: string;
    content: string;
}
export interface PricingPlan {
    id: string;
    name: string;
    price: string;
    period: string;
    description: string;
    features: string[];
    highlighted?: boolean;
}
export interface FAQItem {
    id: string;
    question: string;
    answer: string;
}
export interface JobListing {
    id: string;
    title: string;
    department: string;
    location: string;
    type: string;
    description: string;
    requirements: string[];
}
export interface NavItem {
    label: string;
    path: string;
    children?: {
        label: string;
        path: string;
    }[];
}
