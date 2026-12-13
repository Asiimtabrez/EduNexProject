import type { Metadata } from 'next';
import Link from 'next/link';
import {
  AlertCircle,
  Award,
  BookOpen,
  CheckCircle2,
  FileText,
  Mail,
  MapPin,
  Phone,
  Scale,
  ShieldCheck,
} from 'lucide-react';
import SiteHeader from '@/components/site-header';
import SiteFooter from '@/components/site-footer';
import { buildPageMetadata } from '@/lib/seo';

export const metadata: Metadata = buildPageMetadata({
  title: 'Terms & Conditions',
  description:
    'Review the Terms and Conditions for using EduNex admission guidance, skill training, and placement support services.',
  path: '/terms',
});

export default function TermsPage() {
  return (
    <div className="policy-shell">
      <SiteHeader currentPath="/terms" />

      {/* ================= HERO ================= */}
      <section className="policy-hero">
        <div className="container-wide">
          <nav className="policy-breadcrumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>Terms & Conditions</span>
          </nav>

          <span className="eyebrow">Legal & Compliance</span>
          <h1 className="display-heading">
            Terms & <span className="accent-word">Conditions</span>
          </h1>
          <p className="policy-hero-subtitle">
            These Terms and Conditions govern your engagement with EduNex for admission guidance,
            skill training, and placement support services. Please read them thoroughly before
            registering or enrolling.
          </p>

          <div className="policy-meta-bar">
            <span className="policy-meta-pill">
              <FileText size={14} /> Effective Date: January 1, 2026
            </span>
            <span className="policy-meta-pill">
              <Scale size={14} /> Jurisdiction: Kishanganj, Bihar
            </span>
            <span className="policy-meta-pill">
              <ShieldCheck size={14} /> Version 2.4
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
                <a href="#acceptance">1. Acceptance of Terms</a>
              </li>
              <li>
                <a href="#services">2. Scope of Services</a>
              </li>
              <li>
                <a href="#eligibility">3. Eligibility & Documents</a>
              </li>
              <li>
                <a href="#universities">4. University Disclaimers</a>
              </li>
              <li>
                <a href="#training">5. Training & Certifications</a>
              </li>
              <li>
                <a href="#placement">6. Placement Assistance</a>
              </li>
              <li>
                <a href="#fees">7. Fees & Payment Terms</a>
              </li>
              <li>
                <a href="#conduct">8. Student Code of Conduct</a>
              </li>
              <li>
                <a href="#liability">9. Limitation of Liability</a>
              </li>
              <li>
                <a href="#governing-law">10. Governing Law</a>
              </li>
              <li>
                <a href="#contact">11. Contact & Grievance</a>
              </li>
            </ul>
          </aside>

          {/* Policy Content Cards */}
          <article className="policy-content-article">
            {/* Section 1 */}
            <div className="policy-card" id="acceptance">
              <div className="policy-card-head">
                <span className="policy-section-num">01</span>
                <h2>Acceptance of Terms</h2>
              </div>
              <p>
                By accessing our website (EduNex), visiting our counseling center in Kishanganj,
                submitting an inquiry form, or registering for our educational programs, you agree
                to be bound by these Terms and Conditions. If you do not agree with any part of these
                terms, please refrain from using our services.
              </p>
              <p>
                EduNex reserves the right to review, update, and modify these terms periodically to
                reflect regulatory changes, partner university requirements, or operational adjustments.
                Continued use of our services following updates indicates full acceptance of the revised terms.
              </p>
            </div>

            {/* Section 2 */}
            <div className="policy-card" id="services">
              <div className="policy-card-head">
                <span className="policy-section-num">02</span>
                <h2>Scope of Services</h2>
              </div>
              <p>
                EduNex acts as a dedicated educational facilitator, career counseling bureau, and skill
                development institute. Our services encompass:
              </p>
              <ul className="policy-list">
                <li>
                  <strong>Admission Advisory:</strong> Personalized career counseling, profile evaluation,
                  university selection, and application assistance for Regular, Distance, and Online degree programs
                  (including BCA, BBA, B.Tech, MBA, MCA, BA, etc.).
                </li>
                <li>
                  <strong>Skill Development & Training:</strong> Hands-on technical, software development,
                  QA testing, digital literacy, and professional grooming workshops.
                </li>
                <li>
                  <strong>Placement Support:</strong> Resume development, mock interviews, aptitude prep,
                  and connecting candidates with participating hiring partners.
                </li>
              </ul>
            </div>

            {/* Section 3 */}
            <div className="policy-card" id="eligibility">
              <div className="policy-card-head">
                <span className="policy-section-num">03</span>
                <h2>Student Eligibility & Document Authenticity</h2>
              </div>
              <p>
                Candidates seeking admission support or course enrollments must meet the statutory
                minimum eligibility criteria established by the respective universities, boards, and regulatory
                councils (UGC, AICTE, AIU, etc.).
              </p>
              <p>
                Students are strictly required to provide authentic, accurate, and valid academic certificates,
                identity proofs, and photographs. EduNex strictly prohibits the submission of forged or altered
                credentials.
              </p>

              <div className="policy-callout">
                <AlertCircle />
                <p>
                  <strong>Important Notice:</strong> EduNex assumes zero liability for rejection or cancellation
                  of university admission if a candidate provides incorrect, misleading, or falsified documentation.
                </p>
              </div>
            </div>

            {/* Section 4 */}
            <div className="policy-card" id="universities">
              <div className="policy-card-head">
                <span className="policy-section-num">04</span>
                <h2>University Affiliations & Institutional Disclaimers</h2>
              </div>
              <p>
                EduNex facilitates candidate applications to UGC-approved, AICTE-accredited, and AIU-recognized
                institutions. However, students acknowledge that:
              </p>
              <ul className="policy-list">
                <li>
                  Admission grant, merit lists, entrance cutoffs, and seat allotments are under the sole jurisdiction
                  and discretion of the respective admitting university.
                </li>
                <li>
                  Syllabi, academic schedules, examination dates, results, and degree conferrals are governed strictly
                  by university regulations.
                </li>
                <li>
                  EduNex does not print, issue, or endorse unauthorized degrees or fake diplomas under any circumstances.
                </li>
              </ul>
            </div>

            {/* Section 5 */}
            <div className="policy-card" id="training">
              <div className="policy-card-head">
                <span className="policy-section-num">05</span>
                <h2>Training Programs & Certifications</h2>
              </div>
              <p>
                Enrollment into technical training programs (such as Frontend Development, QA Testing, and Digital Skills)
                requires regular attendance, completion of assigned lab projects, and adherence to institute schedules.
              </p>
              <p>
                Course completion certificates from EduNex are issued solely upon fulfilling attendance thresholds (minimum 80%)
                and successfully presenting the capstone evaluation project.
              </p>
            </div>

            {/* Section 6 */}
            <div className="policy-card" id="placement">
              <div className="policy-card-head">
                <span className="policy-section-num">06</span>
                <h2>Placement Assistance Guidelines</h2>
              </div>
              <p>
                EduNex offers comprehensive placement assistance, interview scheduling, and corporate referral support.
                We take immense pride in preparing our learners for industry demands.
              </p>
              <p>
                However, final selection, compensation package, offer letters, and employment tenure are governed solely
                by the recruiting company based on the candidate's performance in interviews, tests, and background verifications.
                EduNex does not operate as a job guarantor nor do we charge unauthorized commissions for job placements.
              </p>
            </div>

            {/* Section 7 */}
            <div className="policy-card" id="fees">
              <div className="policy-card-head">
                <span className="policy-section-num">07</span>
                <h2>Fee Structure & Refund Policy</h2>
              </div>
              <p>
                All university admission fees, examination fees, and registration dues must be deposited directly through
                official university payment gateways or verified channels as instructed in official admission letters.
              </p>
              <p>
                Institute training and service fees must be paid according to the agreed schedule. Training fees are generally
                non-refundable once class batches commence, except in verified cases of technical cancellation or prior written
                approval from the Director within 7 days of enrollment.
              </p>
            </div>

            {/* Section 8 */}
            <div className="policy-card" id="conduct">
              <div className="policy-card-head">
                <span className="policy-section-num">08</span>
                <h2>Student Code of Conduct</h2>
              </div>
              <p>
                All students, candidates, and visitors must uphold respectful, professional, and ethical conduct toward
                counselors, faculty members, fellow students, and partner institutions. Any form of harassment, hate speech,
                defamation, or disruption of training will lead to immediate termination of services without refund.
              </p>
            </div>

            {/* Section 9 */}
            <div className="policy-card" id="liability">
              <div className="policy-card-head">
                <span className="policy-section-num">09</span>
                <h2>Limitation of Liability</h2>
              </div>
              <p>
                Under no circumstances shall EduNex, its Director, mentors, or affiliates be liable for indirect, incidental,
                punitive, or consequential damages resulting from university policy changes, government regulatory revisions,
                or third-party technical failures.
              </p>
            </div>

            {/* Section 10 */}
            <div className="policy-card" id="governing-law">
              <div className="policy-card-head">
                <span className="policy-section-num">10</span>
                <h2>Governing Law & Jurisdiction</h2>
              </div>
              <p>
                These terms and conditions are governed by and construed in accordance with the laws of India.
                Any dispute, claim, or controversy arising out of or relating to EduNex services shall fall under the
                exclusive jurisdiction of the competent courts in Kishanganj, Bihar, India.
              </p>
            </div>

            {/* Section 11 */}
            <div className="policy-card" id="contact">
              <div className="policy-card-head">
                <span className="policy-section-num">11</span>
                <h2>Contact Information & Grievances</h2>
              </div>
              <p>
                For questions regarding these Terms & Conditions or to submit a formal grievance, please contact:
              </p>
              <div className="contact-details" style={{ marginTop: '16px' }}>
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
                <Link href="/privacy" className="text-link">
                  Read Privacy Policy →
                </Link>
                <Link href="/about" className="text-link">
                  Learn About EduNex →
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
