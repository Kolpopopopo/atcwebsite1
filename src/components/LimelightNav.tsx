import { useState, useRef, useLayoutEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, BookOpen, UserPlus, Phone, Menu, X } from 'lucide-react';

const navItems = [
  { path: '/', icon: Home, label: 'Home' },
  { path: '/exams', icon: BookOpen, label: 'Exams' },
  { path: '/register', icon: UserPlus, label: 'Register' },
  { path: '/contact', icon: Phone, label: 'Contact' },
];

const menuLinks = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About' },
  { path: '/services', label: 'Services' },
  { path: '/exams', label: 'Exams' },
  { path: '/pricing', label: 'Pricing' },
  { path: '/facilities', label: 'Facilities' },
  { path: '/contact', label: 'Contact' },
  { path: '/register', label: 'Register' },
  { path: '/book', label: 'Book Now' },
];

export default function LimelightNav() {
  const location = useLocation();
  const [activeIndex, setActiveIndex] = useState(() => {
    const idx = navItems.findIndex((item) => item.path === location.pathname);
    return idx >= 0 ? idx : 0;
  });
  const [isReady, setIsReady] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const navRef = useRef<HTMLElement | null>(null);
  const navItemRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const limelightRef = useRef<HTMLDivElement | null>(null);

  useLayoutEffect(() => {
    const idx = navItems.findIndex((item) => item.path === location.pathname);
    if (idx >= 0) setActiveIndex(idx);
  }, [location.pathname]);

  useLayoutEffect(() => {
    const limelight = limelightRef.current;
    const activeItem = navItemRefs.current[activeIndex];
    const nav = navRef.current;
    if (!limelight || !activeItem || !nav) return;

    const updatePosition = () => {
      const itemLeft = (activeItem as HTMLElement).offsetLeft;
      const itemWidth = (activeItem as HTMLElement).offsetWidth;
      const limelightLeft = itemLeft + itemWidth / 2 - limelight.offsetWidth / 2;
      limelight.style.left = '0px';
      limelight.style.transform = `translateX(${limelightLeft}px)`;
    };

    requestAnimationFrame(() => {
      updatePosition();
      if (!isReady) {
        setIsReady(true);
      }
    });

    window.addEventListener('resize', updatePosition);
    return () => window.removeEventListener('resize', updatePosition);
  }, [activeIndex, isReady]);

  return (
    <>
      {/* Bottom Dock */}
      <nav ref={navRef} className="fixed bottom-0 left-0 right-0 z-50 h-16 bg-[#0a1628]/95 border-t border-[rgba(0,180,216,0.3)] flex items-center justify-around px-2 lg:hidden backdrop-blur-md">
        {navItems.map(({ path, icon: Icon, label }, index) => (
          <Link
            key={path}
            to={path}
            ref={(el) => { navItemRefs.current[index] = el; }}
            className="relative z-20 flex flex-col items-center justify-center h-full px-4 py-1 min-w-[60px]"
            onClick={() => setActiveIndex(index)}
            aria-label={label}
          >
            <Icon
              size={22}
              className={`${
                activeIndex === index 
                  ? 'animate-limelight-pulse text-[#00b4d8] opacity-100 drop-shadow-[0_0_8px_rgba(0,180,216,0.8)]' 
                  : 'transition-all duration-300 text-[#90e0ef] opacity-40'
              }`}
            />
            <span
              className={`text-[10px] mt-0.5 font-medium ${
                activeIndex === index 
                  ? 'animate-limelight-pulse text-[#00b4d8] opacity-100 drop-shadow-[0_0_6px_rgba(0,180,216,0.6)]' 
                  : 'transition-all duration-300 text-[#90e0ef] opacity-40'
              }`}
            >
              {label}
            </span>
            
            {/* Reflection glow under active item */}
            {activeIndex === index && (
              <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-[#00b4d8]/20 blur-xl pointer-events-none" />
            )}
          </Link>
        ))}
        
        {/* Menu Button - Separate from nav items, no limelight tracking */}
        <button
          onClick={() => setMenuOpen(true)}
          className="relative z-20 flex flex-col items-center justify-center h-full px-4 py-1 min-w-[60px]"
          aria-label="Menu"
        >
          <Menu size={22} className="text-[#90e0ef] opacity-40" />
          <span className="text-[10px] mt-0.5 font-medium text-[#90e0ef] opacity-40">Menu</span>
        </button>

        {/* Limelight indicator - Only tracks the 4 nav items */}
        <div
          ref={limelightRef}
          className="absolute top-0 z-10 w-11 h-[5px] rounded-full bg-[#00b4d8] shadow-[0_0_20px_rgba(0,180,216,0.6),0_0_40px_rgba(0,180,216,0.3)] transition-transform duration-300 ease-out"
          style={{
            left: '0px',
            transform: !isReady ? 'translateX(-999px)' : undefined,
            transitionTimingFunction: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)',
          }}
        >
          {/* Main cone of light */}
          <div className="absolute left-1/2 -translate-x-1/2 top-[5px] w-[180%] h-20 [clip-path:polygon(10%_0,90%_0,50%_100%)] bg-gradient-to-b from-[#00b4d8]/40 via-[#00b4d8]/10 to-transparent pointer-events-none" />
          
          {/* Secondary softer glow */}
          <div className="absolute left-1/2 -translate-x-1/2 top-[5px] w-[300%] h-24 [clip-path:polygon(20%_0,80%_0,50%_100%)] bg-gradient-to-b from-[#00b4d8]/20 via-[#00b4d8]/5 to-transparent pointer-events-none blur-sm" />
          
          {/* Top point light */}
          <div className="absolute left-1/2 -translate-x-1/2 -top-1 w-2 h-2 rounded-full bg-[#00b4d8] shadow-[0_0_10px_rgba(0,180,216,1)]" />
        </div>
      </nav>

      {/* Full menu overlay */}
      {menuOpen && (
        <div className="fixed inset-0 z-[60] bg-[#0a1628]/98 backdrop-blur-lg flex flex-col items-center justify-center lg:hidden">
          <button
            onClick={() => setMenuOpen(false)}
            className="absolute top-4 right-4 p-2 text-[#90e0ef] hover:text-[#00b4d8] transition-colors"
            aria-label="Close menu"
          >
            <X size={28} />
          </button>
          {menuLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setMenuOpen(false)}
              className="py-3 text-xl font-semibold text-[#caf0f8]/80 hover:text-[#00b4d8] transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </>
  );
}