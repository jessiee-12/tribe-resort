import type { Metadata, Viewport } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
  weight: ['300', '400', '500', '600', '700'],
});

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
});

export const viewport: Viewport = {
  themeColor: '#0f281c',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  metadataBase: new URL('https://tribe-resort.example.com'),
  title: {
    default: 'Tribe Resort — Where Culture, Luxury, and Nature Meet',
    template: '%s · Tribe Resort',
  },
  description:
    'A luxury, culturally immersive resort experience that blends modern hospitality with African heritage, nature, and community-driven moments. Private villas, cultural dining, and curated experiences.',
  keywords: [
    'luxury resort',
    'cultural travel',
    'private villa',
    'African heritage',
    'immersive experience',
    'Tribe Resort',
    'destination retreat',
  ],
  authors: [{ name: 'Tribe Resort' }],
  creator: 'Tribe Resort',
  openGraph: {
    type: 'website',
    title: 'Tribe Resort — Belong to Something Deeper',
    description:
      'A luxury resort experience rooted in culture, nature, and connection — curated for those who seek more than just a destination.',
    url: 'https://tribe-resort.example.com',
    siteName: 'Tribe Resort',
    images: [
      {
        url: 'https://picsum.photos/seed/tribe-og/1200/630',
        width: 1200,
        height: 630,
        alt: 'Tribe Resort — luxury cultural retreat',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tribe Resort — Belong to Something Deeper',
    description:
      'Luxury, culture, and nature — curated for those who seek more than just a destination.',
    images: ['https://picsum.photos/seed/tribe-og/1200/630'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  readonly children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <body>
        <a href="#hero" className="skipLink">
          Skip to content
        </a>
        {children}
      </body>
    </html>
  );
}
