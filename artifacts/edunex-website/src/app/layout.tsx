import type { Metadata } from 'next';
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
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}