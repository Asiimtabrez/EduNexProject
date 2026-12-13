import Link from 'next/link';
import { FaFacebookF, FaInstagram, FaWhatsapp } from 'react-icons/fa';
import { FaEnvelope } from 'react-icons/fa6';
import { SHOW_JOBS_PAGE } from '@/lib/features';

const edunexLogo = '/images/edunex-logo-transparent.png';

export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="container-wide">
        <div className="footer-top">
          <Link
            className="brand-lockup"
            href="/"
            data-testid="link-footer-brand"
          >
            <img src={edunexLogo} alt="EduNex" />
          </Link>

          <span className="footer-note">
            Admissions · Skills · Placements — Kishanganj, Bihar
          </span>

          <div className="footer-links">
            <Link href="/" data-testid="link-footer-home">
              Home
            </Link>

            <Link href="/about" data-testid="link-footer-about">
              About Us
            </Link>

            <Link href="/#courses" data-testid="link-footer-courses">
              Courses
            </Link>

            <Link href="/#services" data-testid="link-footer-services">
              Services
            </Link>

            <Link href="/#how-it-works" data-testid="link-footer-journey">
              Our journey
            </Link>

            <Link href="/#vlog" data-testid="link-footer-vlog">
              Vlog
            </Link>

            {SHOW_JOBS_PAGE && (
              <Link href="/jobs" data-testid="link-footer-jobs">
                Jobs & Placements
              </Link>
            )}

            <Link href="/terms" data-testid="link-footer-terms">
              Terms & Conditions
            </Link>

            <Link href="/privacy" data-testid="link-footer-privacy">
              Privacy Policy
            </Link>

            <Link href="/#enquire" data-testid="link-footer-contact">
              Contact
            </Link>
          </div>

          <div className="footer-social">
            <span>Stay connected</span>

            <div
              className="social-links"
              aria-label="EduNex social links"
            >
              <a
                className="social-link"
                href="https://www.facebook.com/share/14tzcBEGtP1/"
                target="_blank"
                rel="noreferrer"
                aria-label="Visit EduNex on Facebook"
                data-testid="link-facebook"
              >
                <FaFacebookF />
              </a>

              <a
                className="social-link"
                href="https://www.instagram.com/edunex__official?stkn=MTJzN2g5M3VzbGt2bQ=="
                target="_blank"
                rel="noreferrer"
                aria-label="Visit EduNex on Instagram"
                data-testid="link-instagram"
              >
                <FaInstagram />
              </a>

              <a
                className="social-link"
                href="https://wa.me/916206976517"
                target="_blank"
                rel="noreferrer"
                aria-label="Chat with EduNex on WhatsApp"
                data-testid="link-whatsapp"
              >
                <FaWhatsapp />
              </a>

              <a
                className="social-link"
                href="mailto:edunexofficialkne@gmail.com"
                aria-label="Email EduNex"
                data-testid="link-email"
              >
                <FaEnvelope />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © 2026 EduNex. Education and career guidance, with purpose.
          </span>

          <div style={{ display: 'flex', gap: '16px' }}>
            <Link href="/terms" style={{ color: 'inherit', textDecoration: 'none' }}>
              Terms of Service
            </Link>
            <span>·</span>
            <Link href="/privacy" style={{ color: 'inherit', textDecoration: 'none' }}>
              Privacy Policy
            </Link>
            <span>·</span>
            <Link href="/about" style={{ color: 'inherit', textDecoration: 'none' }}>
              About Director & Team
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default SiteFooter;
