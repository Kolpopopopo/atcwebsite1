import FluidBackground from '../components/FluidBackground';
import RollingExamText from '../components/RollingExamText';
import ScrollReveal from '../components/ScrollReveal';

export default function HeroSection() {
  return (
    <section className="relative min-h-[100dvh] w-full flex items-center justify-center overflow-hidden bg-deep-twilight">
      {/* Fluid shader background */}
      <FluidBackground />

      {/* Vignette overlay */}
      <div className="absolute inset-0 z-[1] pointer-events-none bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.03)_0%,transparent_70%)]" />

      {/* Bottom fade to next section */}
      <div className="absolute bottom-0 left-0 right-0 h-40 z-[1] bg-gradient-to-t from-deep-twilight to-transparent pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 w-full max-w-[900px] mx-auto px-4 sm:px-6 text-center pt-20">
        <ScrollReveal stagger={120} className="space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-pill border border-sky-aqua/[0.15] bg-sky-aqua/[0.05] mb-8 md:mb-10">
            <span className="w-2 h-2 rounded-full bg-bright-teal-blue" />
            <span className="text-xs text-frosted-blue/60 tracking-[0.08em] uppercase font-medium">
              International Exam Centre
            </span>
          </div>

          <h1 className="font-display font-bold text-[clamp(2.5rem,8vw,6.5rem)] leading-[1.05] tracking-[-0.03em] mb-3 md:mb-4 bg-gradient-to-b from-[#caf0f8] to-[#90e0ef]/80 bg-clip-text text-transparent">
            ALGEBRA TESTING CENTER
          </h1>

          <h2 className="font-display font-bold text-[clamp(1.25rem,3vw,2.25rem)] leading-[1.15] tracking-[-0.02em] mb-6 md:mb-8">
            <span className="text-gradient-blue">Your Gateway to Global Success</span>
          </h2>

          <div className="mb-6 md:mb-8">
            <RollingExamText />
          </div>

          <p className="text-sm sm:text-base text-frosted-blue/50 font-light tracking-wide max-w-[520px] mx-auto leading-relaxed">
            Premium exam registration and expert lecture programs for CELPIP, PTE, IELTS, TOEFL, and GRE.
          </p>
        </ScrollReveal>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2">
        <div className="w-px h-10 bg-frosted-blue/30 animate-scroll-pulse" />
      </div>
    </section>
  );
}
