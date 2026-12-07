import { motion } from 'motion/react';
import { ABOUT_SECTION } from '../data';

export default function About() {
  return (
    <section
      id="about"
      className="py-24 sm:py-32 px-5 sm:px-8 border-t border-[#30271B] bg-[#0D0C0A]"
    >
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start"
      >
        {/* LEFT COLUMN: Section Number, Label, Heading & Editorial Intro */}
        <div className="lg:col-span-5 space-y-5">
          <div className="flex items-center gap-3 text-xs tracking-[0.22em] uppercase">
            <span className="font-medium text-[#D4AF70] tabular-nums">{ABOUT_SECTION.number}</span>
            <span className="w-6 h-px bg-[#B58A45]/60" aria-hidden="true" />
            <span className="font-medium text-[#B58A45]">{ABOUT_SECTION.label}</span>
          </div>

          <h2 className="font-display font-normal text-4xl sm:text-5xl lg:text-[3.5rem] text-[#F3EBDD] leading-[1.08] tracking-[-0.015em]">
            Beyond the <span className="italic text-[#D4AF70]">Name.</span>
          </h2>

          <div className="w-12 h-px bg-[#30271B]" aria-hidden="true" />

          <p className="text-[15px] sm:text-base text-[#C0B7A8] leading-[1.75] max-w-md pt-1">
            {ABOUT_SECTION.intro}
          </p>
        </div>

        {/* RIGHT COLUMN: Luxury Editorial Biography */}
        <div className="lg:col-span-7 space-y-6">
          <div className="space-y-6 text-base sm:text-[17px] text-[#A9A195] leading-[1.85] max-w-2xl">
            {ABOUT_SECTION.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className={index === 0 ? 'text-[#F3EBDD] text-[17px] sm:text-[19px] leading-[1.78]' : ''}
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
