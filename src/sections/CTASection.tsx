import { Link } from 'react-router-dom';
import ScrollReveal from '../components/ScrollReveal';

export default function CTASection() {
  return (
    <section className="bg-deep-twilight py-[clamp(4rem,6vw,6rem)]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 text-center">
        <ScrollReveal>
          <h2 className="font-display font-bold text-[clamp(1.75rem,3.5vw,2.5rem)] text-light-cyan tracking-[-0.02em] mb-4">
            Ready to Ace Your Exam?
          </h2>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <p className="text-frosted-blue/70 max-w-[500px] mx-auto mb-8 leading-relaxed">
            Join hundreds of test-takers who achieved their dream scores with Algebra Testing Center.
          </p>
        </ScrollReveal>
        <ScrollReveal delay={0.2}>
          <Link
            to="/exams"
            className="inline-flex items-center px-9 py-3.5 bg-bright-teal-blue text-white font-semibold text-[0.9375rem] rounded-pill transition-colors duration-200 hover:bg-blue-green"
          >
            View Exam Schedule
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
