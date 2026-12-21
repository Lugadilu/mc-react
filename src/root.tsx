import { Links, Meta, Outlet, Scripts, ScrollRestoration } from 'react-router';
import { ThemeProvider } from '@/components/ui/theme-provider';
import ScrollToTop from '@/components/ScrollToTop';
import './index.css';

// Company details for Google (name, logo, address, phone). "MC Laptops" is the old name on Google Maps.
const organization = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: 'Muglocana Technologies Limited',
  alternateName: ['MC Laptops', 'MC Technologies'],
  url: 'https://www.muglocana.co.ke/',
  logo: 'https://www.muglocana.co.ke/logo-192.png',
  image: 'https://www.muglocana.co.ke/og-image.jpg',
  email: 'info@muglocana.co.ke',
  telephone: '+254714665512',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Taj Towers, Upperhill Road',
    addressLocality: 'Nairobi',
    addressCountry: 'KE',
  },
  areaServed: ['Kenya', 'East Africa'],
};

// Applies the saved light/dark theme before the page paints, so there is no flash.
const themeScript = `try{var t=localStorage.getItem('ticketing-theme');if(t)document.documentElement.classList.add(t)}catch(e){}`;

// The HTML shell around every page (this replaces index.html).
// Each page adds its own <title> and description through <Seo />.
export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="UTF-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <meta name="theme-color" content="#0f172a" />
        <meta name="google-site-verification" content="N9hH2DuWJEj9E3uBblWDgADlLbr7EyOElhXdR1suyo4" />
        <link rel="icon" type="image/png" href="/logo-192.png" />
        <link rel="apple-touch-icon" href="/logo-192.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }}
        />
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return (
    <ThemeProvider defaultTheme="light">
      <ScrollToTop />
      <Outlet />
    </ThemeProvider>
  );
}
