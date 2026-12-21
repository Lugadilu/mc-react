import { type RouteConfig, index, layout, route } from '@react-router/dev/routes';

// The site's pages (this replaces the old <Routes> list in src/routes/index.tsx).
export default [
  layout('layouts/MainLayout.tsx', [
    index('pages/Home.tsx'),
    route('about', 'pages/About.tsx'),
    route('services', 'pages/Services.tsx'),
    route('services/:slug', 'pages/ServiceDetails.tsx'),
    route('portfolio', 'pages/Portfolio.tsx'),
    route('portfolio/:slug', 'pages/PortfolioDetails.tsx'),
    route('team', 'pages/Team.tsx'),
    route('blog', 'pages/Blog.tsx'),
    route('blog/:slug', 'pages/BlogDetails.tsx'),
    route('contact', 'pages/Contact.tsx'),
    route('faq', 'pages/FAQ.tsx'),
    route('careers', 'pages/Careers.tsx'),
    route('*', 'pages/NotFound.tsx'),
  ]),
] satisfies RouteConfig;
