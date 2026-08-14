import type { Metadata } from 'next';
import { Inter, Playfair_Display } from 'next/font/google';
import { business } from '@/config/business';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import ChatWidget from '@/components/chat/ChatWidget';
import SiteChrome from '@/components/SiteChrome';
import './globals.css';

const serif = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-serif',
  display: 'swap',
});

const sans = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(business.siteUrl),
  title: {
    default: `${business.name} — ${business.tagline} | Savannah, GA`,
    template: `%s | ${business.name}`,
  },
  description: business.description,
  keywords: [
    'day spa Savannah',
    'massage Savannah GA',
    'facials',
    'hair salon',
    'manicure pedicure',
    'beauty parlor',
  ],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: business.siteUrl,
    siteName: business.name,
    title: `${business.name} — ${business.tagline}`,
    description: business.description,
    images: [
      {
        url: 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=1200&h=630&q=80&auto=format&fit=crop',
        width: 1200,
        height: 630,
        alt: `${business.name} — a calm spa treatment room`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${business.name} — ${business.tagline}`,
    description: business.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body className="flex min-h-screen flex-col font-sans">
        <SiteChrome
          header={<Header />}
          footer={<Footer />}
          chatWidget={<ChatWidget />}
        >
          {children}
        </SiteChrome>
      </body>
    </html>
  );
}
