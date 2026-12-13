import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  Award,
  BookOpen,
  BriefcaseBusiness,
  Building2,
  CheckCircle2,
  GraduationCap,
  HeartHandshake,
  MapPin,
  MessageSquare,
  Phone,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';
import SiteHeader from '@/components/site-header';
import SiteFooter from '@/components/site-footer';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'About EduNex — Admission, Training & Placement Guidance',
  description:
    'Learn about EduNex in Kishanganj, Bihar, led by Founder & Managing Director Asim Tabrez, helping students with university admissions, practical skill training, and career placement.',
  path: '/about',
  keywords: ['About EduNex', 'Asim Tabrez', 'education consultancy Kishanganj Bihar'],
});

export default function AboutPage() {
  return (
    <div className="policy-shell">
      <SiteHeader currentPath="/about" />

      {/* ================= HERO ================= */}
      <section className="policy-hero">
        <div className="container-wide">
          <nav className="policy-breadcrumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>About Us</span>
          </nav>

          <span className="eyebrow">Our Story & Leadership</span>
          <h1 className="display-heading">
            About <span className="accent-word">EduNex</span>
          </h1>
          <p className="policy-hero-subtitle">
            Bridging educational aspirations with practical career pathways in Kishanganj,
            Bihar and beyond. We bring admissions, hands-on skill training, and placement
            assistance together under one trusted roof.
          </p>

          <div className="policy-meta-bar">
            <span className="policy-meta-pill">
              <MapPin size={14} /> Headquartered in Kishanganj, Bihar
            </span>
            <span className="policy-meta-pill">
              <Award size={14} /> Recognized Education Advisory
            </span>
            <span className="policy-meta-pill">
              <Users size={14} /> 1,000+ Students Guided
            </span>
          </div>
        </div>
      </section>

      {/* ================= MAIN CONTENT ================= */}
      <main className="policy-body-wrap">
        <div className="container-wide">
          {/* ================= DIRECTOR'S SPOTLIGHT SECTION ================= */}
          <div className="director-card" id="director-desk">
            <div className="director-media-wrap">
              <div className="director-frame">
                <img
                  src="/images/director.jpg"
                  alt="Asim Tabrez - Director & Founder of EduNex"
                />
                <div className="director-verified-badge">
                  <ShieldCheck size={14} /> Director
                </div>
              </div>

              <div className="director-meta">
                <h2 className="director-name">Asim Tabrez</h2>
                <span className="director-title">Founder & Managing Director</span>
                <span className="director-location">
                  <MapPin size={13} /> EduNex · Kishanganj, Bihar
                </span>
              </div>
            </div>

            <div className="director-content">
              <div className="director-badge">
                <Sparkles size={14} /> Message from the Director
              </div>

              <h3>
                "Every student deserves a genuine plan, not just an admission form."
              </h3>

              <blockquote className="director-quote">
                “When a student from our hometown takes a bold step toward higher education,
                they aren't just changing their own future — they are lifting their entire family
                and inspiring an entire community. At EduNex, our mission is to stand beside you
                with absolute honesty and real support every single step of the way.”
              </blockquote>

              <p className="director-body">
                Welcome to EduNex. Growing up and working closely with students across Bihar
                and the Seemanchal region, I saw firsthand how many ambitious learners struggle
                simply because they lack accessible, honest guidance. Often, students are left
                confused between regular, online, and distance degrees, or fall victim to
                exorbitant consultancies with zero support after enrollment.
              </p>

              <p className="director-body">
                We founded EduNex to change that reality forever. We are not just an admission
                office — we are a dedicated mentorship hub. We personally evaluate your strengths,
                recommend UGC and AICTE-recognized colleges, provide industry-grade training in
                software, QA, and business tools, and work tirelessly with you until you secure a
                fulfilling job. My door and phone are always open to any student who has a dream
                and the willingness to work for it.
              </p>

              <div className="director-highlights">
                <div className="director-stat">
                  <strong>1,000+</strong>
                  <span>Students Counselled</span>
                </div>
                <div className="director-stat">
                  <strong>50+</strong>
                  <span>Partner Institutions</span>
                </div>
                <div className="director-stat">
                  <strong>100%</strong>
                  <span>Personal Attention</span>
                </div>
              </div>

              <div className="director-actions">
                <a
                  href="https://wa.me/916206976517"
                  className="button-primary"
                  target="_blank"
                  rel="noreferrer"
                  data-testid="button-director-whatsapp"
                >
                  <FaWhatsapp size={17} /> Talk with Director on WhatsApp
                </a>

                <a
                  href="tel:+916206976517"
                  className="button-quiet"
                  data-testid="button-director-call"
                >
                  <Phone size={15} /> Call: +91 62069 76517
                </a>
              </div>
            </div>
          </div>

          {/* ================= MISSION & VALUES ================= */}
          <div style={{ marginTop: '70px' }}>
            <div className="section-heading">
              <div>
                <span className="eyebrow">Our Foundation</span>
                <h2 className="display-heading">
                  What drives <span className="accent-word">EduNex</span> forward.
                </h2>
              </div>
              <p className="body-copy">
                We believe higher education guidance should be ethical, transparent, and tailored to
                the student’s reality — never a sales pitch.
              </p>
            </div>

            <div className="about-values-grid">
              <div className="about-value-card">
                <div className="about-value-icon">
                  <GraduationCap size={24} />
                </div>
                <h3>Personalized Admission Guidance</h3>
                <p>
                  From BCA, BBA, and B.Tech to MBA, MCA, and BA, we help students explore regular,
                  online, and distance programs with verified accreditation and clear fee breakdowns.
                </p>
              </div>

              <div className="about-value-card">
                <div className="about-value-icon">
                  <BookOpen size={24} />
                </div>
                <h3>Job-Ready Skills Training</h3>
                <p>
                  A degree gets you into the room; practical skills get you hired. We equip students
                  with hands-on tech stacks, software testing, office automation, and communication skills.
                </p>
              </div>

              <div className="about-value-card">
                <div className="about-value-icon">
                  <BriefcaseBusiness size={24} />
                </div>
                <h3>Active Placement Assistance</h3>
                <p>
                  We conduct resume workshops, mock interview sessions, and connect candidates with
                  our expanding network of hiring companies across India.
                </p>
              </div>

              <div className="about-value-card">
                <div className="about-value-icon">
                  <HeartHandshake size={24} />
                </div>
                <h3>Zero False Promises</h3>
                <p>
                  Honesty is our trademark. We present clear eligibility rules, transparent fee structures,
                  and realistic career expectations from day one.
                </p>
              </div>

              <div className="about-value-card">
                <div className="about-value-icon">
                  <Building2 size={24} />
                </div>
                <h3>Strong University Network</h3>
                <p>
                  Collaborations with leading UGC-approved universities across India, giving students from
                  Bihar access to world-class faculty and campus environments.
                </p>
              </div>

              <div className="about-value-card">
                <div className="about-value-icon">
                  <Users size={24} />
                </div>
                <h3>Continuous Mentorship</h3>
                <p>
                  Our relationship doesn’t end with admission. We support students throughout semester
                  exams, project submissions, and career milestones.
                </p>
              </div>
            </div>
          </div>

          {/* ================= CALL TO ACTION STRIP ================= */}
          <div className="vlog-contact-strip" style={{ marginTop: '70px' }}>
            <div>
              <span className="eyebrow">Start your journey today</span>
              <strong>Ready to choose your next educational step?</strong>
              <p className="body-copy" style={{ margin: '6px 0 0', fontSize: '0.9rem' }}>
                Visit our Kishanganj office or connect online for a free, 1-on-1 counseling session.
              </p>
            </div>

            <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
              <Link href="/#enquire" className="button-primary">
                Book Free Consultation <ArrowRight size={16} />
              </Link>
              <Link href="/#courses" className="button-quiet">
                Browse Courses
              </Link>
            </div>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
