import type { Metadata } from 'next';
import { pitchData } from '@/lib/pitch';
import './globals.css';

export const metadata: Metadata = {
  title: pitchData.meta.title,
  description: pitchData.meta.description,
  openGraph: {
    type: 'website',
    siteName: 'Siphon',
    title: pitchData.meta.title,
    description: pitchData.meta.description,
    url: pitchData.meta.url,
    images: [
      {
        url: pitchData.meta.ogImage,
        width: 1200,
        height: 630,
        alt: pitchData.meta.ogImageAlt,
        type: 'image/png'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: pitchData.meta.title,
    description: pitchData.meta.description,
    images: [
      {
        url: pitchData.meta.ogImage,
        alt: pitchData.meta.ogImageAlt
      }
    ]
  },
  icons: {
    icon: [
      { url: '/03_Favicon/favicon.svg', type: 'image/svg+xml' },
      { url: '/03_Favicon/favicon.ico', sizes: '48x48' }
    ],
    apple: '/03_Favicon/apple-touch-icon.png'
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="stylesheet" href="/06_Fonts/fonts.css" />
      </head>
      <body>{children}</body>
    </html>
  );
}
