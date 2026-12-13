
import { useEffect, useState, type FormEvent } from 'react';
import SiteHeader from '@/components/site-header';
import SiteFooter from '@/components/site-footer';
import DirectorSection from '@/components/director-section';
import { CourseGrid } from '@/components/course-grid';
import { courseContent, type CourseMode } from '@/lib/courses';

import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  BriefcaseBusiness,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock3,
  GraduationCap,
  Mail,
  MapPin,
  Menu,
  Phone,
  Send,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
  X,
} from 'lucide-react';
import { FaFacebookF, FaInstagram, FaWhatsapp } from 'react-icons/fa';
import { FaEnvelope } from 'react-icons/fa6';

const edunexLogo = '/images/edunex-logo-transparent.png';
const vlogUnlock = '/images/1790504270219_1790532578510.png';
const vlogAdmissions = '/images/1790505280752_1790532589532.png';

const WEB3FORMS_ACCESS_KEY = '56375500-cab7-4864-9b64-c4df9ea46c8f';

type ServiceKey = 'admission' | 'training' | 'placement';

type FormErrors = {
  name?: string;
  email?: string;
  phone?: string;
  interest?: string;
};

const serviceContent: Record<
  ServiceKey,
  {
    number: string;
    title: string;
    short: string;
    heading: string;
    body: string;
    points: string[];
  }
> = {
  admission: {
    number: '01',
    title: 'Admission guidance',
    short: 'Choose with clarity',
    heading: 'The right course is a confident first step.',
    body:
      'We turn a confusing list of colleges, courses, and career claims into a plan that fits your goals, strengths, budget, and timeline.',
    points: [
      'Course and college shortlisting',
      'Application and documentation support',
      'One-to-one decision counselling',
    ],
  },

  training: {
    number: '02',
    title: 'Industry training',
    short: 'Build the real skills',
    heading: 'Learn what the workplace actually rewards.',
    body:
      'Practical, mentor-led learning helps you move beyond certificates. Build proof of your ability through projects, feedback, and habits that stick.',
    points: [
      'Job-focused skills and projects',
      'Mentor feedback and progress reviews',
      'Interview and workplace readiness',
    ],
  },

  placement: {
    number: '03',
    title: 'Placement support',
    short: 'Step into opportunity',
    heading: 'Your preparation deserves a real next move.',
    body:
      'From a sharper resume to a calmer interview, we stay close through the final stretch and connect your preparation to credible opportunities.',
    points: [
      'Profile and resume positioning',
      'Interview preparation and practice',
      'Opportunity matching and follow-through',
    ],
  },
};


const journeySteps = [
  {
    tag: 'Start here',
    title: 'Understand your direction',
    body:
      'A focused conversation to map what you want, where you are, and what the next decision needs.',
  },
  {
    tag: 'Make it practical',
    title: 'Build your pathway',
    body:
      'Compare the right options, create a realistic plan, and remove the guesswork from your next step.',
  },
  {
    tag: 'Keep moving',
    title: 'Grow with support',
    body:
      'Get structured learning, feedback, and accountability that turn intention into visible progress.',
  },
  {
    tag: 'Ready for next',
    title: 'Show up with confidence',
    body:
      'Present your strengths clearly and step into interviews, internships, and roles prepared.',
  },
];

const readinessItems = [
  {
    icon: Target,
    title: 'A clearer point of view',
    body: 'Know the why behind your course and career choice.',
  },
  {
    icon: BookOpen,
    title: 'Evidence of your ability',
    body: 'Build projects and practice that give your profile weight.',
  },
  {
    icon: BriefcaseBusiness,
    title: 'A stronger professional story',
    body: 'Talk about your skills with confidence when it counts.',
  },
];

const vlogPosts = [
  {
    image: '/images/edunex-logo-transparent.png',
    eyebrow: 'Admissions open 2026–27',
    title: 'From admission to hands-on training and career placement, EduNex provides the guidance and skills you need to reach new heights.',
    body:
      '🔹 Step 1: Admission🔹 Step 2: Specialized Training🔹 Step 3: Career Placement Unleash your potential with EduNex today! Link in bio to learn more. 🔗#EduNex #CareerGrowth.',
    alt: 'EduNex admissions open 2026–27 post with students and a campus',
  },
  {
    image: vlogAdmissions,
    eyebrow: 'Admissions open 2026–27',
    title: 'Step into your future with the right guidance.',
    body:
      'Explore your options with practical admission guidance, faster applications, and support to make the next decision feel clear.',
    alt: 'EduNex admissions open 2026–27 post with students and a campus',
  },
  {
    image: '/images/volg2.jpeg',
    eyebrow: 'Admissions open 2026–27',
    title: 'Your Complete partner in ✅ Course & University Guidance,✅ Admission Application Support ✅ Career Guidance',

    body:
      'Confused about college admissions? You’re not alone. The road to the right course can be overwhelming. Let EduNex be your GPS. 🗺️',
    alt: 'EduNex admissions open 2026–27 post with students and a campus',
  },

  {
    image: 'images/vlog3.jpeg',
    eyebrow: 'Kishanganj campus · Session 2026–27',
    title: 'Unlock your future with EduNex.',
    body:
      'When you educate a woman, you empower an entire generation. 🎓✨.Financial constraints should never stand between a bright mind and her higher education dreams. With EduNex, navigate higher degree admissions easily',

    alt:
      'EduNex unlock your future post showing admission, skills development, and placement',
  },
  {
    image: 'images/vlog5.jpeg',
    eyebrow: 'Admissions open 2026–27',
    title: 'The best way to predict the future is to create it." – Peter Drucker.',
    body:
      'Start creating your future today with EduNex. We believe the right support can turn your career dreams into reality. Get expert admission guidance for top degree programs and set yourself up for life-long success.REGULAR • DISTANCE • ONLINEYour journey starts now.📩 DM us to get started!',
    alt: 'EduNex admissions open 2026–27 post with students and a campus',
  },
];

function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeService, setActiveService] =
    useState<ServiceKey>('admission');
  const [activeCourseMode, setActiveCourseMode] =
    useState<CourseMode>('regular');

  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  useEffect(() => {
    document.title =
      'EduNex | Admission, Training and Placement in Kishanganj';

    let description = document.querySelector(
      'meta[name="description"]',
    ) as HTMLMetaElement | null;

    if (!description) {
      description = document.createElement('meta');
      description.name = 'description';
      document.head.appendChild(description);
    }

    description.content =
      'EduNex supports students in Kishanganj, Bihar with admission guidance, practical training, and placement support.';
  }, []);

  const scrollToContact = () => {
    document
      .querySelector('#enquire')
      ?.scrollIntoView({ behavior: 'smooth' });

    setMenuOpen(false);
  };

  const validateForm = (form: HTMLFormElement): FormErrors => {
    const data = new FormData(form);

    const nextErrors: FormErrors = {};

    const name = String(data.get('name') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    const phone = String(data.get('phone') ?? '').trim();
    const interest = String(data.get('interest') ?? '').trim();

    if (name.length < 2) {
      nextErrors.name = 'Please share your name.';
    }

    if (
      !email ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
      nextErrors.email = 'Enter a valid email address.';
    }

    if (phone.length < 8) {
      nextErrors.phone =
        'Add a phone number we can reach you on.';
    }

    if (!interest) {
      nextErrors.interest =
        'Choose what you need help with.';
    }

    return nextErrors;
  };

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    const form = event.currentTarget;

    const nextErrors = validateForm(form);

    setErrors(nextErrors);
    setSubmitError('');

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);

    try {
      const formData = new FormData(form);

      /*
       * Web3Forms requires the access_key field.
       * We also add a few fields that improve the email notification.
       */

      formData.set('access_key', WEB3FORMS_ACCESS_KEY);
      formData.set('subject', 'New EduNex Website Enquiry');
      formData.set('from_name', 'EduNex Website');
      formData.set(
        'replyto',
        String(formData.get('email') ?? ''),
      );

      const response = await fetch(
        'https://api.web3forms.com/submit',
        {
          method: 'POST',
          body: formData,
        },
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(
          result.message ||
          'We could not send your enquiry. Please try again.',
        );
      }

      setSubmitted(true);
      setErrors({});
      setSubmitError('');

      form.reset();
    } catch (error) {
      console.error('EduNex contact form error:', error);

      setSubmitError(
        error instanceof Error
          ? error.message
          : 'We could not send your enquiry. Please try again.',
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="page-shell">
      {/* ================= HEADER ================= */}
      <SiteHeader currentPath="/" />

      <main id="top">
        {/* ================= HERO ================= */}

        <section className="hero">
          <div className="container-wide hero-grid">
            <div className="hero-copy">
              <span className="eyebrow">
                A clearer way forward
              </span>

              <h1 className="display-heading">
                Your next chapter deserves{' '}
                <span className="accent-word">
                  a real plan.
                </span>
              </h1>

              <p className="body-copy hero-intro">
                EduNex brings admissions, practical training, and
                placement support together — so you can make one
                confident move at a time.
              </p>

              <div className="hero-actions">
                <button
                  className="button-primary"
                  type="button"
                  onClick={scrollToContact}
                  data-testid="button-hero-enquire"
                >
                  Find your next step <ArrowRight />
                </button>

                <a
                  className="button-quiet"
                  href="#how-it-works"
                  data-testid="link-hero-journey"
                >
                  See the EduNex journey <ChevronRight />
                </a>
              </div>

              <div className="hero-note">
                <ShieldCheck />
                <span>
                  Guidance built for students, families, and
                  ambitious first moves.
                </span>
              </div>
            </div>

            <div
              className="hero-art"
              aria-label="EduNex education and career pathway"
            >
              <div
                className="art-orbit"
                aria-hidden="true"
              />

              <div className="logo-card">
                <img
                  src={edunexLogo}
                  alt="EduNex admission, training, placement mark"
                />
              </div>

              <div className="float-card one">
                <TrendingUp />

                <div>
                  <strong>One plan</strong>
                  <small>from course to career</small>
                </div>
              </div>

              <div className="float-card two">
                <GraduationCap />

                <div>
                  <strong>Practical</strong>
                  <small>support at every turn</small>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= TRUST BAR ================= */}

        <div className="trust-bar">
          <div className="container-wide trust-inner">
            <span className="trust-label">
              Support that stays with you
            </span>

            <div className="trust-points">
              <span className="trust-point">
                <CheckCircle2 /> Personal guidance
              </span>

              <span className="trust-point">
                <CheckCircle2 /> Industry-aware learning
              </span>

              <span className="trust-point">
                <CheckCircle2 /> Career-focused outcomes
              </span>
            </div>
          </div>
        </div>

        {/* ================= ABOUT & DIRECTOR SPOTLIGHT SECTION ================= */}
        <DirectorSection />

        <section className="section-space courses-section" id="courses">
          <div className="container-wide">

            {/* Section Heading */}
            <div className="section-heading courses-heading">
              <div>
                <span className="eyebrow">Courses at EduNex</span>

                <h2 className="display-heading">
                  Choose the{' '}
                  <span className="accent-word">right learning mode</span>{' '}
                  for your future.
                </h2>
              </div>

              <p className="body-copy">
                Explore Regular, Online and Distance learning options. EduNex helps
                students understand their choices and find a course pathway that fits
                their education, career goals and circumstances.
              </p>
            </div>

            {/* Course Mode Tabs */}
            <div
              className="course-mode-tabs"
              role="tablist"
              aria-label="Course learning modes"
            >
              {(Object.keys(courseContent) as CourseMode[]).map((mode) => {
                const ModeIcon = courseContent[mode].icon;

                return (
                  <button
                    key={mode}
                    type="button"
                    className={`course-mode-tab ${activeCourseMode === mode ? 'active' : ''
                      }`}
                    onClick={() => setActiveCourseMode(mode)}
                    role="tab"
                    aria-selected={activeCourseMode === mode}
                  >
                    <ModeIcon size={22} />

                    <span>
                      <strong>{courseContent[mode].label}</strong>
                      <small>{courseContent[mode].subtitle}</small>
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Premium Course Cards */}
            <CourseGrid mode={activeCourseMode} onEnquire={scrollToContact} />

            {/* Bottom CTA */}
            <div className="courses-bottom-cta">
              <div>
                <span className="eyebrow">Not sure what to choose?</span>

                <h3>
                  Let EduNex help you find the right course.
                </h3>

                <p>
                  Tell us about your qualification, interests and career goals.
                  We'll help you explore suitable options.
                </p>
              </div>

              <button
                type="button"
                className="primary-button"
                onClick={() => {
                  document
                    .getElementById('enquire')
                    ?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                Talk to EduNex
                <ArrowUpRight size={18} />
              </button>
            </div>

          </div>
        </section>


        {/* ================= SERVICES ================= */}

        <section
          className="section-space services"
          id="services"
        >
          <div className="container-wide">
            <div className="section-heading">
              <div>
                <span className="eyebrow">
                  Three connected services
                </span>

                <h2 className="display-heading">
                  Good decisions feel{' '}
                  <span className="accent-word">
                    lighter
                  </span>{' '}
                  with the right support.
                </h2>
              </div>

              <p className="body-copy">
                No handoffs. No vague promises. Just practical
                help that meets you where you are and moves with
                you.
              </p>
            </div>

            <div className="service-layout">
              <div
                className="service-tabs"
                role="tablist"
                aria-label="EduNex services"
              >
                {(
                  Object.keys(serviceContent) as ServiceKey[]
                ).map((key) => {
                  const service = serviceContent[key];
                  const active = key === activeService;

                  return (
                    <button
                      className={`service-tab ${active ? 'active' : ''
                        }`}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() =>
                        setActiveService(key)
                      }
                      key={key}
                      data-testid={`button-service-${key}`}
                    >
                      <span className="service-number">
                        {service.number}
                      </span>

                      <span>
                        <span className="service-tab-title">
                          {service.title}
                        </span>

                        <span className="service-tab-desc">
                          {service.short}
                        </span>
                      </span>

                      <ChevronRight />
                    </button>
                  );
                })}
              </div>

              <div
                className="service-detail"
                role="tabpanel"
              >
                <span className="detail-kicker">
                  {serviceContent[activeService].number} /{' '}
                  {serviceContent[activeService].title}
                </span>

                <h3>
                  {serviceContent[activeService].heading}
                </h3>

                <p>
                  {serviceContent[activeService].body}
                </p>

                <ul className="detail-list">
                  {serviceContent[
                    activeService
                  ].points.map((point) => (
                    <li key={point}>
                      <Check /> {point}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ================= JOURNEY ================= */}

        <section
          className="section-space journey"
          id="how-it-works"
        >
          <div className="container-wide">
            <div className="section-heading">
              <div>
                <span className="eyebrow">
                  The EduNex journey
                </span>

                <h2 className="display-heading">
                  Progress is easier to see when you{' '}
                  <span className="accent-word">
                    map it.
                  </span>
                </h2>
              </div>

              <p className="body-copy">
                A simple rhythm designed to turn a big,
                uncertain decision into a series of doable
                next steps.
              </p>
            </div>

            <div className="journey-grid">
              {journeySteps.map((step, index) => (
                <article
                  className="journey-step"
                  key={step.title}
                >
                  <div className="journey-dot">
                    {String(index + 1).padStart(2, '0')}
                  </div>

                  <span className="journey-tag">
                    {step.tag}
                  </span>

                  <h3>{step.title}</h3>

                  <p>{step.body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ================= PROOF ================= */}

        <section
          className="section-space proof"
          id="proof"
        >
          <div className="container-wide proof-grid">
            <div>
              <span className="eyebrow">
                Why people choose EduNex
              </span>

              <h2 className="display-heading">
                Ambition needs{' '}
                <span className="accent-word">
                  structure.
                </span>
              </h2>

              <p className="body-copy">
                The best support does more than answer
                questions. It gives students and families the
                context, confidence, and momentum to make the
                next move well.
              </p>

              <div className="stat-grid">
                <div className="stat">
                  <strong>1:1</strong>
                  <span>
                    Guidance that starts with your goals
                  </span>
                </div>

                <div className="stat">
                  <strong>3-part</strong>
                  <span>
                    Pathway from admission to opportunity
                  </span>
                </div>

                <div className="stat">
                  <strong>Real-world</strong>
                  <span>
                    Projects, practice, and feedback
                  </span>
                </div>

                <div className="stat">
                  <strong>Long-term</strong>
                  <span>
                    Support beyond the first decision
                  </span>
                </div>
              </div>
            </div>

            <div className="proof-quote">
              <span
                className="quote-mark"
                aria-hidden="true"
              >
                “
              </span>

              <blockquote>
                “I stopped comparing endless options and
                started seeing a path I could actually
                follow.”
              </blockquote>

              <div className="quote-person">
                <span className="avatar">AS</span>

                <div>
                  <strong>Ananya S.</strong>
                  <span>Business analytics learner</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================= READINESS ================= */}

        <section className="section-space readiness">
          <div className="container-wide readiness-grid">
            <div>
              <span className="eyebrow">
                More than a certificate
              </span>

              <h2 className="display-heading">
                Become ready to be{' '}
                <span className="accent-word">
                  remembered.
                </span>
              </h2>

              <p className="body-copy">
                Your first opportunity rarely comes down to
                one mark or one course. We help you build the
                clarity and proof that make your potential
                easier to recognise.
              </p>

              <div className="readiness-list">
                {readinessItems.map(
                  ({ icon: Icon, title, body }) => (
                    <div
                      className="readiness-item"
                      key={title}
                    >
                      <Icon />

                      <div>
                        <strong>{title}</strong>
                        <span>{body}</span>
                      </div>
                    </div>
                  ),
                )}
              </div>
            </div>

            <div
              className="readiness-board"
              aria-label="Example EduNex learner progress board"
            >
              <div className="board-header">
                <strong>
                  Your progress, made visible
                </strong>

                <span>PATHWAY VIEW</span>
              </div>

              <div className="board-card">
                <div className="board-card-top">
                  <strong>Direction set</strong>
                  <span>COMPLETE</span>
                </div>

                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{ width: '100%' }}
                  />
                </div>

                <small>
                  Course and career priorities mapped
                </small>
              </div>

              <div className="board-card">
                <div className="board-card-top">
                  <strong>Skill proof</strong>
                  <span>IN PROGRESS</span>
                </div>

                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{ width: '68%' }}
                  />
                </div>

                <small>
                  Portfolio project and mentor review
                </small>
              </div>

              <div className="board-card">
                <div className="board-card-top">
                  <strong>Opportunity ready</strong>
                  <span>NEXT UP</span>
                </div>

                <div className="progress-track">
                  <div
                    className="progress-fill"
                    style={{ width: '34%' }}
                  />
                </div>

                <small>
                  Resume story and interview practice
                </small>
              </div>

              <div className="board-pulse">
                <Sparkles /> Your next step is clear
              </div>
            </div>
          </div>
        </section>

        {/* ================= STORIES ================= */}

        <section
          className="section-space voices"
          id="stories"
        >
          <div className="container-wide">
            <div className="section-heading">
              <div>
                <span className="eyebrow">
                  A few words from the journey
                </span>

                <h2 className="display-heading">
                  Small wins become{' '}
                  <span className="accent-word">
                    big shifts.
                  </span>
                </h2>
              </div>

              <p className="body-copy">
                The right kind of progress changes how you
                see your options — and yourself.
              </p>
            </div>

            <div className="voices-grid">
              <article className="voice-card featured">
                <p>
                  “EduNex gave me a way to talk about my goals
                  with my parents — and a plan that made them
                  feel confident too.”
                </p>

                <footer>
                  <span className="avatar">RK</span>

                  <div>
                    <strong>Rohan K.</strong>
                    <span>Undergraduate applicant</span>
                  </div>
                </footer>
              </article>

              <article className="voice-card">
                <p>
                  “The project feedback was honest, specific,
                  and exactly what I needed before applying.”
                </p>

                <footer>
                  <span className="avatar">MS</span>

                  <div>
                    <strong>Meera S.</strong>
                    <span>Early-career professional</span>
                  </div>
                </footer>
              </article>

              <article className="voice-card">
                <p>
                  “It felt like guidance, not pressure. Every
                  conversation ended with a next step.”
                </p>

                <footer>
                  <span className="avatar">VP</span>

                  <div>
                    <strong>Vikram P.</strong>
                    <span>Parent</span>
                  </div>
                </footer>
              </article>
            </div>
          </div>
        </section>

        {/* ================= VLOG ================= */}

        <section
          className="section-space vlog"
          id="vlog"
        >
          <div className="container-wide">
            <div className="section-heading">
              <div>
                <span className="eyebrow">
                  EduNex Vlog
                </span>

                <h2 className="display-heading">
                  Ideas, updates, and{' '}
                  <span className="accent-word">
                    your next move.
                  </span>
                </h2>
              </div>

              <p className="body-copy">
                Follow the latest admission updates and
                practical guidance from the EduNex team in
                Kishanganj.
              </p>
            </div>

            <div className="vlog-grid">
              {vlogPosts.map((post) => (
                <article
                  className="vlog-post"
                  key={post.title}
                >
                  <div className="vlog-image-wrap">
                    <img
                      src={post.image}
                      alt={post.alt}
                    />

                    <span className="vlog-image-badge">
                      Read the update <ArrowUpRight />
                    </span>
                  </div>

                  <div className="vlog-post-content">
                    <span className="vlog-kicker">
                      {post.eyebrow}
                    </span>

                    <h3>{post.title}</h3>

                    <p>{post.body}</p>

                    <button
                      className="vlog-link"
                      type="button"
                      onClick={scrollToContact}
                    >
                      Talk to an EduNex guide{' '}
                      <ArrowRight />
                    </button>
                  </div>
                </article>
              ))}
            </div>

            <div className="vlog-contact-strip">
              <div>
                <span className="vlog-contact-kicker">
                  Admissions support in Kishanganj
                </span>

                <strong>
                  Have a question about your next step?
                </strong>
              </div>

              <button
                className="button-primary"
                type="button"
                onClick={scrollToContact}
              >
                Start a conversation <ArrowUpRight />
              </button>
            </div>
          </div>
        </section>

        {/* ================= CONTACT ================= */}

        <section
          className="section-space contact"
          id="enquire"
        >
          <div className="container-wide contact-grid">
            <div>
              <span className="eyebrow">
                Your next step starts here
              </span>

              <h2 className="display-heading">
                Let’s make the{' '}
                <span className="accent-word">
                  next move
                </span>{' '}
                clear.
              </h2>

              <p className="body-copy">
                Tell us a little about where you are. An
                EduNex guide will get back to you with a
                thoughtful starting point — no hard sell, no
                generic brochure.
              </p>

              <div className="contact-details">
                <a
                  className="contact-detail"
                  href="mailto:edunexofficialkne@gmail.com"
                  data-testid="link-contact-email"
                >
                  <Mail />
                  edunexofficialkne@gmail.com
                </a>

                <a
                  className="contact-detail"
                  href="tel:+916206976517"
                  data-testid="link-contact-phone"
                >
                  <Phone />
                  +91 62069 76517
                </a>

                <span className="contact-detail">
                  <Clock3 />
                  Monday to Saturday, 9:30 AM – 6:30 PM
                </span>

                <span className="contact-detail">
                  <MapPin />
                  Kishanganj, Bihar
                </span>
              </div>
            </div>

            {/* ================= WORKING CONTACT FORM ================= */}

            <div className="contact-form">
              {submitted ? (
                <div
                  className="success-state"
                  role="status"
                  data-testid="status-form-success"
                >
                  <div className="success-icon">
                    <CheckCircle2 />
                  </div>

                  <h3>Your first step is in.</h3>

                  <p>
                    Thanks for reaching out. A guide from
                    EduNex will connect with you shortly to
                    understand what would help most.
                  </p>

                  <button
                    className="success-reset"
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setErrors({});
                      setSubmitError('');
                    }}
                    data-testid="button-send-another"
                  >
                    Send another enquiry
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                >
                  {/* Web3Forms access key */}
                  <input
                    type="hidden"
                    name="access_key"
                    value={WEB3FORMS_ACCESS_KEY}
                  />

                  {/* Email subject */}
                  <input
                    type="hidden"
                    name="subject"
                    value="New EduNex Website Enquiry"
                  />

                  {/* Sender name shown in notification */}
                  <input
                    type="hidden"
                    name="from_name"
                    value="EduNex Website"
                  />

                  {/* Prevent spam bots */}
                  <input
                    type="checkbox"
                    name="botcheck"
                    className="hidden"
                    style={{ display: 'none' }}
                    tabIndex={-1}
                    autoComplete="off"
                  />

                  <div className="form-heading">
                    <div>
                      <h3>Start with a conversation</h3>

                      <p>
                        Usually takes less than two minutes.
                      </p>
                    </div>

                    <span className="form-badge">
                      <ShieldCheck />
                      Private &amp; respectful
                    </span>
                  </div>

                  <div className="field-grid">
                    {/* NAME */}

                    <div className="field">
                      <label htmlFor="name">
                        Your name
                      </label>

                      <input
                        id="name"
                        name="name"
                        type="text"
                        placeholder="e.g. Priya Menon"
                        autoComplete="name"
                        required
                        data-testid="input-name"
                      />

                      {errors.name && (
                        <span
                          className="field-error"
                          data-testid="error-name"
                        >
                          {errors.name}
                        </span>
                      )}
                    </div>

                    {/* EMAIL */}

                    <div className="field">
                      <label htmlFor="email">
                        Email address
                      </label>

                      <input
                        id="email"
                        name="email"
                        type="email"
                        placeholder="you@example.com"
                        autoComplete="email"
                        required
                        data-testid="input-email"
                      />

                      {errors.email && (
                        <span
                          className="field-error"
                          data-testid="error-email"
                        >
                          {errors.email}
                        </span>
                      )}
                    </div>

                    {/* PHONE */}

                    <div className="field">
                      <label htmlFor="phone">
                        Phone number
                      </label>

                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        placeholder="+91 98765 43210"
                        autoComplete="tel"
                        required
                        data-testid="input-phone"
                      />

                      {errors.phone && (
                        <span
                          className="field-error"
                          data-testid="error-phone"
                        >
                          {errors.phone}
                        </span>
                      )}
                    </div>

                    {/* INTEREST */}

                    <div className="field">
                      <label htmlFor="interest">
                        I’m looking for help with
                      </label>

                      <select
                        id="interest"
                        name="interest"
                        defaultValue=""
                        required
                        data-testid="select-interest"
                      >
                        <option value="" disabled>
                          Select an area
                        </option>

                        <option value="admission">
                          Admission guidance
                        </option>

                        <option value="training">
                          Industry training
                        </option>

                        <option value="placement">
                          Placement support
                        </option>

                        <option value="not-sure">
                          I’m not sure yet
                        </option>
                      </select>

                      {errors.interest && (
                        <span
                          className="field-error"
                          data-testid="error-interest"
                        >
                          {errors.interest}
                        </span>
                      )}
                    </div>

                    {/* MESSAGE */}

                    <div className="field full">
                      <label htmlFor="message">
                        Anything you’d like us to know{' '}
                        <span
                          style={{
                            color:
                              'hsl(var(--muted-foreground))',
                            fontWeight: 500,
                          }}
                        >
                          (optional)
                        </span>
                      </label>

                      <textarea
                        id="message"
                        name="message"
                        placeholder="Tell us where you are in your journey..."
                        data-testid="input-message"
                      />
                    </div>
                  </div>

                  {submitError && (
                    <div
                      className="submit-error"
                      role="alert"
                      data-testid="error-submit"
                    >
                      {submitError}
                    </div>
                  )}

                  <button
                    className="button-primary form-submit"
                    type="submit"
                    disabled={isSubmitting}
                    aria-busy={isSubmitting}
                    data-testid="button-submit-enquiry"
                  >
                    {isSubmitting
                      ? 'Sending…'
                      : 'Send my enquiry'}

                    <Send />
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* ================= FOOTER ================= */}
      <SiteFooter />
    </div>
  );
}






function App() {
  return <Home />;
}

export default App;
