import type { Metadata } from 'next';
import { ClerkProvider } from '@clerk/nextjs';
import {
  DEFAULT_DESCRIPTION,
  DEFAULT_KEYWORDS,
  DEFAULT_TITLE,
  SITE_NAME,
  buildOrganizationJsonLd,
  getSiteUrl,
} from '@/lib/seo';
import '../index.css';

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: DEFAULT_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: DEFAULT_DESCRIPTION,
  keywords: DEFAULT_KEYWORDS,
  authors: [{ name: 'Asim Tabrez' }, { name: SITE_NAME }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  alternates: {
    canonical: '/',
  },
  icons: {
    icon: '/favicon.svg',
    apple: '/images/edunex-logo-transparent.png',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  openGraph: {
    title: DEFAULT_TITLE,
    description:
      'Admission guidance, practical training, and placement support for your next chapter.',
    url: '/',
    siteName: SITE_NAME,
    locale: 'en_IN',
    type: 'website',
    images: [
      {
        url: '/images/edunex-logo-transparent.png',
        alt: 'EduNex logo',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: DEFAULT_TITLE,
    description:
      'Admission guidance, practical training, and placement support for your next chapter.',
    images: ['/images/edunex-logo-transparent.png'],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const clerkKey =
    process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY ||
    process.env.CLERK_PUBLISHABLE_KEY;

  const content = clerkKey ? (
    <ClerkProvider
      publishableKey={clerkKey}
      proxyUrl={process.env.CLERK_PROXY_URL || undefined}
      appearance={{
        variables: {
          colorPrimary: '#f87915',
          colorForeground: '#153b5d',
          colorMutedForeground: '#667889',
          colorBackground: '#fffdf8',
          colorInput: '#fffdf8',
          colorInputForeground: '#153b5d',
          colorNeutral: '#d1dde1',
          borderRadius: '0.75rem',
          fontFamily: 'DM Sans, sans-serif',
        },
        elements: {
          card: 'shadow-lg border border-[#d1dde1]',
          headerTitle: 'font-extrabold tracking-tight',
          formButtonPrimary: 'bg-[#f87915] hover:bg-[#e8680c]',
          footerActionLink: 'text-[#0d7f8d]',
        },
      }}
    >
      {children}
    </ClerkProvider>
  ) : (
    children
  );

  const organizationJsonLd = buildOrganizationJsonLd();

  return (
    <html lang="en">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        {content}
      </body>
    </html>
  );
}