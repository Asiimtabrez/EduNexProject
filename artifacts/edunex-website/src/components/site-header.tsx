'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, ChevronDown, ChevronRight, Menu, X } from 'lucide-react';
import { SHOW_JOBS_PAGE } from '@/lib/features';
import type { CourseMode } from '@/lib/courses';

const edunexLogo = '/images/edunex-logo-transparent.png';

interface CourseItem {
  name: string;
  url: string;
}

const coursesData: Record<'regular' | 'online' | 'distance', CourseItem[]> = {
  regular: [
    { name: 'BCA', url: 'https://gamma.app/docs/1-BCA--jxeu5dvmu43amme' },
    { name: 'BBA', url: 'https://gamma.app/docs/1-BBA--lto0rpwru1pxh68?mode=doc' },
    { name: 'B.Tech', url: 'https://gamma.app/docs/1-BTech--lukqu7xki50c8n8?mode=doc' },
    { name: 'MBA', url: 'https://gamma.app/docs/1-MBA--9pgmq6yzhffq1os?mode=doc' },
    { name: 'MCA', url: 'https://gamma.app/docs/1-MCA--7llmrzzrq0inyjq?mode=doc' },
    { name: 'B.A', url: 'https://gamma.app/docs/1-BA--e7ml5r5zs8hb317?mode=doc' },
    { name: 'B.Com', url: 'https://gamma.app/docs/BCom--7qqztefzy1oi9xa?mode=doc' },
    { name: 'B.Sc Nursing', url: 'https://gamma.app/docs/1-BSc-Nursing--sn4rhsrp7b42yek?mode=doc' },
    { name: 'B.Pharma', url: 'https://gamma.app/docs/1-BPharma--y378al1oulduhv1?mode=doc' },
  ],
  online: [
    { name: 'BCA', url: 'https://gamma.app/docs/1-BCA--jxeu5dvmu43amme' },
    { name: 'BBA', url: 'https://gamma.app/docs/1-BBA--lto0rpwru1pxh68?mode=doc' },
    { name: 'B.A', url: 'https://gamma.app/docs/1-BA--e7ml5r5zs8hb317?mode=doc' },
    { name: 'MBA', url: 'https://gamma.app/docs/1-MBA--9pgmq6yzhffq1os?mode=doc?mode=online' },
    { name: 'MCA', url: 'https://gamma.app/docs/1-MCA--7llmrzzrq0inyjq?mode=doc?mode=online' },
    { name: 'B.Com', url: 'https://gamma.app/docs/BCom--7qqztefzy1oi9xa?mode=doc' },
  ],
  distance: [
    { name: 'BCA', url: 'https://gamma.app/docs/1-BCA--jxeu5dvmu43amme' },
    { name: 'BBA', url: 'https://gamma.app/docs/1-BBA--lto0rpwru1pxh68?mode=doc' },
    { name: 'B.A', url: 'https://gamma.app/docs/1-BA--e7ml5r5zs8hb317?mode=doc' },
    { name: 'B.Com', url: 'https://gamma.app/docs/BCom--7qqztefzy1oi9xa?mode=doc' },
    { name: 'MBA', url: 'https://gamma.app/docs/1-MBA--9pgmq6yzhffq1os?mode=doc' },
    { name: 'MCA', url: 'https://gamma.app/docs/1-MCA--7llmrzzrq0inyjq?mode=doc' },
  ],
};

const courseCategories: { key: CourseMode; label: string; href: string }[] = [
  { key: 'regular', label: 'Regular Course', href: '/courses/regular' },
  { key: 'online', label: 'Online Course', href: '/courses/online' },
  { key: 'distance', label: 'Distance Course', href: '/courses/distance' },
];

interface SiteHeaderProps {
  currentPath?: string;
}

export function SiteHeader({ currentPath }: SiteHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [openedByClick, setOpenedByClick] = useState(false);
  const initialCategory: CourseMode = currentPath?.startsWith('/courses/regular')
    ? 'regular'
    : currentPath?.startsWith('/courses/distance')
      ? 'distance'
      : 'online';
  const [activeCategory, setActiveCategory] = useState<CourseMode>(initialCategory);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setDropdownOpen(false);
        setOpenedByClick(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDropdownOpen(false);
        setOpenedByClick(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const isCourseRoute = Boolean(currentPath?.startsWith('/courses'));

  const closeMenus = () => {
    setMenuOpen(false);
    setDropdownOpen(false);
    setOpenedByClick(false);
  };

  return (
    <header className="topbar">
      <div className="container-wide nav-wrap">
        <Link
          className="brand-lockup"
          href="/"
          data-testid="link-brand"
          onClick={() => {
            setMenuOpen(false);
            setDropdownOpen(false);
          }}
        >
          <img src={edunexLogo} alt="EduNex" />
        </Link>

        <button
          className="mobile-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
          data-testid="button-mobile-menu"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav
          className={`nav-links ${menuOpen ? 'open' : ''}`}
          aria-label="Main navigation"
        >
          <Link
            href="/"
            onClick={() => {
              setMenuOpen(false);
              setDropdownOpen(false);
            }}
            data-testid="link-nav-home"
            style={currentPath === '/' ? { color: 'hsl(var(--accent))', fontWeight: 800 } : undefined}
          >
            Home
          </Link>

          <Link
            href="/about"
            onClick={() => {
              setMenuOpen(false);
              setDropdownOpen(false);
            }}
            data-testid="link-nav-about"
            style={currentPath === '/about' ? { color: 'hsl(var(--accent))', fontWeight: 800 } : undefined}
          >
            About
          </Link>

          {/* ================= COURSE DROPDOWN (Matches Mockup) ================= */}
          <div
            ref={dropdownRef}
            className="nav-dropdown-wrap"
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={() => {
              if (!openedByClick) {
                setDropdownOpen(false);
              }
            }}
          >
            <button
              type="button"
              className={`nav-dropdown-trigger ${dropdownOpen ? 'open' : ''}`}
              onClick={() => {
                if (!dropdownOpen || !openedByClick) {
                  setDropdownOpen(true);
                  setOpenedByClick(true);
                } else {
                  setDropdownOpen(false);
                  setOpenedByClick(false);
                }
              }}
              aria-expanded={dropdownOpen}
              data-testid="button-nav-course-dropdown"
              style={isCourseRoute ? { color: 'hsl(var(--accent))', fontWeight: 800 } : undefined}
            >
              <span>COURSE</span>
              <ChevronDown size={14} />
            </button>

            {dropdownOpen && (
              <div
                className="course-dropdown-menu"
                role="menu"
                aria-label="Course categories"
              >
                {/* Left Categories List */}
                <div className="course-category-list">
                  {courseCategories.map((category) => (
                    <Link
                      key={category.key}
                      href={category.href}
                      className={`course-cat-item ${activeCategory === category.key ? 'active' : ''}`}
                      onMouseEnter={() => setActiveCategory(category.key)}
                      onFocus={() => setActiveCategory(category.key)}
                      onClick={closeMenus}
                      data-testid={`button-cat-${category.key}`}
                    >
                      <span>{category.label}</span>
                      <ChevronRight size={15} />
                    </Link>
                  ))}
                </div>

                {/* Right Courses Flyout */}
                <div className="course-submenu-flyout" role="menu">
                  {coursesData[activeCategory].map((course) => (
                    <a
                      key={course.name}
                      href={course.url}
                      target={course.url.startsWith('http') ? '_blank' : '_self'}
                      rel="noreferrer"
                      className="course-flyout-item"
                      onClick={closeMenus}
                      data-testid={`link-subcourse-${course.name.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                    >
                      {course.name}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* ================= JOBS NAV LINK (Matches Mockup) ================= */}
          {SHOW_JOBS_PAGE && (
            <Link
              href="/jobs"
              className="nav-link-jobs"
              onClick={() => {
                setMenuOpen(false);
                setDropdownOpen(false);
              }}
              data-testid="link-nav-jobs"
              style={currentPath === '/jobs' ? { color: 'hsl(var(--accent))', fontWeight: 800 } : undefined}
            >
              JOBS
            </Link>
          )}

          <Link
            href="/#services"
            onClick={() => {
              setMenuOpen(false);
              setDropdownOpen(false);
            }}
            data-testid="link-nav-services"
          >
            Services
          </Link>

          <Link
            href="/#how-it-works"
            onClick={() => {
              setMenuOpen(false);
              setDropdownOpen(false);
            }}
            data-testid="link-nav-how-it-works"
          >
            How it works
          </Link>

          <Link
            href="/#vlog"
            onClick={() => {
              setMenuOpen(false);
              setDropdownOpen(false);
            }}
            data-testid="link-nav-vlog"
          >
            Vlog
          </Link>

          <Link
            href="/#enquire"
            className="nav-cta"
            onClick={() => {
              setMenuOpen(false);
              setDropdownOpen(false);
            }}
            data-testid="button-nav-enquire"
          >
            Start a conversation <ArrowUpRight />
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default SiteHeader;
