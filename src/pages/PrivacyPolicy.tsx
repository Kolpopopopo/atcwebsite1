import ScrollReveal from '../components/ScrollReveal';

const tocLinks = [
  { id: 'introduction', label: 'Introduction' },
  { id: 'information-collected', label: 'Information We Collect' },
  { id: 'collection-methods', label: 'How We Collect Information' },
  { id: 'usage', label: 'How We Use Your Information' },
  { id: 'cookies', label: 'Cookies and Tracking' },
  { id: 'sharing', label: 'How We Share Information' },
  { id: 'security', label: 'Data Security' },
  { id: 'retention', label: 'Data Retention' },
  { id: 'rights', label: 'Your Rights' },
  { id: 'children', label: "Children's Privacy" },
  { id: 'third-party', label: 'Third-Party Links' },
  { id: 'changes', label: 'Changes to This Policy' },
  { id: 'contact', label: 'Contact Us' },
];

const sections = [
  {
    id: 'introduction',
    title: '1. Introduction',
    paragraphs: [
      'Algebra Testing Center ("we," "us," or "our") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website (www.algebratestingcenter.com) and use our services. By accessing or using our services, you agree to the terms of this Privacy Policy.',
    ],
  },
  {
    id: 'information-collected',
    title: '2. Information We Collect',
    paragraphs: [
      'We may collect the following types of information:',
    ],
    list: [
      'Personal Information: Full name, email address, phone number, residential address, date of birth, nationality, and identification documents (passport, national ID)',
      'Exam Information: Exam type preferences, test dates, scores, registration details, and exam history',
      'Payment Information: Bank details, transaction records, and payment history',
      'Technical Information: IP address, browser type, device information, operating system, and cookies',
      'Communication Data: Emails, messages, and feedback submitted through our contact forms or support channels',
    ],
  },
  {
    id: 'collection-methods',
    title: '3. How We Collect Information',
    paragraphs: [],
    list: [
      'Directly from you: When you fill out registration forms, contact forms, or communicate with us',
      'Automatically: Through cookies, web beacons, and analytics tools when you browse our website',
      'From third parties: Exam bodies (IELTS, ETS, Pearson, Paragon) for verification and registration purposes',
    ],
  },
  {
    id: 'usage',
    title: '4. How We Use Your Information',
    paragraphs: ['We use your information for the following purposes:'],
    list: [
      'To process exam registrations and bookings',
      'To provide lecture programs and training services',
      'To communicate with you about your bookings, schedules, and updates',
      'To process payments and issue receipts',
      'To improve our website, services, and customer experience',
      'To comply with legal obligations and exam body requirements',
      'To send promotional materials and newsletters (with your consent)',
      'To prevent fraud and ensure security',
    ],
  },
  {
    id: 'cookies',
    title: '5. Cookies and Tracking Technologies',
    paragraphs: [
      'We use cookies and similar tracking technologies to remember your preferences and settings, analyze website traffic and user behavior, improve website functionality and performance, and deliver targeted advertising (with consent).',
      'Types of cookies we use: Essential Cookies (required for the website to function), Analytics Cookies (help us understand visitor interactions), Preference Cookies (remember your settings), and Marketing Cookies (deliver relevant advertisements). You can manage cookie preferences through your browser settings.',
    ],
  },
  {
    id: 'sharing',
    title: '6. How We Share Your Information',
    paragraphs: ['We may share your information with:'],
    list: [
      'Exam Bodies: IELTS (British Council/IDP), ETS (TOEFL/GRE), Pearson (PTE), Paragon Testing (CELPIP) — for registration and score reporting',
      'Service Providers: Payment processors, IT support, and hosting providers who assist in delivering our services',
      'Legal Authorities: When required by law, court order, or to protect our rights',
      'Business Partners: BestBrain Academy and other educational partners (with your consent)',
    ],
    extra: 'We do not sell your personal information to third parties.',
  },
  {
    id: 'security',
    title: '7. Data Security',
    paragraphs: [
      'We implement appropriate technical and organizational measures to protect your personal information, including SSL/TLS encryption for data transmission, secure servers with firewalls and access controls, regular security audits and vulnerability assessments, staff training on data protection practices, and limited access to personal data on a need-to-know basis.',
      'However, no method of transmission over the internet is 100% secure. While we strive to protect your information, we cannot guarantee absolute security.',
    ],
  },
  {
    id: 'retention',
    title: '8. Data Retention',
    paragraphs: [
      'We retain your personal information for as long as necessary to fulfill the purposes for which it was collected, comply with legal and regulatory requirements, and resolve disputes and enforce our agreements. Typically, we retain registration and payment records for 7 years. You may request deletion of your data subject to legal obligations.',
    ],
  },
  {
    id: 'rights',
    title: '9. Your Rights',
    paragraphs: ['Under applicable data protection laws, you have the right to:'],
    list: [
      'Access: Request a copy of the personal information we hold about you',
      'Rectification: Request correction of inaccurate or incomplete information',
      'Erasure: Request deletion of your personal information ("right to be forgotten")',
      'Restriction: Request limitation of processing in certain circumstances',
      'Portability: Request transfer of your data to another service provider',
      'Objection: Object to processing for direct marketing or legitimate interests',
      'Withdraw Consent: Withdraw consent at any time (where processing is based on consent)',
    ],
    extra: 'To exercise these rights, contact us at privacy@algebratestingcenter.com.',
  },
  {
    id: 'children',
    title: "10. Children's Privacy",
    paragraphs: [
      'Our services are not directed to individuals under the age of 16. We do not knowingly collect personal information from children. If you believe we have collected information from a child, please contact us immediately.',
    ],
  },
  {
    id: 'third-party',
    title: '11. Third-Party Links',
    paragraphs: [
      'Our website may contain links to third-party websites (e.g., exam body portals, payment gateways). We are not responsible for the privacy practices of these external sites. We encourage you to review their privacy policies.',
    ],
  },
  {
    id: 'changes',
    title: '12. Changes to This Privacy Policy',
    paragraphs: [
      'We may update this Privacy Policy from time to time. Changes will be posted on this page with an updated effective date. We encourage you to review this policy periodically.',
    ],
  },
  {
    id: 'contact',
    title: '13. Contact Us',
    paragraphs: [
      'If you have any questions, concerns, or requests regarding this Privacy Policy or our data practices, please contact us:',
    ],
    list: [
      'Email: privacy@algebratestingcenter.com',
      'Phone: 08141823724',
      'Address: 5 Oba Ademola Road II, Abeokuta 111101, Ogun State, Nigeria',
    ],
    extra: 'Effective Date: June 2026',
  },
];

export default function PrivacyPolicy() {
  return (
    <main className="pt-[72px]">
      <section className="bg-white py-[clamp(4rem,8vw,7rem)]">
        <div className="max-w-[800px] mx-auto px-4 sm:px-6">
          <ScrollReveal>
            <h1 className="font-display font-bold text-[clamp(2rem,4vw,3rem)] text-text-dark tracking-[-0.02em] mb-2">
              Privacy Policy
            </h1>
            <p className="text-xs text-text-secondary uppercase tracking-wider mb-8">
              Effective: June 2026
            </p>
          </ScrollReveal>

          {/* Table of Contents */}
          <ScrollReveal delay={0.1}>
            <div className="bg-off-white border border-[rgba(0,119,182,0.15)] rounded-card p-6 mb-10">
              <h2 className="font-display font-semibold text-sm text-text-dark uppercase tracking-wider mb-4">
                Table of Contents
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {tocLinks.map((link) => (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      className="text-sm text-bright-teal-blue hover:underline"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>

          {/* Sections */}
          <div className="space-y-10">
            {sections.map((section, i) => (
              <ScrollReveal key={section.id} delay={i * 0.03}>
                <div id={section.id}>
                  <h2 className="font-display font-semibold text-lg text-text-dark mb-3 tracking-[-0.01em]">
                    {section.title}
                  </h2>
                  {section.paragraphs.map((p) => (
                    <p key={p} className="text-sm text-text-secondary leading-relaxed mb-3">
                      {p}
                    </p>
                  ))}
                  {section.list && (
                    <ul className="space-y-2 mb-3">
                      {section.list.map((item) => (
                        <li key={item} className="text-sm text-text-secondary leading-relaxed flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-bright-teal-blue mt-1.5 shrink-0" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  )}
                  {section.extra && (
                    <p className="text-sm text-text-secondary leading-relaxed mt-3">
                      {section.extra}
                    </p>
                  )}
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
