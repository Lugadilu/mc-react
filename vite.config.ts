import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import { services } from './src/data/services'
import { portfolioItems } from './src/data/portfolio'
import { blogPosts } from './src/data/blog'

const SITE_URL = 'https://www.muglocana.co.ke'

// Writes dist/sitemap.xml on every `npm run build`, listing every page of the site.
// Service, portfolio and blog pages come from the files in src/data, so new ones are added automatically.
function sitemap(): Plugin {
  return {
    name: 'sitemap',
    apply: 'build',
    generateBundle() {
      const pages = [
        '/', '/about', '/services', '/portfolio', '/team', '/blog', '/contact', '/faq', '/careers',
        ...services.map((s) => `/services/${s.slug}`),
        ...portfolioItems.map((p) => `/portfolio/${p.slug}`),
        ...blogPosts.map((b) => `/blog/${b.slug}`),
      ]
      const xml =
        '<?xml version="1.0" encoding="UTF-8"?>\n' +
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
        pages.map((p) => `  <url><loc>${SITE_URL}${p}</loc></url>`).join('\n') +
        '\n</urlset>\n'
      this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: xml })
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), sitemap()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
