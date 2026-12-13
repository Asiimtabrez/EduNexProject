import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Database,
  Eye,
  FileCheck,
  Lock,
  Mail,
  MapPin,
  Phone,
  Scale,
  Shield,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import SiteHeader from '@/components/site-header';
import SiteFooter from '@/components/site-footer';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Privacy Policy',
  description:
    'Read how EduNex collects, protects, and uses student inquiry and counseling information in Kishanganj, Bihar.',
  path: '/privacy',
});

export default function PrivacyPage() {
  return (
    <div className="policy-shell">
      <SiteHeader currentPath="/privacy" />

      {/* ================= HERO ================= */}
      <section className="policy-hero">
        <div className="container-wide">
          <nav className="policy-breadcrumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>Privacy Policy</span>
          </nav>

          <span className="eyebrow">Trust & Transparency</span>
          <h1 className="display-heading">
            Privacy <span className="accent-word">Policy</span>
          </h1>
          <p className="policy-hero-subtitle">
            EduNex values your trust. This Privacy Policy details how we collect, use,
            protect, and manage your personal and academic information when you consult with
            us or use our educational platform.
          </p>

          <div className="policy-meta-bar">
            <span className="policy-meta-pill">
              <ShieldCheck size={14} /> Last Updated: January 2026
            </span>
            <span className="policy-meta-pill">
              <Lock size={14} /> Strict Zero-Spam / Zero-Sale Policy
            </span>
            <span className="policy-meta-pill">
              <FileCheck size={14} /> Compliant with Indian Data Protection Rules
            </span>
          </div>
        </div>
      </section>

      {/* ================= CONTENT BODY ================= */}
      <main className="policy-body-wrap">
        <div className="container-wide policy-layout">
          {/* Table of Contents Sticky Sidebar */}
          <aside className="policy-toc" aria-label="Table of contents">
            <h3 className="policy-toc-title">Quick Navigation</h3>
            <ul className="policy-toc-list">
              <li>
                <a href="#commitment">1. Our Privacy Commitment</a>
              </li>
              <li>
                <a href="#collection">2. Information We Collect</a>
              </li>
              <li>
                <a href="#usage">3. How We Use Your Data</a>
              </li>
              <li>
                <a href="#no-sale">4. Zero-Data-Selling Policy</a>
              </li>
              <li>
                <a href="#sharing">5. Authorized Disclosures</a>
              </li>
              <li>
                <a href="#security">6. Data Security & Storage</a>
              </li>
              <li>
                <a href="#rights">7. Student Rights & Control</a>
              </li>
              <li>
                <a href="#cookies">8. Cookies & Analytics</a>
              </li>
              <li>
                <a href="#third-parties">9. Third-Party Portals</a>
              </li>
              <li>
                <a href="#grievance">10. Grievance Officer</a>
              </li>
            </ul>
          </aside>

          {/* Policy Content Cards */}
          <article className="policy-content-article">
            {/* Section 1 */}
            <div className="policy-card" id="commitment">
              <div className="policy-card-head">
                <span className="policy-section-num">01</span>
                <h2>Our Privacy Commitment</h2>
              </div>
              <p>
                At EduNex, we believe that education guidance is a sacred relationship built on integrity.
                When you share your personal background, academic transcripts, or career ambitions with us,
                we treat that information with the highest degree of confidentiality and professional care.
              </p>
              <p>
                This policy outlines our procedures regarding the collection, handling, and security of information
                gathered across our website, counseling desks, and direct messaging channels.
              </p>
            </div>

            {/* Section 2 */}
            <div className="policy-card" id="collection">
              <div className="policy-card-head">
                <span className="policy-section-num">02</span>
                <h2>Information We Collect</h2>
              </div>
              <p>
                We only collect information that is strictly necessary to evaluate your eligibility, counsel you
                on degree options, assist your university admissions, or support your training and placement.
              </p>
              <ul className="policy-list">
                <li>
                  <strong>Contact Details:</strong> Full name, email address, telephone/WhatsApp number, residential
                  address, and city/state (e.g., Kishanganj, Bihar).
                </li>
                <li>
                  <strong>Academic Profile:</strong> Prior educational qualifications, board/university names,
                  marks/percentages, year of passing, and target course interests (e.g., BCA, BBA, B.Tech, MBA, MCA, BA).
                </li>
                <li>
                  <strong>Counseling Inquiries:</strong> Mode preferences (Regular, Distance, Online), budget preferences,
                  and specific career goals.
                </li>
                <li>
                  <strong>Identity Proofs (Admissions Only):</strong> Copies of Aadhar, 10th/12th marksheets, and passport-size
                  photographs provided voluntarily for university application submission.
                </li>
              </ul>
            </div>

            {/* Section 3 */}
            <div className="policy-card" id="usage">
              <div className="policy-card-head">
                <span className="policy-section-num">03</span>
                <h2>How We Use Your Information</h2>
              </div>
              <p>Your data is used strictly for the following educational objectives:</p>
              <ul className="policy-list">
                <li>Providing customized course recommendations matching your qualifications.</li>
                <li>Processing formal application forms for partner universities upon your authorization.</li>
                <li>Sending semester exam alerts, admission confirmation notifications, and university circulars.</li>
                <li>Enrolling you into EduNex skill development workshops and evaluation projects.</li>
                <li>Connecting you with verified interview opportunities and corporate placement drives.</li>
              </ul>
            </div>

            {/* Section 4 */}
            <div className="policy-card" id="no-sale">
              <div className="policy-card-head">
                <span className="policy-section-num">04</span>
                <h2>Zero Data Selling Policy</h2>
              </div>
              <p>
                <strong>We NEVER sell, trade, rent, or monetize your personal information.</strong> Unlike mass lead-generation
                platforms that sell student telephone numbers to telemarketers or loan agents, EduNex maintains an absolute,
                uncompromising prohibition on commercializing student data.
              </p>
              <div className="policy-callout">
                <Shield />
                <p>
                  <strong>EduNex Privacy Promise:</strong> You will never receive spam calls, unauthorized loan promotions,
                  or unsolicited advertisements from third-party brokers through EduNex.
                </p>
              </div>
            </div>

            {/* Section 5 */}
            <div className="policy-card" id="sharing">
              <div className="policy-card-head">
                <span className="policy-section-num">05</span>
                <h2>Authorized Disclosures</h2>
              </div>
              <p>Your information is shared only under the following strictly defined conditions:</p>
              <ul className="policy-list">
                <li>
                  <strong>With Admitting Universities:</strong> When you authorize EduNex to submit your admission application
                  to a specific UGC/AICTE-recognized university.
                </li>
                <li>
                  <strong>With Hiring Companies:</strong> When you participate in EduNex placement drives and request your resume
                  to be submitted for job interviews.
                </li>
                <li>
                  <strong>Legal Requirements:</strong> If mandated by law, court order, or competent regulatory authority in India.
                </li>
              </ul>
            </div>

            {/* Section 6 */}
            <div className="policy-card" id="security">
              <div className="policy-card-head">
                <span className="policy-section-num">06</span>
                <h2>Data Security & Storage</h2>
              </div>
              <p>
                EduNex employs robust administrative, technical, and physical safeguards to guard against unauthorized access,
                accidental loss, disclosure, or alteration of student records. Digital documents are stored on encrypted, access-restricted
                servers, and physical records in our Kishanganj counseling center are kept in secured archives.
              </p>
              <p>
                Student data is retained only for the duration necessary to complete your academic and placement lifecycle or
                to satisfy statutory institutional records requirements.
              </p>
            </div>

            {/* Section 7 */}
            <div className="policy-card" id="rights">
              <div className="policy-card-head">
                <span className="policy-section-num">07</span>
                <h2>Student Rights & Control</h2>
              </div>
              <p>As a student or parent interacting with EduNex, you hold full rights to:</p>
              <ul className="policy-list">
                <li>Access and review the personal information EduNex holds on your file.</li>
                <li>Request corrections or updates to your contact details or academic profile.</li>
                <li>Request deletion of your non-statutory counseling inquiry data at any time.</li>
                <li>Opt out of informational WhatsApp or email broadcasts with a single request.</li>
              </ul>
            </div>

            {/* Section 8 */}
            <div className="policy-card" id="cookies">
              <div className="policy-card-head">
                <span className="policy-section-num">08</span>
                <h2>Cookies & Analytics</h2>
              </div>
              <p>
                Our website utilizes standard, essential cookies and lightweight performance analytics to ensure website speed,
                proper layout presentation, and form functionality. We do not use intrusive spyware or third-party behavioral trackers.
              </p>
            </div>

            {/* Section 9 */}
            <div className="policy-card" id="third-parties">
              <div className="policy-card-head">
                <span className="policy-section-num">09</span>
                <h2>Third-Party Portals & Communication Tools</h2>
              </div>
              <p>
                For prompt communication and inquiry collection, we utilize trusted communication partners like Web3Forms
                and WhatsApp. We recommend reviewing their respective privacy policies when interacting through their platforms.
              </p>
            </div>

            {/* Section 10 */}
            <div className="policy-card" id="grievance">
              <div className="policy-card-head">
                <span className="policy-section-num">10</span>
                <h2>Grievance Redressal & Contact Officer</h2>
              </div>
              <p>
                If you have questions, feedback, or concerns regarding your privacy or wish to exercise your data rights,
                please reach out directly to our designated Grievance Officer:
              </p>

              <div className="contact-details" style={{ marginTop: '16px' }}>
                <span className="contact-detail">
                  <UserCheck /> <strong>Grievance Officer:</strong> Asim Tabrez (Director, EduNex)
                </span>
                <a className="contact-detail" href="mailto:edunexofficialkne@gmail.com">
                  <Mail /> edunexofficialkne@gmail.com
                </a>
                <a className="contact-detail" href="tel:+916206976517">
                  <Phone /> +91 62069 76517
                </a>
                <span className="contact-detail">
                  <MapPin /> EduNex Office, Kishanganj, Bihar - 855108
                </span>
              </div>

              <div className="policy-footer-nav">
                <Link href="/terms" className="text-link">
                  Read Terms & Conditions →
                </Link>
                <Link href="/about" className="text-link">
                  About Director & EduNex →
                </Link>
              </div>
            </div>
          </article>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
