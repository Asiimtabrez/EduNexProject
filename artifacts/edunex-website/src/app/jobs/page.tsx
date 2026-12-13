'use client';

import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowRight,
  Briefcase,
  Building2,
  CheckCircle2,
  Clock,
  ExternalLink,
  GraduationCap,
  MapPin,
  Phone,
  Search,
  Sparkles,
  Users,
} from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import SiteHeader from '@/components/site-header';
import SiteFooter from '@/components/site-footer';
import { SHOW_JOBS_PAGE } from '@/lib/features';

interface JobOpening {
  id: string;
  title: string;
  company: string;
  location: string;
  type: string;
  eligibility: string;
  salary: string;
  deadline: string;
  badge?: string;
}

const jobOpenings: JobOpening[] = [
  {
    id: '1',
    title: 'Junior QA Engineer / Automation Tester',
    company: 'Partner Tech Solutions',
    location: 'Patna / Remote / Hybrid',
    type: 'Full-time',
    eligibility: 'BCA / B.Tech / MCA / B.Sc IT (Trained at EduNex)',
    salary: '₹3.2 - ₹4.8 LPA',
    deadline: 'Session 2026',
    badge: 'Urgent Hiring',
  },
  {
    id: '2',
    title: 'Frontend React Developer Trainee',
    company: 'Fintech Innovations Labs',
    location: 'Kolkata / Noida / Remote',
    type: 'Full-time',
    eligibility: 'BCA / B.Tech / MCA with HTML, CSS, React skills',
    salary: '₹3.6 - ₹5.2 LPA',
    deadline: 'Session 2026',
    badge: 'EduNex Exclusive',
  },
  {
    id: '3',
    title: 'Business Development & Sales Executive',
    company: 'Global EdTech Enterprises',
    location: 'Kishanganj / Purnea / Siliguri',
    type: 'Full-time',
    eligibility: 'BBA / MBA / B.Com / Any Graduate',
    salary: '₹2.8 - ₹4.5 LPA + Incentives',
    deadline: 'Open Drive',
  },
  {
    id: '4',
    title: 'Accounts & Taxation Associate',
    company: 'National Advisory Partners',
    location: 'Kishanganj / Patna',
    type: 'Full-time',
    eligibility: 'B.Com / MBA Finance / M.Com with Tally knowledge',
    salary: '₹2.5 - ₹3.8 LPA',
    deadline: 'Session 2026',
  },
  {
    id: '5',
    title: 'Content & Digital Media Specialist',
    company: 'Creative Media Works',
    location: 'Remote / Hybrid',
    type: 'Full-time / Part-time',
    eligibility: 'BA / BJMC / Any creative graduate',
    salary: '₹2.4 - ₹3.6 LPA',
    deadline: 'Immediate',
  },
  {
    id: '6',
    title: 'IT Support & Network Operations Executive',
    company: 'CloudInfra Systems',
    location: 'Patna / Siliguri',
    type: 'Full-time',
    eligibility: 'BCA / B.Sc Computer Science / Diploma CS',
    salary: '₹2.8 - ₹4.0 LPA',
    deadline: 'Open Drive',
  },
];

export default function JobsPage() {
  if (!SHOW_JOBS_PAGE) {
    notFound();
  }

  return (
    <div className="policy-shell">
      <SiteHeader currentPath="/jobs" />

      {/* ================= HERO ================= */}
      <section className="policy-hero">
        <div className="container-wide">
          <nav className="policy-breadcrumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>Jobs & Placement Cell</span>
          </nav>

          <span className="eyebrow">CAREERS & RECRUITMENT DRIVES</span>
          <h1 className="display-heading">
            EduNex <span className="accent-word">Jobs & Placements</span>
          </h1>
          <p className="policy-hero-subtitle">
            Connecting ambitious students in Kishanganj and Bihar with corporate hiring partners,
            interview opportunities, and high-growth careers across India.
          </p>

          <div className="policy-meta-bar">
            <span className="policy-meta-pill">
              <Briefcase size={14} /> 50+ Hiring Partners
            </span>
            <span className="policy-meta-pill">
              <Users size={14} /> 100% Placement Assistance
            </span>
            <span className="policy-meta-pill">
              <Building2 size={14} /> On-Campus & Remote Drives
            </span>
          </div>
        </div>
      </section>

      {/* ================= MAIN CONTENT ================= */}
      <main className="policy-body-wrap">
        <div className="container-wide">
          {/* Overview Strip */}
          <div className="director-highlights" style={{ gridTemplateColumns: 'repeat(4, 1fr)', padding: '24px' }}>
            <div className="director-stat">
              <strong>₹4.2 LPA</strong>
              <span>Average Package</span>
            </div>
            <div className="director-stat">
              <strong>95%+</strong>
              <span>Interview Placement Rate</span>
            </div>
            <div className="director-stat">
              <strong>50+</strong>
              <span>Recruiting Companies</span>
            </div>
            <div className="director-stat">
              <strong>1:1</strong>
              <span>Mock Interview Training</span>
            </div>
          </div>

          {/* Job Listings Grid */}
          <div style={{ marginTop: '50px' }}>
            <div className="section-heading">
              <div>
                <span className="eyebrow">Active Drives</span>
                <h2 className="display-heading">
                  Latest <span className="accent-word">Opportunities</span> for Students
                </h2>
              </div>
              <p className="body-copy">
                Explore open positions exclusively facilitated through EduNex career services.
                EduNex students receive direct interview shortlist preference.
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))', gap: '24px', marginTop: '30px' }}>
              {jobOpenings.map((job) => (
                <div
                  key={job.id}
                  style={{
                    padding: '28px',
                    borderRadius: '22px',
                    background: 'hsl(var(--card))',
                    border: '1px solid hsl(var(--border))',
                    boxShadow: 'var(--shadow-sm)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  }}
                >
                  <div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '10px', marginBottom: '12px' }}>
                      <span
                        style={{
                          fontSize: '0.72rem',
                          fontWeight: 800,
                          padding: '4px 10px',
                          borderRadius: '12px',
                          background: job.badge ? 'hsl(var(--accent) / 0.12)' : 'hsl(var(--secondary) / 0.1)',
                          color: job.badge ? 'hsl(var(--accent))' : 'hsl(var(--secondary))',
                          textTransform: 'uppercase',
                        }}
                      >
                        {job.badge || job.type}
                      </span>
                      <span style={{ fontSize: '0.75rem', color: 'hsl(var(--muted-foreground))' }}>
                        {job.deadline}
                      </span>
                    </div>

                    <h3 style={{ margin: '0 0 6px', fontFamily: 'var(--app-font-serif)', fontSize: '1.25rem', fontWeight: 800 }}>
                      {job.title}
                    </h3>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'hsl(var(--secondary))', fontWeight: 700, fontSize: '0.88rem', marginBottom: '14px' }}>
                      <Building2 size={16} /> {job.company}
                    </div>

                    <div style={{ display: 'grid', gap: '8px', fontSize: '0.82rem', color: 'hsl(var(--muted-foreground))', marginBottom: '20px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <MapPin size={15} style={{ color: 'hsl(var(--accent))' }} /> {job.location}
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <GraduationCap size={15} style={{ color: 'hsl(var(--accent))' }} /> {job.eligibility}
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700, color: 'hsl(var(--foreground))' }}>
                        <Clock size={15} style={{ color: 'hsl(var(--secondary))' }} /> Salary: {job.salary}
                      </div>
                    </div>
                  </div>

                  <a
                    href={`https://wa.me/916206976517?text=Hello%20EduNex%2C%20I%20want%20to%20apply%20for%20the%20job%3A%20${encodeURIComponent(job.title)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="button-primary"
                    style={{ textAlign: 'center', justifyContent: 'center' }}
                  >
                    Apply via EduNex Placement Cell <ArrowRight size={15} />
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Placement Support Services */}
          <div style={{ marginTop: '70px' }}>
            <div className="section-heading">
              <div>
                <span className="eyebrow">How We Prepare You</span>
                <h2 className="display-heading">
                  Comprehensive <span className="accent-word">Career Support</span>
                </h2>
              </div>
            </div>

            <div className="about-values-grid">
              <div className="about-value-card">
                <div className="about-value-icon">
                  <CheckCircle2 size={24} />
                </div>
                <h3>ATS Resume Optimization</h3>
                <p>
                  We craft high-impact resumes tailored to pass automated recruitment filters and showcase your projects effectively.
                </p>
              </div>

              <div className="about-value-card">
                <div className="about-value-icon">
                  <Users size={24} />
                </div>
                <h3>1:1 Mock Interviews</h3>
                <p>
                  Practice technical rounds and HR behavioral discussions with experienced software professionals and hiring managers.
                </p>
              </div>

              <div className="about-value-card">
                <div className="about-value-icon">
                  <Sparkles size={24} />
                </div>
                <h3>Direct Placement Drives</h3>
                <p>
                  Take advantage of on-campus and virtual hiring drives arranged specifically for EduNex enrolled students.
                </p>
              </div>
            </div>
          </div>

          {/* Placement Contact Banner */}
          <div className="vlog-contact-strip" style={{ marginTop: '70px' }}>
            <div>
              <span className="eyebrow">EMPLOYERS & CANDIDATES</span>
              <strong>Are you an Employer or Student looking for placement?</strong>
              <p className="body-copy" style={{ margin: '6px 0 0', fontSize: '0.9rem' }}>
                Contact our Kishanganj Placement Desk for recruitment tie-ups or career counseling.
              </p>
            </div>

            <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
              <a
                href="https://wa.me/916206976517?text=Hello%20EduNex%2C%20I%20want%20to%20inquire%20about%20Job%20Placements"
                target="_blank"
                rel="noreferrer"
                className="button-primary"
              >
                <FaWhatsapp size={16} /> Placement Cell WhatsApp
              </a>

              <a href="tel:+916206976517" className="button-quiet">
                <Phone size={15} /> Call Placement Desk
              </a>
            </div>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
