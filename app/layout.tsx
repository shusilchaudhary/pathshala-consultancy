import type { Metadata } from 'next';
import Script from 'next/script';
import { Inter } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import RoutePrefetcher from '@/components/RoutePrefetcher';

// Initialize font for zero Layout Shift optimization
const inter = Inter({ subsets: ['latin'], display: 'swap', variable: '--font-sans' });

export const metadata: Metadata = {
  metadataBase: new URL('https://www.pathshalaeducation.edu.np'),
  title: {
    default: 'Pathshala Education Consultancy Nepal | Pathsala Foundation',
    template: '%s | Pathshala Education Consultancy',
  },
  description:
    'Pathshala Education Consultancy (Pathsala Educational & Foundation) in Baneshwor, Kathmandu guides Nepali students to study in Australia, UK, USA, Canada, Japan & Europe.',
  keywords: [
    'pathshala',
    'pathshala education',
    'pathshala educational',
    'pathshala consultancy',
    'pathshala foundation',
    'pathsala',
    'pathsala education consultancy',
    'best education consultancy in nepal',
    'study abroad nepal',
  ],
  authors: [{ name: 'Pathshala Education Consultancy' }],
  publisher: 'Pathshala Education Consultancy',
  robots: 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
  verification: {
    google: process.env.NEXT_PUBLIC_GSC_VERIFICATION || undefined,
  },
  alternates: {
    canonical: 'https://www.pathshalaeducation.edu.np/',
  },
  openGraph: {
    type: 'website',
    url: 'https://www.pathshalaeducation.edu.np/',
    title: 'Pathshala Education Consultancy Nepal | Pathsala Foundation',
    description:
      'Pathshala Education (Pathsala Educational Consultancy & Foundation) in Kathmandu. Expert study abroad guidance for Australia, UK, USA, Canada, Japan & Europe.',
    siteName: 'Pathshala Education Consultancy',
    locale: 'en_US',
    images: [
      {
        url: 'https://www.pathshalaeducation.edu.np/assets/pathsala_01.jpeg',
        width: 1200,
        height: 630,
        alt: 'Pathshala Education Consultancy — PathshalaEducation.edu.np',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Pathshala Education Consultancy Nepal | Pathsala Foundation',
    description:
      'Pathshala Education (Pathsala Educational Consultancy & Foundation) in Kathmandu. Expert study abroad guidance for Australia, UK, USA, Canada, Japan & Europe.',
    images: ['https://www.pathshalaeducation.edu.np/assets/pathsala_01.jpeg'],
  },
  other: {
    'geo.region': 'NP-BA',
    'geo.placename': 'New Baneshwor, Kathmandu, Nepal',
    'geo.position': '27.6878;85.3494',
    ICBM: '27.6878, 85.3494',
  },
  icons: {
    icon: '/assets/pathsala_01.jpeg',
    apple: '/assets/pathsala_01.jpeg',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://images.unsplash.com" />
      </head>
      <body className={`flex flex-col min-h-screen ${inter.variable} font-sans text-gray-900`}>
        {/* Google Analytics — TODO: Replace GA_MEASUREMENT_ID with your real G-XXXXXXXXXX from https://analytics.google.com */}
        {/* <Script src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID" strategy="afterInteractive" />
        <Script id="google-analytics" strategy="afterInteractive">{`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'GA_MEASUREMENT_ID');
        `}</Script> */}
        
        {/* Tally Form Widget */}
        <Script
          src="https://tally.so/widgets/embed.js"
          strategy="lazyOnload"
        />
        
        <RoutePrefetcher />
        <Navbar />
        <main className="flex-grow pt-[110px]">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
