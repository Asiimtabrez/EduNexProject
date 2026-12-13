import type { ElementType } from 'react';
import { BookOpen, Building2, Monitor } from 'lucide-react';

export type CourseMode = 'regular' | 'online' | 'distance';

export interface CourseEntry {
  name: string;
  level: string;
  description: string;
  url: string;
}

export interface CourseModeConfig {
  label: string;
  subtitle: string;
  headline: string;
  pageDescription: string;
  icon: ElementType;
  courses: CourseEntry[];
}

export function isCourseMode(value: string): value is CourseMode {
  return value === 'regular' || value === 'online' || value === 'distance';
}

export const courseContent: Record<CourseMode, CourseModeConfig> = {
  regular: {
    label: 'Regular',
    subtitle: 'Campus-based programmes',
    headline: 'Regular Campus Courses',
    pageDescription:
      'Explore full-time, campus-based undergraduate, postgraduate, and diploma programmes with guided university admissions and practical career support.',
    icon: Building2,
    courses: [
      {
        name: 'BCA',
        level: 'Undergraduate',
        description:
          'Build a strong foundation in computer applications, programming and technology.',
        url: 'https://gamma.app/docs/1-BCA--jxeu5dvmu43amme',
      },
      {
        name: 'BBA',
        level: 'Undergraduate',
        description:
          'Develop business, management, communication and entrepreneurship skills.',
        url: 'https://gamma.app/docs/1-BBA--lto0rpwru1pxh68?mode=doc',
      },
      {
        name: 'B.Tech',
        level: 'Undergraduate',
        description:
          'Explore engineering and technology programmes for modern career opportunities.',
        url: 'https://gamma.app/docs/1-BTech--lukqu7xki50c8n8?mode=doc',
      },
      {
        name: 'MBA',
        level: 'Postgraduate',
        description:
          'Develop advanced management, leadership and business skills.',
        url: 'https://gamma.app/docs/1-MBA--9pgmq6yzhffq1os?mode=doc',
      },
      {
        name: 'MCA',
        level: 'Postgraduate',
        description:
          'Build advanced knowledge in computer applications and software technology.',
        url: 'https://gamma.app/docs/1-MCA--7llmrzzrq0inyjq?mode=doc',
      },
      {
        name: 'BA - Bachelor of Arts',
        level: 'Undergraduate',
        description:
          'BA एक 3 साल का Graduation Degree Course है जो Arts, Humanities और Social Science field में career बनाने के लिए best option माना जाता है। यह course खासकर Government Job और Competitive Exams की तैयारी करने वाले students के लिए बहुत useful है।',
        url: 'https://gamma.app/docs/1-BA--e7ml5r5zs8hb317?mode=doc',
      },
      {
        name: 'B.Com',
        level: 'Undergraduate',
        description:
          'Build practical knowledge in accounting, finance and commerce.',
        url: 'https://gamma.app/docs/BCom--7qqztefzy1oi9xa?mode=doc',
      },
      {
        name: 'BA LL.B - Bachelor of Arts + Bachelor of Laws',
        level: 'Undergraduate',
        description:
          'BA LL.B एक 5 साल का Integrated Professional Law Course है, जो 12th के बाद Direct Lawyer / Judiciary Career शुरू करने के लिए best option माना जाता है। यह course Arts + Law का perfect combination है और court practice के लिए strong foundation देता है।.',
        url: 'https://gamma.app/docs/1-BA-LLB--em3aqlqo8ck30o2?mode=doc',
      },
      {
        name: 'B.Sc Nursing',
        level: 'Undergraduate',
        description:
          'B.Sc Nursing एक 4 साल का Professional Medical Degree Course है जो Nursing, Patient Care और Healthcare Sector में secure और respected career बनाने के लिए best option है..',
        url: 'https://gamma.app/docs/1-BSc-Nursing--sn4rhsrp7b42yek?mode=doc',
      },
      {
        name: 'B.Sc Agriculture',
        level: 'Undergraduate',
        description:
          'B.Sc Agriculture – Bachelor of Science in Agriculture B.Sc Agriculture एक 4 साल का Professional Degree Course है जो Modern Farming, Agriculture Science, Research और Government Agriculture Sector में career बनाने के लिए best option माना जाता है। यह course traditional farming से आगे बढ़कर scientific & technology-based agriculture सिखाता है।',
        url: 'https://gamma.app/docs/1-BSc-Agriculture--pe77e8vlzsd96bf?mode=doc',
      },
      {
        name: 'B.Sc Biotechnology',
        level: 'Undergraduate',
        description:
          'B.Sc Biotechnology एक 3 साल का Undergraduate Course है जो जीव विज्ञान और प्रौद्योगिकी (Biology + Technology) का combination है। यह Course आधुनिक विज्ञान (Modern Science) पर आधारित है और इसमेंdna, सेल्स, माइक्रो-ऑर्गेनिज्म, बायोलॉजिकल प्रोसेस और technology-based solution सिखाया जाता है।',
        url: 'https://gamma.app/docs/BSc-Biotechnology-thn0iic0nwc5pu6?mode=doc',
      },
      {
        name: 'B.Sc Forensic Science',
        level: 'Undergraduate',
        description:
          'B.Sc Forensic Science एक 3 साल का undergraduate degree course है जो students को Crime Investigation, Evidence Analysis, Fingerprint Study, DNA Testing और Forensic Lab Techniques की knowledge देता है।',
        url: 'https://gamma.app/docs/1-BSc-Forensic-Science--5rzj2hv1ggwvq0v?mode=doc',
      },
      {
        name: 'BFA (Bachelor of Fine Arts) in Fashion Designing',
        level: 'Undergraduate',
        description:
          'BFA (Bachelor of Fine Arts) in Fashion Designing 3–4 साल का professional degree course है, जो Fashion Industry, Garment Designing, Styling और Creative Field में career बनाने के लिए बनाया गया है। यह course sketching, textile knowledge, pattern making, garment construction और fashion marketing की practical training देता है।',
        url: 'https://gamma.app/docs/1-BFA-Fashion-Designing--82qaoozo9fkf3le?mode=doc',
      },
      {
        name: 'BPT- Bachelor of Physiotherapy',
        level: 'Undergraduate',
        description:
          'BPT (Bachelor of Physiotherapy) एक 4-5 साल का professional undergraduate degree course है, जो medical field में rehabilitation और therapy पर आधारित है। BPT course करने वाले students को Physical Examination, Diagnosis, Treatment Planning और Exercise Therapy के बारे में सिखाया जाता है ताकि वे शारीरिक चोटों, बीमारियों और अक्षमताओं (disabilities) वाले मरीजों का इलाज कर सकें।',
        url: 'https://gamma.app/docs/1-BPT--mmsq084t1dxnx2t?mode=doc',
      },
      {
        name: 'B.Pharma - Bachelor of Pharmacy',
        level: 'Undergraduate',
        description:
          'B.Pharma (Bachelor of Pharmacy) एक 4 साल का professional undergraduate degree course है जो Pharmacy, Medicinal Chemistry, Pharmaceutical Technology और Drug Formulation पर आधारित है। यह course students को pharmacist बनने, दवाइयां बनाने, गुणवत्ता जांचने और healthcare sector में काम करने के लिए तैयार करता है।',
        url: 'https://gamma.app/docs/1-BPharma--y378al1oulduhv1?mode=doc',
      },
      {
        name: '🎓 LLB (Bachelor of Laws)',
        level: 'Undergraduate',
        description:
          'LLB (Bachelor of Laws) एक 3 साल का professional undergraduate degree course है, जो students को lawyer, advocate, judge, legal advisor, solicitor या corporate legal role के लिए तैयार करता है। यह course mainly civil law और criminal law के Principles, Court Procedures, Legal Research और Professional Ethics सिखाता है।',
        url: 'https://gamma.app/docs/LLB-Bachelor-of-Laws-4rb9obv37i3bz6q?mode=doc',
      },
      {
        name: 'BJMC (Bachelor of Journalism & Mass Communication)',
        level: 'Undergraduate',
        description:
          'BJMC (Bachelor of Journalism & Mass Communication) एक 3 साल का undergraduate degree course है जो journalism, broadcasting, digital media, reporting, editing और media production सिखाता है। यह course students को आधुनिक पत्रकारिता (modern journalism), मीडिया टेक्नोलॉजी और मास कम्युनिकेशन के सभी पहलुओं में expert बनाता है।',
        url: 'https://gamma.app/docs/BJMC-Bachelor-of-Journalism-Mass-Communication-gk06mtq0vxn07ra?mode=doc',
      },
      {
        name: 'GNM - General Nursing and Midwifery',
        level: 'Diploma',
        description:
          'GNM (General Nursing and Midwifery) एक 3 से 3.5 साल काdiploma nursing course है, जो students को trained nurse बनने के लिए तैयार करता है। GNM course में hospital care, patient treatment, emergency response, health education, nursing procedures और medical equipment handling सिखाया जाता है।',
        url: 'https://gamma.app/docs/1-GNM--dmfwsu7663byfax?mode=doc',
      },
      {
        name: 'And More',
        level: 'Multiple Programmes',
        description:
          'Explore additional regular programmes based on your academic background and goals.',
        url: '/courses/regular',
      },
    ],
  },

  online: {
    label: 'Online',
    subtitle: 'Flexible online programmes',
    headline: 'Online Degree & Skill Courses',
    pageDescription:
      'Study accredited undergraduate, postgraduate, and career-oriented programmes from anywhere with flexible online learning pathways.',
    icon: Monitor,
    courses: [
      {
        name: 'BCA',
        level: 'Undergraduate',
        description:
          'Study computer applications through a flexible online learning pathway.',
        url: 'https://gamma.app/docs/1-BCA--jxeu5dvmu43amme',
      },
      {
        name: 'BBA',
        level: 'Undergraduate',
        description:
          'Study business and management with the flexibility of online learning.',
        url: 'https://gamma.app/docs/1-BBA--lto0rpwru1pxh68?mode=doc',
      },
      {
        name: 'B.Com',
        level: 'Undergraduate',
        description:
          'Build commerce, accounting and finance knowledge through online study.',
        url: 'https://gamma.app/docs/BCom--7qqztefzy1oi9xa?mode=doc',
      },
      {
        name: 'MBA',
        level: 'Postgraduate',
        description:
          'Develop management and business skills while continuing your other commitments.',
        url: 'https://gamma.app/docs/1-MBA--9pgmq6yzhffq1os?mode=doc',
      },
      {
        name: 'MCA',
        level: 'Postgraduate',
        description:
          'Advance your software, technology and computer application skills online.',
        url: 'https://gamma.app/docs/1-MCA--7llmrzzrq0inyjq?mode=doc',
      },
      {
        name: 'BA LL.B - Bachelor of Arts + Bachelor of Laws',
        level: 'Undergraduate',
        description:
          'BA LL.B एक 5 साल का Integrated Professional Law Course है, जो 12th के बाद Direct Lawyer / Judiciary Career शुरू करने के लिए best option माना जाता है। यह course Arts + Law का perfect combination है और court practice के लिए strong foundation देता है।.',
        url: 'https://gamma.app/docs/1-BA-LLB--em3aqlqo8ck30o2?mode=doc',
      },
      {
        name: 'B.Sc Nursing',
        level: 'Undergraduate',
        description:
          'B.Sc Nursing एक 4 साल का Professional Medical Degree Course है जो Nursing, Patient Care और Healthcare Sector में secure और respected career बनाने के लिए best option है..',
        url: 'https://gamma.app/docs/1-BSc-Nursing--sn4rhsrp7b42yek?mode=doc',
      },
      {
        name: 'B.Sc Agriculture',
        level: 'Undergraduate',
        description:
          'B.Sc Agriculture – Bachelor of Science in Agriculture B.Sc Agriculture एक 4 साल का Professional Degree Course है जो Modern Farming, Agriculture Science, Research और Government Agriculture Sector में career बनाने के लिए best option माना जाता है। यह course traditional farming से आगे बढ़कर scientific & technology-based agriculture सिखाता है।',
        url: 'https://gamma.app/docs/1-BSc-Agriculture--pe77e8vlzsd96bf?mode=doc',
      },
      {
        name: 'B.Sc Biotechnology',
        level: 'Undergraduate',
        description:
          'B.Sc Biotechnology एक 3 साल का Undergraduate Course है जो जीव विज्ञान और प्रौद्योगिकी (Biology + Technology) का combination है। यह Course आधुनिक विज्ञान (Modern Science) पर आधारित है और इसमेंdna, सेल्स, माइक्रो-ऑर्गेनिज्म, बायोलॉजिकल प्रोसेस और technology-based solution सिखाया जाता है।',
        url: 'https://gamma.app/docs/BSc-Biotechnology-thn0iic0nwc5pu6?mode=doc',
      },
      {
        name: 'B.Sc Forensic Science',
        level: 'Undergraduate',
        description:
          'B.Sc Forensic Science एक 3 साल का undergraduate degree course है जो students को Crime Investigation, Evidence Analysis, Fingerprint Study, DNA Testing और Forensic Lab Techniques की knowledge देता है।',
        url: 'https://gamma.app/docs/1-BSc-Forensic-Science--5rzj2hv1ggwvq0v?mode=doc',
      },
      {
        name: 'BFA (Bachelor of Fine Arts) in Fashion Designing',
        level: 'Undergraduate',
        description:
          'BFA (Bachelor of Fine Arts) in Fashion Designing 3–4 साल का professional degree course है, जो Fashion Industry, Garment Designing, Styling और Creative Field में career बनाने के लिए बनाया गया है। यह course sketching, textile knowledge, pattern making, garment construction और fashion marketing की practical training देता है।',
        url: 'https://gamma.app/docs/1-BFA-Fashion-Designing--82qaoozo9fkf3le?mode=doc',
      },
      {
        name: 'BPT- Bachelor of Physiotherapy',
        level: 'Undergraduate',
        description:
          'BPT (Bachelor of Physiotherapy) एक 4-5 साल का professional undergraduate degree course है, जो medical field में rehabilitation और therapy पर आधारित है। BPT course करने वाले students को Physical Examination, Diagnosis, Treatment Planning और Exercise Therapy के बारे में सिखाया जाता है ताकि वे शारीरिक चोटों, बीमारियों और अक्षमताओं (disabilities) वाले मरीजों का इलाज कर सकें।',
        url: 'https://gamma.app/docs/1-BPT--mmsq084t1dxnx2t?mode=doc',
      },
      {
        name: 'B.Pharma - Bachelor of Pharmacy',
        level: 'Undergraduate',
        description:
          'B.Pharma (Bachelor of Pharmacy) एक 4 साल का professional undergraduate degree course है जो Pharmacy, Medicinal Chemistry, Pharmaceutical Technology और Drug Formulation पर आधारित है। यह course students को pharmacist बनने, दवाइयां बनाने, गुणवत्ता जांचने और healthcare sector में काम करने के लिए तैयार करता है।',
        url: 'https://gamma.app/docs/1-BPharma--y378al1oulduhv1?mode=doc',
      },
      {
        name: '🎓 LLB (Bachelor of Laws)',
        level: 'Undergraduate',
        description:
          'LLB (Bachelor of Laws) एक 3 साल का professional undergraduate degree course है, जो students को lawyer, advocate, judge, legal advisor, solicitor या corporate legal role के लिए तैयार करता है। यह course mainly civil law और criminal law के Principles, Court Procedures, Legal Research और Professional Ethics सिखाता है।',
        url: 'https://gamma.app/docs/LLB-Bachelor-of-Laws-4rb9obv37i3bz6q?mode=doc',
      },
      {
        name: 'BJMC (Bachelor of Journalism & Mass Communication)',
        level: 'Undergraduate',
        description:
          'BJMC (Bachelor of Journalism & Mass Communication) एक 3 साल का undergraduate degree course है जो journalism, broadcasting, digital media, reporting, editing और media production सिखाता है। यह course students को आधुनिक पत्रकारिता (modern journalism), मीडिया टेक्नोलॉजी और मास कम्युनिकेशन के सभी पहलुओं में expert बनाता है।',
        url: 'https://gamma.app/docs/BJMC-Bachelor-of-Journalism-Mass-Communication-gk06mtq0vxn07ra?mode=doc',
      },
      {
        name: 'GNM - General Nursing and Midwifery',
        level: 'Diploma',
        description:
          'GNM (General Nursing and Midwifery) एक 3 से 3.5 साल काdiploma nursing course है, जो students को trained nurse बनने के लिए तैयार करता है। GNM course में hospital care, patient treatment, emergency response, health education, nursing procedures और medical equipment handling सिखाया जाता है।',
        url: 'https://gamma.app/docs/1-GNM--dmfwsu7663byfax?mode=doc',
      },
      {
        name: 'And More',
        level: 'Multiple Programmes',
        description:
          'Ask EduNex about additional online programmes and available options.',
        url: '/courses/online',
      },
    ],
  },

  distance: {
    label: 'Distance',
    subtitle: 'Study with greater flexibility',
    headline: 'Distance Learning Courses',
    pageDescription:
      'Pursue UGC-recognised distance degree programmes designed for working professionals and students who need greater schedule flexibility.',
    icon: BookOpen,
    courses: [
      {
        name: 'BCA',
        level: 'Undergraduate',
        description:
          'Build a strong foundation in computer applications, programming and technology.',
        url: 'https://gamma.app/docs/1-BCA--jxeu5dvmu43amme',
      },
      {
        name: 'BBA',
        level: 'Undergraduate',
        description:
          'Develop business, management, communication and entrepreneurship skills.',
        url: 'https://gamma.app/docs/1-BBA--lto0rpwru1pxh68?mode=doc',
      },
      {
        name: 'B.Tech',
        level: 'Undergraduate',
        description:
          'Explore engineering and technology programmes for modern career opportunities.',
        url: 'https://gamma.app/docs/1-BTech--lukqu7xki50c8n8?mode=doc',
      },
      {
        name: 'MBA',
        level: 'Postgraduate',
        description:
          'Develop advanced management, leadership and business skills.',
        url: 'https://gamma.app/docs/1-MBA--9pgmq6yzhffq1os?mode=doc',
      },
      {
        name: 'MCA',
        level: 'Postgraduate',
        description:
          'Build advanced knowledge in computer applications and software technology.',
        url: 'https://gamma.app/docs/1-MCA--7llmrzzrq0inyjq?mode=doc',
      },
      {
        name: 'BA - Bachelor of Arts',
        level: 'Undergraduate',
        description:
          'BA एक 3 साल का Graduation Degree Course है जो Arts, Humanities और Social Science field में career बनाने के लिए best option माना जाता है। यह course खासकर Government Job और Competitive Exams की तैयारी करने वाले students के लिए बहुत useful है।',
        url: 'https://gamma.app/docs/1-BA--e7ml5r5zs8hb317?mode=doc',
      },
      {
        name: 'B.Com',
        level: 'Undergraduate',
        description:
          'Build practical knowledge in accounting, finance and commerce.',
        url: 'https://gamma.app/docs/BCom--7qqztefzy1oi9xa?mode=doc',
      },
      {
        name: 'BA LL.B - Bachelor of Arts + Bachelor of Laws',
        level: 'Undergraduate',
        description:
          'BA LL.B एक 5 साल का Integrated Professional Law Course है, जो 12th के बाद Direct Lawyer / Judiciary Career शुरू करने के लिए best option माना जाता है। यह course Arts + Law का perfect combination है और court practice के लिए strong foundation देता है।.',
        url: 'https://gamma.app/docs/1-BA-LLB--em3aqlqo8ck30o2?mode=doc',
      },
      {
        name: 'B.Sc Nursing',
        level: 'Undergraduate',
        description:
          'B.Sc Nursing एक 4 साल का Professional Medical Degree Course है जो Nursing, Patient Care और Healthcare Sector में secure और respected career बनाने के लिए best option है..',
        url: 'https://gamma.app/docs/1-BSc-Nursing--sn4rhsrp7b42yek?mode=doc',
      },
      {
        name: 'B.Sc Agriculture',
        level: 'Undergraduate',
        description:
          'B.Sc Agriculture – Bachelor of Science in Agriculture B.Sc Agriculture एक 4 साल का Professional Degree Course है जो Modern Farming, Agriculture Science, Research और Government Agriculture Sector में career बनाने के लिए best option माना जाता है। यह course traditional farming से आगे बढ़कर scientific & technology-based agriculture सिखाता है।',
        url: 'https://gamma.app/docs/1-BSc-Agriculture--pe77e8vlzsd96bf?mode=doc',
      },
      {
        name: 'B.Sc Biotechnology',
        level: 'Undergraduate',
        description:
          'B.Sc Biotechnology एक 3 साल का Undergraduate Course है जो जीव विज्ञान और प्रौद्योगिकी (Biology + Technology) का combination है। यह Course आधुनिक विज्ञान (Modern Science) पर आधारित है और इसमेंdna, सेल्स, माइक्रो-ऑर्गेनिज्म, बायोलॉजिकल प्रोसेस और technology-based solution सिखाया जाता है।',
        url: 'https://gamma.app/docs/BSc-Biotechnology-thn0iic0nwc5pu6?mode=doc',
      },
      {
        name: 'B.Sc Forensic Science',
        level: 'Undergraduate',
        description:
          'B.Sc Forensic Science एक 3 साल का undergraduate degree course है जो students को Crime Investigation, Evidence Analysis, Fingerprint Study, DNA Testing और Forensic Lab Techniques की knowledge देता है।',
        url: 'https://gamma.app/docs/1-BSc-Forensic-Science--5rzj2hv1ggwvq0v?mode=doc',
      },
      {
        name: 'BFA (Bachelor of Fine Arts) in Fashion Designing',
        level: 'Undergraduate',
        description:
          'BFA (Bachelor of Fine Arts) in Fashion Designing 3–4 साल का professional degree course है, जो Fashion Industry, Garment Designing, Styling और Creative Field में career बनाने के लिए बनाया गया है। यह course sketching, textile knowledge, pattern making, garment construction और fashion marketing की practical training देता है।',
        url: 'https://gamma.app/docs/1-BFA-Fashion-Designing--82qaoozo9fkf3le?mode=doc',
      },
      {
        name: 'BPT- Bachelor of Physiotherapy',
        level: 'Undergraduate',
        description:
          'BPT (Bachelor of Physiotherapy) एक 4-5 साल का professional undergraduate degree course है, जो medical field में rehabilitation और therapy पर आधारित है। BPT course करने वाले students को Physical Examination, Diagnosis, Treatment Planning और Exercise Therapy के बारे में सिखाया जाता है ताकि वे शारीरिक चोटों, बीमारियों और अक्षमताओं (disabilities) वाले मरीजों का इलाज कर सकें।',
        url: 'https://gamma.app/docs/1-BPT--mmsq084t1dxnx2t?mode=doc',
      },
      {
        name: 'B.Pharma - Bachelor of Pharmacy',
        level: 'Undergraduate',
        description:
          'B.Pharma (Bachelor of Pharmacy) एक 4 साल का professional undergraduate degree course है जो Pharmacy, Medicinal Chemistry, Pharmaceutical Technology और Drug Formulation पर आधारित है। यह course students को pharmacist बनने, दवाइयां बनाने, गुणवत्ता जांचने और healthcare sector में काम करने के लिए तैयार करता है।',
        url: 'https://gamma.app/docs/1-BPharma--y378al1oulduhv1?mode=doc',
      },
      {
        name: '🎓 LLB (Bachelor of Laws)',
        level: 'Undergraduate',
        description:
          'LLB (Bachelor of Laws) एक 3 साल का professional undergraduate degree course है, जो students को lawyer, advocate, judge, legal advisor, solicitor या corporate legal role के लिए तैयार करता है। यह course mainly civil law और criminal law के Principles, Court Procedures, Legal Research और Professional Ethics सिखाता है।',
        url: 'https://gamma.app/docs/LLB-Bachelor-of-Laws-4rb9obv37i3bz6q?mode=doc',
      },
      {
        name: 'BJMC (Bachelor of Journalism & Mass Communication)',
        level: 'Undergraduate',
        description:
          'BJMC (Bachelor of Journalism & Mass Communication) एक 3 साल का undergraduate degree course है जो journalism, broadcasting, digital media, reporting, editing और media production सिखाता है। यह course students को आधुनिक पत्रकारिता (modern journalism), मीडिया टेक्नोलॉजी और मास कम्युनिकेशन के सभी पहलुओं में expert बनाता है।',
        url: 'https://gamma.app/docs/BJMC-Bachelor-of-Journalism-Mass-Communication-gk06mtq0vxn07ra?mode=doc',
      },
      {
        name: 'GNM - General Nursing and Midwifery',
        level: 'Diploma',
        description:
          'GNM (General Nursing and Midwifery) एक 3 से 3.5 साल काdiploma nursing course है, जो students को trained nurse बनने के लिए तैयार करता है। GNM course में hospital care, patient treatment, emergency response, health education, nursing procedures और medical equipment handling सिखाया जाता है।',
        url: 'https://gamma.app/docs/1-GNM--dmfwsu7663byfax?mode=doc',
      },
      {
        name: 'And More',
        level: 'Multiple Programmes',
        description:
          'Explore additional distance programmes based on your academic background and goals.',
        url: '/courses/distance',
      },
    ],
  },
};

export function getCourseImage(courseName: string): string {
  const name = courseName.toLowerCase();
  if (name.includes('commerce') || name.includes('b.com')) {
    return 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=1000&q=85';
  }
  if (name.includes('bca') || name.includes('mca') || name.includes('computer')) {
    return 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1000&q=85';
  }
  if (name.includes('mba') || name.includes('bba') || name.includes('management')) {
    return 'https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1000&q=85';
  }
  if (name.includes('law') || name.includes('llb')) {
    return 'https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=1000&q=85';
  }
  if (
    name.includes('nursing') ||
    name.includes('pharma') ||
    name.includes('physiotherapy') ||
    name.includes('bpt') ||
    name.includes('gnm')
  ) {
    return 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1000&q=85';
  }
  if (name.includes('agriculture')) {
    return 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1000&q=85';
  }
  if (name.includes('fashion') || name.includes('fine arts')) {
    return 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1000&q=85';
  }
  if (name.includes('biotechnology') || name.includes('science') || name.includes('forensic')) {
    return 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=1000&q=85';
  }
  if (name.includes('journalism') || name.includes('mass communication') || name.includes('bjmc')) {
    return 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=1000&q=85';
  }
  return 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1000&q=85';
}

export function getCourseDuration(courseName: string, level: string): string {
  const name = courseName.toLowerCase();
  if (level === 'Multiple Programmes') return 'Multiple Durations';
  if (level === 'Diploma') return name.includes('gnm') ? '3–3.5 Years' : 'Varies by Course';
  if (name.includes('ba ll.b') || name.includes('ba llb')) return '5 Years';
  if (name.includes('b.tech')) return '4 Years';
  if (
    name.includes('nursing') ||
    name.includes('agriculture') ||
    name.includes('b.pharma') ||
    name.includes('bpt')
  ) {
    return name.includes('bpt') ? '4–5 Years' : '4 Years';
  }
  if (name.includes('mba') || name.includes('mca')) return '2 Years';
  if (name.includes('llb') || name.includes('law')) return '3 Years';
  if (name.includes('bca') || name.includes('b.com')) return '3–4 Years';
  if (name.includes('fashion')) return '3–4 Years';
  return level === 'Postgraduate' ? '2 Years' : '3 Years';
}
