import type {Metadata} from 'next';
import {Fraunces, Plus_Jakarta_Sans, JetBrains_Mono} from 'next/font/google';
import './globals.css';

const fraunces = Fraunces({
  subsets: ['latin'],
  weight: ['600', '700'],
  variable: '--font-display',
  display: 'swap',
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-sans',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  weight: ['400', '600'],
  variable: '--font-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'K.M. Mothupi Butchery & Chisanyama | Seshego, Polokwane',
  description:
    'Fresh Meat. Real Flavour. Proper Chisanyama. Your destination for daily meals, quality bulk meat and unforgettable spit braai experiences at 45 Kgoro Street, Seshego-B, Polokwane.',
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
  openGraph: {
    title: 'K.M. Mothupi Butchery & Chisanyama | Seshego, Polokwane',
    description:
      'Fresh Meat. Real Flavour. Proper Chisanyama. Daily flame-grilled meals, bulk meat hampers, and spit braai catering in Seshego-B, Polokwane.',
    type: 'website',
    locale: 'en_ZA',
    siteName: 'K.M. Mothupi Butchery & Chisanyama (Concept Preview)',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'K.M. Mothupi Butchery & Chisanyama | Seshego, Polokwane',
    description:
      'Your destination for daily meals, quality meat and unforgettable spit braai experiences in Seshego.',
  },
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${jakarta.variable} ${jetbrainsMono.variable} scroll-smooth dark`}
    >
      <body
        suppressHydrationWarning
        className="bg-[#0B0A09] text-[#F7F3EB] font-sans antialiased selection:bg-[#D4AF37]/30 selection:text-[#F7F3EB] min-h-screen"
      >
        {children}
      </body>
    </html>
  );
}
