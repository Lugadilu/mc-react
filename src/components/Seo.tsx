import { useEffect } from 'react';

// One place for the site's name and address. Used by every page's <Seo />.
export const SITE_URL = 'https://www.muglocana.co.ke';
export const SITE_NAME = 'Muglocana Technologies';
const DEFAULT_IMAGE = `${SITE_URL}/og-image.jpg`;

interface SeoProps {
  /** Page title, e.g. "Cyber Security Services". " | Muglocana Technologies" is added automatically. */
  title: string;
  /** 1–2 sentence summary shown under the link in Google (aim for 140–160 characters). */
  description: string;
  /** Path of this page, e.g. "/services/cyber-security". Used for the canonical URL. */
  path: string;
  /** Image shown when the link is shared (WhatsApp, LinkedIn, X). Path in /public or full URL. */
  image?: string;
  /** "article" for blog posts, otherwise "website". */
  type?: 'website' | 'article';
  /** Set on pages Google should not list, such as the 404 page. */
  noindex?: boolean;
}

function setMeta(attr: 'name' | 'property', key: string, content: string) {
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function setCanonical(href: string) {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.rel = 'canonical';
    document.head.appendChild(link);
  }
  link.href = href;
}

/**
 * Sets the browser tab title, Google description, canonical URL and social-share tags
 * for the current page. Renders nothing on screen.
 */
export default function Seo({ title, description, path, image, type = 'website', noindex = false }: SeoProps) {
  useEffect(() => {
    const fullTitle = path === '/' ? title : `${title} | ${SITE_NAME}`;
    const url = `${SITE_URL}${path}`;
    const imageUrl = !image ? DEFAULT_IMAGE : image.startsWith('http') ? image : `${SITE_URL}${image}`;

    document.title = fullTitle;
    setMeta('name', 'description', description);
    setMeta('name', 'robots', noindex ? 'noindex, follow' : 'index, follow');
    setCanonical(url);

    setMeta('property', 'og:site_name', SITE_NAME);
    setMeta('property', 'og:type', type);
    setMeta('property', 'og:title', fullTitle);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:url', url);
    setMeta('property', 'og:image', imageUrl);

    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', fullTitle);
    setMeta('name', 'twitter:description', description);
    setMeta('name', 'twitter:image', imageUrl);
  }, [title, description, path, image, type, noindex]);

  return null;
}
