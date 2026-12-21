import type { Config } from '@react-router/dev/config';
import { copyFile } from 'node:fs/promises';
import path from 'node:path';
import { services } from './src/data/services';
import { portfolioItems } from './src/data/portfolio';
import { blogPosts } from './src/data/blog';

// Every page that gets turned into a ready-made HTML file at build time.
// Service, portfolio and blog pages come from src/data, so new entries are included automatically.
export const PAGES = [
  '/', '/about', '/services', '/portfolio', '/team', '/blog', '/contact', '/faq', '/careers',
  ...services.map((s) => `/services/${s.slug}`),
  ...portfolioItems.map((p) => `/portfolio/${p.slug}`),
  ...blogPosts.map((b) => `/blog/${b.slug}`),
];

const config: Config = {
  appDirectory: 'src', // our code lives in src/ (React Router's default would be app/)
  buildDirectory: 'dist', // the website ends up in dist/client
  ssr: false, // no server needed: it is still a static site on Vercel
  prerender: [...PAGES, '/404'],

  // After the build: Vercel shows dist/client/404.html (with a real 404 status) for any unknown address.
  async buildEnd({ reactRouterConfig }) {
    const client = path.join(reactRouterConfig.buildDirectory, 'client');
    await copyFile(path.join(client, '404', 'index.html'), path.join(client, '404.html'));
  },
};

export default config;
