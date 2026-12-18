import type { Metadata, Viewport } from 'next';
import './globals.css';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import RevealObserver from '@/components/RevealObserver';

export const metadata: Metadata = {
  metadataBase: new URL('https://novisenergy.ng'),
  title: {
    default: 'Novis Energy: clean power for Africa',
    template: '%s | Novis Energy',
  },
  description:
    'Novis Energy, headquartered in Abuja, builds solar, clean-mobility, wind, geothermal and waste-to-energy systems for homes, businesses and communities across Africa.',
  icons: {
    icon: [
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
    ],
    apple: '/apple-touch-icon.png',
  },
  openGraph: {
    title: 'Novis Energy',
    description: 'Clean, bankable energy systems for Africa, from Abuja.',
    images: [
      'https://images.unsplash.com/photo-1678652225243-8445e7535e36?auto=format&fit=crop&w=1200&h=630&q=70',
    ],
  },
};

export const viewport: Viewport = {
  themeColor: '#0c0f0d',
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://images.unsplash.com" crossOrigin="" />
        <noscript>
          <style>{`[data-reveal] .ln > span,[data-reveal]{opacity:1!important;transform:none!important}.ch,.ride-copy .fade{opacity:1!important;filter:none!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <Nav />
        <main id="main">{children}</main>
        <Footer />
        <RevealObserver />
      </body>
    </html>
  );
}
