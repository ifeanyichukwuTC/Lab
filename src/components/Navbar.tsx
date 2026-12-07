import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { NAV_ITEMS, PERSONAL_IDENTITY } from '../data';
import { NavSectionId } from '../types';
import NigerianClock from './NigerianClock';

interface NavbarProps {
  activeSection: NavSectionId;
  onNavigate: (id: NavSectionId) => void;
}

export default function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 28);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (id: NavSectionId) => {
    const wasMobileOpen = mobileOpen;
    setMobileOpen(false);
    if (wasMobileOpen) {
      window.setTimeout(() => {
        onNavigate(id);
      }, 60);
    } else {
      onNavigate(id);
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        scrolled || mobileOpen
          ? 'bg-[#080807]/95 backdrop-blur-md border-b border-[#30271B]'
          : 'bg-[#080807]/40 backdrop-blur-xs border-b border-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-8 h-16 sm:h-[76px] flex items-center justify-between gap-2 sm:gap-4 lg:gap-6">
        {/* LEFT: Personal Luxury Wordmark */}
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="font-display font-medium text-[13px] sm:text-base lg:text-lg tracking-[0.12em] sm:tracking-[0.18em] lg:tracking-[0.22em] text-[#F3EBDD] hover:text-[#D4AF70] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF70] rounded-[2px]"
        >
          {PERSONAL_IDENTITY.wordmark}
        </button>

        {/* RIGHT: Desktop Navigation + Always-Visible Live Clock + Mobile Menu Trigger */}
        <div className="flex items-center gap-2 sm:gap-4 lg:gap-6 shrink-0">
          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-3.5 lg:gap-6 xl:gap-8"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`relative py-2 text-[12px] lg:text-[13px] font-medium tracking-[0.06em] lg:tracking-[0.08em] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF70] rounded-[2px] ${
                    isActive ? 'text-[#D4AF70]' : 'text-[#C0B7A8] hover:text-[#F3EBDD]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span
                      className="absolute left-0 right-0 bottom-0.5 h-px bg-[#D4AF70]"
                      aria-hidden="true"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Always visible on both mobile and desktop */}
          <NigerianClock />

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden min-w-[44px] min-h-[44px] -mr-2 flex items-center justify-center text-[#C0B7A8] hover:text-[#D4AF70] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF70] rounded-[2px]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.16 }}
            className="md:hidden absolute left-0 right-0 top-full bg-[#080807]/98 backdrop-blur-md border-b border-[#30271B] shadow-[0_18px_40px_rgba(0,0,0,0.65)] z-50"
          >
            <nav aria-label="Mobile Navigation" className="px-5 py-3 flex flex-col divide-y divide-[#30271B]/60">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    className={`w-full text-left min-h-[48px] flex items-center justify-between text-sm font-medium tracking-[0.08em] transition-colors cursor-pointer ${
                      isActive ? 'text-[#D4AF70]' : 'text-[#C0B7A8] hover:text-[#F3EBDD]'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && <span className="w-6 h-px bg-[#D4AF70]" aria-hidden="true" />}
                  </button>
                );
              })}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
