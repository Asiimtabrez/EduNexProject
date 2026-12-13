import type { Metadata } from 'next';
import { courseContent, type CourseMode } from '@/lib/courses';

export const SITE_NAME = 'EduNex';
export const DEFAULT_TITLE = 'EduNex | Admission, Training and Placement in Kishanganj';
export const DEFAULT_DESCRIPTION =
  'EduNex supports students in Kishanganj, Bihar with admission guidance, practical skill training, and placement support across Regular, Online, and Distance programmes.';

export const DEFAULT_KEYWORDS = [
  'EduNex',
  'EduNex Kishanganj',
  'admission guidance Kishanganj',
  'career counseling Bihar',
  'BCA admission Kishanganj',
  'BBA MBA MCA B.Tech B.Sc Nursing',
  'online degree courses India',
  'distance education Bihar',
  'skill training and placement',
];

const DEFAULT_OG_IMAGE = '/images/edunex-logo-transparent.png';

export function getSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) {
    return explicit.replace(/\/+$/, '');
  }

  const netlifyUrl = process.env.URL?.trim();
  if (netlifyUrl) {
    return netlifyUrl.replace(/\/+$/, '');
  }

  const vercelUrl = process.env.VERCEL_URL?.trim();
  if (vercelUrl) {
    return `https://${vercelUrl.replace(/^https?:\/\//, '').replace(/\/+$/, '')}`;
  }

  const replitDomain = process.env.REPLIT_DEV_DOMAIN?.trim();
  if (replitDomain) {
    return `https://${replitDomain.replace(/^https?:\/\//, '').replace(/\/+$/, '')}`;
  }

  return 'http://localhost:3000';
}

interface PageMetadataOptions {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  noIndex?: boolean;
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords,
  noIndex = false,
}: PageMetadataOptions): Metadata {
  return {
    title,
    description,
    keywords: keywords ? [...DEFAULT_KEYWORDS, ...keywords] : DEFAULT_KEYWORDS,
    alternates: {
      canonical: path,
    },
    robots: noIndex
      ? { index: false, follow: false }
      : {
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
      title,
      description,
      url: path,
      siteName: SITE_NAME,
      locale: 'en_IN',
      type: 'website',
      images: [
        {
          url: DEFAULT_OG_IMAGE,
          alt: `${SITE_NAME} logo`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [DEFAULT_OG_IMAGE],
    },
  };
}

export function buildOrganizationJsonLd() {
  const siteUrl = getSiteUrl();

  return {
    '@context': 'https://schema.org',
    '@type': 'EducationalOrganization',
    name: SITE_NAME,
    url: siteUrl,
    logo: `${siteUrl}${DEFAULT_OG_IMAGE}`,
    description: DEFAULT_DESCRIPTION,
    email: 'edunexofficialkne@gmail.com',
    telephone: '+91-6206976517',
    founder: {
      '@type': 'Person',
      name: 'Asim Tabrez',
      jobTitle: 'Founder & Managing Director',
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Kishanganj',
      addressRegion: 'Bihar',
      addressCountry: 'IN',
    },
    areaServed: ['Kishanganj', 'Bihar', 'India'],
    sameAs: [
      'https://www.facebook.com/share/14tzcBEGtP1/',
      'https://www.instagram.com/edunex__official?stkn=MTJzN2g5M3VzbGt2bQ==',
      'https://wa.me/916206976517',
    ],
  };
}

export function buildCourseListJsonLd(mode: CourseMode) {
  const siteUrl = getSiteUrl();
  const info = courseContent[mode];
  const courses = info.courses.filter((course) => course.name !== 'And More');

  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: info.headline,
    description: info.pageDescription,
    url: `${siteUrl}/courses/${mode}`,
    numberOfItems: courses.length,
    itemListElement: courses.map((course, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'Course',
        name: course.name,
        description: course.description,
        educationalLevel: course.level,
        courseMode: info.label,
        provider: {
          '@type': 'EducationalOrganization',
          name: SITE_NAME,
          url: siteUrl,
        },
      },
    })),
  };
}
