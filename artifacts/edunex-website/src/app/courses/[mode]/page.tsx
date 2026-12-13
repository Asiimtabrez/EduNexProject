import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowUpRight } from 'lucide-react';
import SiteHeader from '@/components/site-header';
import SiteFooter from '@/components/site-footer';
import { CourseGrid } from '@/components/course-grid';
import { courseContent, isCourseMode, type CourseMode } from '@/lib/courses';
import { buildCourseListJsonLd, buildPageMetadata } from '@/lib/seo';

const COURSE_MODES: CourseMode[] = ['regular', 'online', 'distance'];

export function generateStaticParams() {
  return COURSE_MODES.map((mode) => ({ mode }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ mode: string }>;
}): Promise<Metadata> {
  const { mode } = await params;
  if (!isCourseMode(mode)) {
    return buildPageMetadata({
      title: 'Courses',
      description: 'Explore Regular, Online, and Distance programmes guided by EduNex.',
      path: '/courses',
      noIndex: true,
    });
  }
  const info = courseContent[mode];
  return buildPageMetadata({
    title: info.headline,
    description: info.pageDescription,
    path: `/courses/${mode}`,
    keywords: [
      `${info.label} courses`,
      `${info.label} degree admission Bihar`,
      `${info.label} BCA BBA B.Tech MBA MCA`,
    ],
  });
}

export default async function CourseModePage({
  params,
}: {
  params: Promise<{ mode: string }>;
}) {
  const { mode } = await params;

  if (!isCourseMode(mode)) {
    notFound();
  }

  const activeInfo = courseContent[mode];
  const displayCourses = activeInfo.courses.filter((course) => course.name !== 'And More');
  const courseListJsonLd = buildCourseListJsonLd(mode);

  return (
    <div className="policy-shell">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(courseListJsonLd) }}
      />
      <SiteHeader currentPath={`/courses/${mode}`} />

      <section className="policy-hero">
        <div className="container-wide">
          <nav className="policy-breadcrumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href="/#courses">Courses</Link>
            <span>/</span>
            <span>{activeInfo.label} Course</span>
          </nav>

          <span className="eyebrow">COURSES AT EDUNEX · {activeInfo.label.toUpperCase()} MODE</span>
          <h1 className="display-heading">
            {activeInfo.label} <span className="accent-word">Courses</span>
          </h1>
          <p className="policy-hero-subtitle">{activeInfo.pageDescription}</p>
        </div>
      </section>

      <section className="section-space courses-section">
        <div className="container-wide">
          <div className="course-mode-tabs" role="navigation" aria-label="Course learning modes">
            {COURSE_MODES.map((tabMode) => {
              const TabIcon = courseContent[tabMode].icon;
              const isActive = tabMode === mode;

              return (
                <Link
                  key={tabMode}
                  href={`/courses/${tabMode}`}
                  className={`course-mode-tab ${isActive ? 'active' : ''}`}
                  aria-current={isActive ? 'page' : undefined}
                  data-testid={`link-course-mode-${tabMode}`}
                >
                  <TabIcon size={22} />
                  <span>
                    <strong>{courseContent[tabMode].label}</strong>
                    <small>{courseContent[tabMode].subtitle}</small>
                  </span>
                </Link>
              );
            })}
          </div>

          <CourseGrid mode={mode} courses={displayCourses} />

          <div className="courses-bottom-cta">
            <div>
              <span className="eyebrow">Not sure what to choose?</span>
              <h3>Let EduNex help you find the right course.</h3>
              <p>
                Tell us about your qualification, interests and career goals. We&apos;ll help you
                explore suitable {activeInfo.label.toLowerCase()} options.
              </p>
            </div>

            <Link href="/#enquire" className="primary-button">
              Talk to EduNex
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
