'use client';

import Link from 'next/link';
import {
  ArrowRight,
  BookOpen,
  BriefcaseBusiness,
  GraduationCap,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa';

const directorPhoto = '/images/director-asim-tabrez.jpg';

interface DirectorSectionProps {
  showFullAboutLink?: boolean;
}

export function DirectorSection({ showFullAboutLink = true }: DirectorSectionProps) {
  return (
    <section className="section-space about-section" id="about">
      <div className="container-wide">
        <div className="section-heading">
          <div>
            <span className="eyebrow">About EduNex</span>
            <h2 className="display-heading">
              Guidance built on <span className="accent-word">purpose, mentorship</span> & real outcomes.
            </h2>
          </div>
          <p className="body-copy">
            Founded right here in Kishanganj, Bihar, EduNex helps students navigate
            higher education degrees (Regular, Distance, Online), master industry-relevant skills,
            and connect with genuine employment opportunities without confusion or inflated costs.
          </p>
        </div>

        {/* ================= DIRECTOR SPOTLIGHT CARD ================= */}
        <div className="director-card" id="director-desk">
          <div className="director-media-wrap">
            <div className="director-frame">
              <img
                src={directorPhoto}
                alt="Asim Tabrez - Director & Founder of EduNex"
              />
              <div className="director-verified-badge">
                <ShieldCheck size={14} /> Director
              </div>
            </div>

            <div className="director-meta">
              <h3 className="director-name">Asim Tabrez</h3>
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

            <h3>"Every student deserves a genuine plan, not just an admission form."</h3>

            <blockquote className="director-quote">
              “When a student from our hometown takes a bold step toward higher education,
              they aren't just changing their own future — they are lifting their entire family
              and inspiring our community. At EduNex, our mission is to stand beside you with
              honesty, transparent counseling, and real support every step of the way.”
            </blockquote>

            <p className="director-body">
              Growing up in Bihar, I witnessed many talented students lose momentum due to
              confusing choices, false consultancy promises, and lack of practical job skills.
              EduNex was created to solve this once and for all: we guide you into recognized
              degree programs, train you with modern digital skills, and support your job placement.
            </p>

            <div className="director-highlights">
              <div className="director-stat">
                <strong>1,000+</strong>
                <span>Students Guided</span>
              </div>
              <div className="director-stat">
                <strong>50+</strong>
                <span>Partner Universities</span>
              </div>
              <div className="director-stat">
                <strong>100%</strong>
                <span>Transparent Counseling</span>
              </div>
            </div>

            <div className="director-actions">
              {showFullAboutLink && (
                <Link
                  href="/about"
                  className="button-primary"
                  data-testid="button-home-read-about"
                >
                  Read Full Story & About Us <ArrowRight size={16} />
                </Link>
              )}

              <a
                href="https://wa.me/916206976517"
                className="button-quiet"
                target="_blank"
                rel="noreferrer"
                data-testid="button-home-director-wa"
              >
                <FaWhatsapp size={16} /> Connect on WhatsApp
              </a>

              <a
                href="tel:+916206976517"
                className="button-quiet"
                data-testid="button-home-director-call"
              >
                <Phone size={15} /> Call: +91 62069 76517
              </a>
            </div>
          </div>
        </div>

        {/* ================= 3 CORE PILLARS ================= */}
        <div className="about-values-grid">
          <div className="about-value-card">
            <div className="about-value-icon">
              <GraduationCap size={24} />
            </div>
            <h3>Admission Guidance</h3>
            <p>
              Helping you choose the ideal Regular, Online, or Distance degree (BCA, BBA, B.Tech, MBA, MCA, BA) with transparent fee structures.
            </p>
          </div>

          <div className="about-value-card">
            <div className="about-value-icon">
              <BookOpen size={24} />
            </div>
            <h3>Skill Development</h3>
            <p>
              Practical, hands-on training in software development, QA testing, office tools, and interview readiness.
            </p>
          </div>

          <div className="about-value-card">
            <div className="about-value-icon">
              <BriefcaseBusiness size={24} />
            </div>
            <h3>Placement Assistance</h3>
            <p>
              Resume optimization, mock interviews, and connecting you directly with corporate hiring drives across India.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default DirectorSection;
