import ScrollReveal from '../components/ScrollReveal';

const sections = [
  {
    title: 'Lecture Programs (IELTS, PTE, CELPIP, TOEFL, GRE)',
    content: [
      'Refunds are non-refundable once classes have started.',
      'Before start: Refund granted minus 10% administrative fee.',
      'Missed classes are not refundable; you may join another batch if space is available.',
      'Classes rescheduled by us are always compensated with a new date.',
    ],
  },
  {
    title: 'Exam Registration Fees',
    content: [
      'Registration service fees (₦5,000) are non-refundable once processing has begun.',
      'Official exam fees are subject to respective exam body\'s refund policy (IELTS/ETS/Pearson/Paragon).',
      'Cancellation before processing: 90% refund (10% admin fee).',
    ],
  },
  {
    title: 'Mock Exam Bookings',
    content: [
      'Refunds are non-refundable after the test has been taken.',
      'Cancellation 48 hours before: 80% refund.',
      'Cancellation 24 hours before: 50% refund.',
      'Less than 24 hours: No refund.',
    ],
  },
  {
    title: 'Private Tutoring Sessions',
    content: [
      'Refunds are non-refundable after the session has commenced.',
      'Cancellation 24 hours before: Full refund.',
      'No-show: No refund, session forfeited.',
    ],
  },
  {
    title: 'Inability to Use Service (Client Fault)',
    content: [
      'No refunds for: Late arrival, failure to attend lecture, failure to take mock exam within booked time, personal emergencies, change of schedule, or failure to comply with centre rules.',
    ],
  },
  {
    title: 'Inability to Provide Service (Our Fault)',
    content: [
      'If ATC fails to deliver due to facility issues, technical problems, or scheduling errors: Free reschedule OR proportional refund will be offered.',
    ],
  },
  {
    title: 'Payment Processing',
    content: [
      'Approved refunds are processed within 3-7 working days.',
      'Refunds are made via bank transfer only.',
      'Original receipt must be presented for refund processing.',
    ],
  },
];

export default function RefundPolicy() {
  return (
    <main className="pt-[72px]">
      <section className="bg-white py-[clamp(4rem,8vw,7rem)]">
        <div className="max-w-[800px] mx-auto px-4 sm:px-6">
          <ScrollReveal>
            <h1 className="font-display font-bold text-[clamp(2rem,4vw,3rem)] text-text-dark tracking-[-0.02em] mb-2">
              Refund & Cancellation Policy
            </h1>
            <p className="text-xs text-text-secondary uppercase tracking-wider mb-10">
              Effective: June 2026
            </p>
          </ScrollReveal>

          <div className="space-y-10">
            {sections.map((section, i) => (
              <ScrollReveal key={section.title} delay={i * 0.05}>
                <div>
                  <h2 className="font-display font-semibold text-lg text-text-dark mb-3 tracking-[-0.01em]">
                    {i + 1}. {section.title}
                  </h2>
                  <ul className="space-y-2">
                    {section.content.map((item) => (
                      <li key={item} className="text-sm text-text-secondary leading-relaxed flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-bright-teal-blue mt-1.5 shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </ScrollReveal>
            ))}
          </div>

          <ScrollReveal delay={0.4}>
            <div className="mt-12 pt-8 border-t border-[rgba(0,119,182,0.15)]">
              <h2 className="font-display font-semibold text-lg text-text-dark mb-3">Contact for Refund Support</h2>
              <div className="text-sm text-text-secondary space-y-1">
                <p><span className="font-medium text-text-dark">Phone:</span> 08141823724</p>
                <p><span className="font-medium text-text-dark">Email:</span> refunds@algebratestingcenter.com</p>
                <p><span className="font-medium text-text-dark">Website:</span> www.algebratestingcenter.com</p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}
