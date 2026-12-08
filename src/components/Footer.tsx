import { ArrowUp } from 'lucide-react';
import { FOOTER_NAV_ITEMS, PERSONAL_IDENTITY } from '../data';
import { NavSectionId } from '../types';

interface FooterProps {
  onNavigate: (id: NavSectionId) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-[#30271B] bg-[#080807] py-14 px-5 sm:px-8">
      <div className="max-w-6xl mx-auto flex flex-col gap-10">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="space-y-2">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="min-h-[44px] inline-flex items-center font-display font-medium text-base tracking-[0.22em] text-[#F3EBDD] hover:text-[#D4AF70] transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF70] rounded-[2px]"
            >
              {PERSONAL_IDENTITY.wordmark}
            </button>
            <p className="font-display italic text-base text-[#C0B7A8]">
              {PERSONAL_IDENTITY.tagline}
            </p>
          </div>

          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-1 sm:gap-8"
          >
            {FOOTER_NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className="min-h-[44px] inline-flex items-center text-xs font-medium tracking-[0.08em] text-[#A9A195] hover:text-[#D4AF70] transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF70] rounded-[2px]"
              >
                {item.label}
              </button>
            ))}
            <a
              href={`mailto:${PERSONAL_IDENTITY.contactEmail}`}
              className="min-h-[44px] inline-flex items-center text-xs font-medium tracking-[0.04em] text-[#E8D4AA] hover:text-[#D4AF70] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF70] rounded-[2px]"
            >
              {PERSONAL_IDENTITY.contactEmail}
            </a>
          </nav>
        </div>

        <div className="pt-8 border-t border-[#30271B]/70 flex items-center justify-between gap-4">
          <span className="text-xs text-[#777168] tracking-[0.06em] tabular-nums">
            © {new Date().getFullYear()} {PERSONAL_IDENTITY.wordmark}. All rights reserved.
          </span>

          <button
            type="button"
            onClick={() => onNavigate('home')}
            aria-label="Back to top"
            className="min-w-[44px] min-h-[44px] shrink-0 flex items-center justify-center rounded-[2px] border border-[#30271B] bg-[#12110E] hover:border-[#D4AF70] text-[#A9A195] hover:text-[#D4AF70] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF70]"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
}
