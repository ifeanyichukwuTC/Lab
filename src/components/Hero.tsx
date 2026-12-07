import { motion } from 'motion/react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { PERSONAL_IDENTITY } from '../data';
import { NavSectionId } from '../types';

interface HeroProps {
  onNavigate: (id: NavSectionId) => void;
}

export default function Hero({ onNavigate }: HeroProps) {
  return (
    <section
      id="home"
      className="relative bg-[#080807] min-h-[calc(100vh-76px)] flex items-center py-20 sm:py-24 lg:py-28 px-5 sm:px-8 overflow-hidden"
    >
      {/* Background Portrait Layer */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden" aria-hidden="true">
        <div className="relative w-full h-full lg:w-[58%] lg:ml-auto">
          <img
            src={PERSONAL_IDENTITY.portraitPath}
            alt=""
            className="w-full h-full object-cover object-[center_12%] opacity-80 sm:opacity-85 lg:opacity-95"
          />
          {/* Seamless left-edge obsidian fade on desktop so portrait melts into the dark editorial background */}
          <div className="absolute inset-y-0 left-0 w-48 bg-gradient-to-r from-[#080807] via-[#080807]/75 to-transparent hidden lg:block" />
        </div>
        {/* Desktop left-side obsidian gradient for crisp foreground typography */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#080807] via-[#080807]/80 to-transparent hidden lg:block" />
        {/* Mobile & tablet contrast overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#080807] via-[#080807]/72 to-[#080807]/35 lg:hidden" />
        {/* Top & bottom obsidian edge vignettes */}
        <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#080807]/80 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#080807] to-transparent" />
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 max-w-6xl mx-auto w-full">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-xl lg:max-w-[600px] space-y-6 sm:space-y-8"
        >
          <p className="text-[11px] sm:text-xs font-medium tracking-[0.26em] text-[#D4AF70] uppercase">
            {PERSONAL_IDENTITY.heroLabel}
          </p>

          <div className="space-y-4 sm:space-y-5">
            <h1 className="font-display font-normal text-[2.85rem] sm:text-[4.25rem] lg:text-[4.9rem] xl:text-[5.5rem] text-[#F3EBDD] leading-[0.98] tracking-[-0.02em]">
              IFEANYICHUKWU
              <span className="block italic font-normal text-[#D4AF70] mt-1">
                TC.
              </span>
            </h1>

            <div className="w-16 h-px bg-[#B58A45]/80" aria-hidden="true" />

            <p className="font-display italic font-normal text-[1.4rem] sm:text-[1.75rem] lg:text-[1.95rem] text-[#E8D4AA] leading-[1.3]">
              {PERSONAL_IDENTITY.tagline}
            </p>
          </div>

          <p className="text-[15px] sm:text-[17px] text-[#C0B7A8] leading-[1.8] max-w-xl">
            {PERSONAL_IDENTITY.heroIntro}
          </p>

          {/* Primary & Secondary Editorial Actions */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="min-h-[48px] px-7 py-3 bg-[#D4AF70] hover:bg-[#E8D4AA] text-[#080807] text-xs font-semibold tracking-[0.14em] uppercase rounded-[2px] inline-flex items-center justify-center gap-2.5 transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8D4AA]"
            >
              <span>Explore My Story</span>
              <ArrowDown className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="min-h-[48px] px-7 py-3 bg-[#080807]/60 hover:bg-[#12110E] text-[#F3EBDD] hover:text-[#D4AF70] border border-[#B58A45]/70 hover:border-[#D4AF70] text-xs font-medium tracking-[0.14em] uppercase rounded-[2px] inline-flex items-center justify-center gap-2.5 transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer backdrop-blur-xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF70]"
            >
              <span>Get in Touch</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#D4AF70]" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
