import { Mail } from 'lucide-react';
import { CONTACT_SECTION, PERSONAL_IDENTITY } from '../data';
import SocialIcons from './SocialIcons';

export default function Contact() {
  return (
    <section
      id="contact"
      className="py-24 sm:py-32 px-5 sm:px-8 border-t border-[#30271B] bg-[#12110E]"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* LEFT COLUMN: Editorial Contact Invitation & Email CTA */}
        <div className="lg:col-span-6 space-y-6">
          <div className="flex items-center gap-3 text-xs tracking-[0.22em] uppercase">
            <span className="font-medium text-[#D4AF70] tabular-nums">
              {CONTACT_SECTION.number}
            </span>
            <span className="w-6 h-px bg-[#B58A45]/60" aria-hidden="true" />
            <span className="font-medium text-[#B58A45]">{CONTACT_SECTION.label}</span>
          </div>

          <h2 className="font-display font-normal text-4xl sm:text-5xl lg:text-[3.5rem] text-[#F3EBDD] leading-[1.08] tracking-[-0.015em]">
            Let&apos;s <span className="italic text-[#D4AF70]">Connect.</span>
          </h2>

          <p className="text-[15px] sm:text-[17px] text-[#A9A195] leading-[1.8] max-w-md">
            {CONTACT_SECTION.supporting}
          </p>

          <div className="pt-2">
            <a
              href={`mailto:${PERSONAL_IDENTITY.contactEmail}`}
              className="min-h-[48px] px-7 py-3 bg-[#D4AF70] hover:bg-[#E8D4AA] text-[#080807] text-xs font-semibold tracking-[0.14em] uppercase rounded-[2px] inline-flex items-center justify-center gap-2.5 transition-colors duration-200 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8D4AA]"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Send an Email</span>
            </a>
          </div>
        </div>

        {/* RIGHT COLUMN: Direct Email & Social Channels */}
        <div className="lg:col-span-6">
          <div className="bg-[#191713] border border-[#30271B] rounded-[2px] p-6 sm:p-9 lg:p-10 space-y-8">
            <div className="space-y-2">
              <span className="block text-[11px] font-medium tracking-[0.22em] text-[#B58A45] uppercase">
                Direct Email
              </span>
              <a
                href={`mailto:${PERSONAL_IDENTITY.contactEmail}`}
                className="font-display text-2xl sm:text-[1.85rem] text-[#E8D4AA] hover:text-[#D4AF70] transition-colors inline-block break-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF70] rounded-[2px]"
              >
                {PERSONAL_IDENTITY.contactEmail}
              </a>
            </div>

            <div className="border-t border-[#30271B] pt-7 space-y-4">
              <span className="block text-[11px] font-medium tracking-[0.22em] text-[#B58A45] uppercase">
                Connect &amp; Direct Line
              </span>
              <SocialIcons showPhoneNumber />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
