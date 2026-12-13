import type { Metadata } from 'next';
import { ClerkProvider } from '@clerk/nextjs';
import '../index.css';

export const metadata: Metadata = {
  title: 'EduNex | Admission, training and placement in Kishanganj',
  description:
    'EduNex supports students in Kishanganj, Bihar with admission guidance, practical training, and placement support.',
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: 'EduNex | Admission, training and placement in Kishanganj',
    description:
      'Admission guidance, practical training, and placement support for your next chapter.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'EduNex | Admission, training and placement in Kishanganj',
    description:
      'Admission guidance, practical training, and placement support for your next chapter.',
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

  return (
    <html lang="en">
      <body>{content}</body>
    </html>
  );
}