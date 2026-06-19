import { Link } from 'react-router-dom';
import { Phone, Mail, Instagram, Facebook } from 'lucide-react';
import ScrollReveal from './ScrollReveal';

const quickLinks = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About' },
  { path: '/services', label: 'Services' },
  { path: '/exams', label: 'Exams' },
  { path: '/pricing', label: 'Pricing' },
  { path: '/facilities', label: 'Facilities' },
];

const legalLinks = [
  { path: '/refund-policy', label: 'Refund Policy' },
  { path: '/privacy-policy', label: 'Privacy Policy' },
];

const supportLinks = [
  { path: '/contact', label: 'Contact' },
  { path: '/register', label: 'Register' },
  { path: '/book', label: 'Book Now' },
];

export default function Footer() {
  return (
    <footer className="relative bg-deep-twilight border-t border-[rgba(0,180,216,0.3)] overflow-hidden">
      {/* Watermark */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-display font-black text-[4rem] sm:text-[5rem] md:text-[6rem] text-frosted-blue/[0.05] uppercase tracking-[0.1em] whitespace-nowrap pointer-events-none select-none"
        aria-hidden="true"
      >
        ALGEBRA TESTING CENTER
      </div>

      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 pt-16 pb-8">
        <ScrollReveal className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 mb-12" stagger={80}>
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img
                src="/images/atc-logo-full.png"
                alt="ATC"
                loading="lazy"
                decoding="async"
                className="w-8 h-8 object-contain"
              />
              <span className="font-display font-bold text-light-cyan">
                Algebra Testing Center
              </span>
            </div>
            <p className="text-frosted-blue/50 text-sm leading-relaxed">
              Empowering Futures, One Exam at a Time
            </p>
            <p className="text-frosted-blue/40 text-xs mt-4">
              5 Oba Ademola Road II,<br />
              Abeokuta 111101, Ogun State, Nigeria
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-light-cyan font-display font-semibold text-sm uppercase tracking-wider mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-frosted-blue/70 text-sm hover:text-light-cyan transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-light-cyan font-display font-semibold text-sm uppercase tracking-wider mb-4">
              Legal
            </h4>
            <ul className="space-y-2">
              {legalLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-frosted-blue/70 text-sm hover:text-light-cyan transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <h4 className="text-light-cyan font-display font-semibold text-sm uppercase tracking-wider mb-4 mt-6">
              Support
            </h4>
            <ul className="space-y-2">
              {supportLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-frosted-blue/70 text-sm hover:text-light-cyan transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="text-light-cyan font-display font-semibold text-sm uppercase tracking-wider mb-4">
              Connect
            </h4>
            <div className="flex items-center gap-3">
              <a
                href="https://wa.me/2348141823724"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center rounded-full border border-frosted-blue/20 text-frosted-blue/50 hover:text-sky-aqua hover:border-sky-aqua/40 transition-all duration-200"
                aria-label="WhatsApp"
              >
                <Phone size={18} />
              </a>
              <a
                href="mailto:info@algebratestingcenter.com"
                className="w-10 h-10 flex items-center justify-center rounded-full border border-frosted-blue/20 text-frosted-blue/50 hover:text-sky-aqua hover:border-sky-aqua/40 transition-all duration-200"
                aria-label="Email"
              >
                <Mail size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 flex items-center justify-center rounded-full border border-frosted-blue/20 text-frosted-blue/50 hover:text-sky-aqua hover:border-sky-aqua/40 transition-all duration-200"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href="#"
                className="w-10 h-10 flex items-center justify-center rounded-full border border-frosted-blue/20 text-frosted-blue/50 hover:text-sky-aqua hover:border-sky-aqua/40 transition-all duration-200"
                aria-label="Facebook"
              >
                <Facebook size={18} />
              </a>
            </div>
            <div className="mt-6">
              <p className="text-frosted-blue/40 text-xs">
                <span className="text-frosted-blue/60">Phone:</span> 08141823724
              </p>
              <p className="text-frosted-blue/40 text-xs mt-1">
                <span className="text-frosted-blue/60">Email:</span> info@algebratestingcenter.com
              </p>
            </div>
          </div>
        </ScrollReveal>
        {/* Bottom bar */}
        <div className="border-t border-[rgba(0,180,216,0.3)] pt-6 text-center">
          <p className="text-frosted-blue/30 text-xs tracking-wide">
            &copy; 2026 Algebra Testing Center. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
