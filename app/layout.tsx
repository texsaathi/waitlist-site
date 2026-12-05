import type { Metadata, Viewport } from 'next';
import { Instrument_Sans, Mulish, Noto_Sans_Devanagari, Noto_Sans_Gujarati, Noto_Sans_Tamil, Noto_Sans_Telugu } from 'next/font/google';
import './globals.css';

const instrument = Instrument_Sans({ subsets: ['latin'], variable: '--font-instrument', display: 'swap' });
const mulish = Mulish({ subsets: ['latin'], weight: ['700', '800'], variable: '--font-mulish', display: 'swap' });
const deva = Noto_Sans_Devanagari({ subsets: ['devanagari'], weight: ['400', '600', '700'], variable: '--font-deva', display: 'swap' });
const guj = Noto_Sans_Gujarati({ subsets: ['gujarati'], weight: ['400', '600', '700'], variable: '--font-guj', display: 'swap' });
const tam = Noto_Sans_Tamil({ subsets: ['tamil'], weight: ['400', '600', '700'], variable: '--font-tam', display: 'swap' });
const tel = Noto_Sans_Telugu({ subsets: ['telugu'], weight: ['400', '600', '700'], variable: '--font-tel', display: 'swap' });

export const metadata: Metadata = {
  title: 'Texsaathi — Fast B2B Textile Waitlist',
  description:
    'Verified mills, fabric traders, garment makers, exporters and job-work processors in one fast B2B textile marketplace. Join the waitlist in 20 seconds.',
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://texsaathi.com'),
};

export const viewport: Viewport = { themeColor: '#0B1030' };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const fonts = [instrument, mulish, deva, guj, tam, tel].map((f) => f.variable).join(' ');
  return (
    <html lang="en" className={`scroll-smooth ${fonts}`}>
      <head>
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=block"
          rel="stylesheet"
        />
      </head>
      <body className="bg-midnight-indigo text-soft-white font-body antialiased selection:bg-saffron-gold selection:text-on-saffron-gold">
        {children}
      </body>
    </html>
  );
}
