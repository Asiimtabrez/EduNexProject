'use client';

import Link from 'next/link';
import { ArrowUpRight, Clock3 } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import {
  courseContent,
  getCourseDuration,
  getCourseImage,
  type CourseEntry,
  type CourseMode,
} from '@/lib/courses';

interface CourseGridProps {
  mode: CourseMode;
  courses?: CourseEntry[];
  onEnquire?: () => void;
}

const FALLBACK_BANNER =
  'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1000&q=85';

export function CourseGrid({ mode, courses, onEnquire }: CourseGridProps) {
  const modeInfo = courseContent[mode];
  const items = courses ?? modeInfo.courses;

  return (
    <div className="course-grid">
      {items.map((course, index) => {
        const isExternal = course.url.startsWith('http');
        const courseUrl = isExternal
          ? course.url
          : typeof window !== 'undefined'
            ? `${window.location.origin}${course.url}`
            : course.url;
        const whatsappMessage = `Hello EduNex, I would like to know more about ${course.name} (${modeInfo.label} mode). Course details: ${courseUrl}`;

        return (
          <article className="course-card" key={`${mode}-${course.name}-${index}`}>
            <div className="course-card-banner">
              <img
                src={getCourseImage(course.name)}
                alt={`${course.name} course banner`}
                loading="lazy"
                onError={(event) => {
                  event.currentTarget.src = FALLBACK_BANNER;
                }}
              />
            </div>

            <div className="course-card-content">
              <div className="course-card-badges">
                <span className="course-card-badge">
                  <Clock3 size={15} aria-hidden="true" />
                  {getCourseDuration(course.name, course.level)}
                </span>
                <span className="course-card-badge">{modeInfo.label}</span>
              </div>

              <h3>{course.name}</h3>
              <p>{course.description}</p>

              <div className="course-card-actions">
                {onEnquire ? (
                  <button type="button" className="course-card-info" onClick={onEnquire}>
                    <span aria-hidden="true">ⓘ</span> Inquiry Now
                  </button>
                ) : (
                  <Link href="/#enquire" className="course-card-info">
                    <span aria-hidden="true">ⓘ</span> Inquiry Now
                  </Link>
                )}

                <button
                  type="button"
                  className="course-card-whatsapp"
                  onClick={() => {
                    window.open(
                      `https://wa.me/916206976517?text=${encodeURIComponent(whatsappMessage)}`,
                      '_blank',
                      'noopener,noreferrer',
                    );
                  }}
                  aria-label={`Enquire about ${course.name} on WhatsApp`}
                >
                  <FaWhatsapp aria-hidden="true" /> Contact Now
                </button>
              </div>

              {isExternal ? (
                <a
                  href={course.url}
                  className="course-enquire"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View Course Details <ArrowUpRight size={19} />
                </a>
              ) : (
                <Link href={course.url} className="course-enquire">
                  View Course Details <ArrowUpRight size={19} />
                </Link>
              )}
            </div>
          </article>
        );
      })}
    </div>
  );
}
