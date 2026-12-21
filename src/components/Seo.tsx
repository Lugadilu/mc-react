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

/**
 * The page's title, Google description, canonical URL and social-share tags.
 * React places these in the page's <head>, both in the pre-built HTML and when navigating.
 */
export default function Seo({ title, description, path, image, type = 'website', noindex = false }: SeoProps) {
  const fullTitle = path === '/' ? title : `${title} | ${SITE_NAME}`;
  const url = `${SITE_URL}${path === '/' ? '/' : path}`;
  const imageUrl = !image ? DEFAULT_IMAGE : image.startsWith('http') ? image : `${SITE_URL}${image}`;

  return (
    <>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="robots" content={noindex ? 'noindex, follow' : 'index, follow'} />
      {!noindex && <link rel="canonical" href={url} />}

      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:type" content={type} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={imageUrl} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={imageUrl} />
    </>
  );
}
