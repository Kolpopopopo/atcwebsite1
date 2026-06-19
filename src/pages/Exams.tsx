import { Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import ScrollReveal from '../components/ScrollReveal';

const exams = [
  {
    code: 'IELTS',
    name: 'International English Language Testing System',
    description: "The world's most popular English language test for study, work, and migration.",
    price: '₦25,000 - ₦60,000',
    features: [
      'Expert instructors with 5+ years experience',
      'Full-length practice tests every week',
      'Speaking mock interviews',
      'Complete study materials included',
      'Academic & General Training modules',
    ],
  },
  {
    code: 'PTE',
    name: 'PTE Academic',
    description: 'Fast, fair, and flexible English testing powered by AI.',
    price: '₦25,000 - ₦50,000',
    features: [
      'Computer-based test strategies',
      'AI-scoring simulation practice',
      'Flexible scheduling options',
      'Score improvement strategies',
      'Same-day results training',
    ],
  },
  {
    code: 'CELPIP',
    name: 'Canadian English Language Proficiency Index Program',
    description: "Canada's leading English language test for immigration and professional designation.",
    price: '₦25,000 - ₦50,000',
    features: [
      'Canadian-focused language training',
      'All modules covered (LS & General)',
      'Practice materials included',
      'Expert guidance on Canadian requirements',
      'Immigration pathway consultation',
    ],
  },
  {
    code: 'TOEFL',
    name: 'TOEFL iBT',
    description: 'The premier test of academic English communication.',
    price: '₦30,000 - ₦50,000',
    features: [
      'Reading, Listening, Speaking, Writing modules',
      'Test-taking strategies',
      'Practice exams with scoring',
      'Academic vocabulary building',
      'Time management techniques',
    ],
  },
  {
    code: 'GRE',
    name: 'GRE General Test',
    description: 'The most widely accepted graduate admissions test worldwide.',
    price: '₦50,000 - ₦120,000',
    features: [
      'Verbal & Quantitative reasoning',
      'Analytical writing preparation',
      'Vocabulary building system',
      'Practice tests with detailed analytics',
      'Strategic preparation framework',
    ],
  },
];

export default function Exams() {
  return (
    <main className="pt-[72px]">
      {/* Hero */}
      <section className="bg-deep-twilight py-20 md:py-28">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 text-center">
          <h1 className="font-display font-bold text-[clamp(2rem,5vw,3.5rem)] text-light-cyan tracking-[-0.02em] mb-4">
            International Exams
          </h1>
          <p className="text-frosted-blue/60 max-w-[600px] mx-auto leading-relaxed">
            Register and prepare for the world's leading English proficiency and graduate admissions tests.
          </p>
        </div>
      </section>

      {/* Exam Cards */}
      <section className="bg-white py-[clamp(4rem,8vw,7rem)]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {exams.map((exam, i) => (
              <ScrollReveal key={exam.code} delay={i * 0.1}>
                <div className="bg-white border border-[rgba(0,119,182,0.15)] rounded-card p-8 transition-all duration-300 hover:border-bright-teal-blue h-full flex flex-col">
                  <span className="font-mono text-[2rem] font-medium text-bright-teal-blue mb-1">
                    {exam.code}
                  </span>
                  <h3 className="font-display font-semibold text-lg text-text-dark mb-3 tracking-[-0.01em]">
                    {exam.name}
                  </h3>
                  <p className="text-sm text-text-secondary leading-relaxed mb-4">
                    {exam.description}
                  </p>
                  <p className="font-mono text-bright-teal-blue font-medium text-base mb-5">
                    {exam.price}
                  </p>
                  <ul className="space-y-2 mb-6 flex-1">
                    {exam.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm text-text-secondary">
                        <Check size={14} className="text-sky-aqua mt-0.5 shrink-0" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link
                    to="/register"
                    className="inline-flex items-center justify-center w-full px-6 py-2.5 border border-bright-teal-blue text-bright-teal-blue font-semibold text-sm rounded-pill transition-all duration-300 hover:bg-bright-teal-blue hover:text-white"
                  >
                    Register Now
                  </Link>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
