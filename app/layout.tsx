import type { Metadata, Viewport } from 'next';
import { Bellota, Bebas_Neue } from 'next/font/google';
import Header from '@/components/layout/Header';
import './globals.css';

// next/font downloads the fonts at build time and serves them from our own domain,
// so there is no request to Google when a visitor opens the site.
const bellota = Bellota({
  subsets: ['latin'],
  weight: ['300', '400', '700'],
  variable: '--font-bellota',
  display: 'swap',
});

const bebasNeue = Bebas_Neue({
  subsets: ['latin'],
  weight: '400',
  variable: '--font-bebas',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: 'Cultre Boat — Decoding Branding',
    template: '%s · Cultre Boat',
  },
  description:
    'Cultre Boat is a creative studio for brand identity, PR, social media and digital creation.',
};

export const viewport: Viewport = {
  themeColor: '#2a4862',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${bellota.variable} ${bebasNeue.variable}`}>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
      </body>
    </html>
  );
}
