import { defineConfig } from 'vite';
import { reactRouter } from '@react-router/dev/vite';
import path from 'path';
import { PAGES } from './react-router.config';
const SITE_URL = 'https://www.muglocana.co.ke';
// Writes sitemap.xml on every `npm run build`, listing every page of the site.
// The page list lives in react-router.config.ts (built from the files in src/data).
function sitemap() {
    return {
        name: 'sitemap',
        apply: 'build',
        generateBundle() {
            if (this.environment.name !== 'client')
                return; // only for the website files, not the build helper
            const xml = '<?xml version="1.0" encoding="UTF-8"?>\n' +
                '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
                PAGES.map((p) => `  <url><loc>${SITE_URL}${p}</loc></url>`).join('\n') +
                '\n</urlset>\n';
            this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: xml });
        },
    };
}
// https://vite.dev/config/
export default defineConfig({
    plugins: [reactRouter(), sitemap()],
    resolve: {
        alias: {
            '@': path.resolve(__dirname, './src'),
        },
    },
});
