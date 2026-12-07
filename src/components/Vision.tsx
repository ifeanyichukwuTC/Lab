import { motion } from 'motion/react';
import { PERSONAL_IDENTITY, VISION_SECTION } from '../data';

export default function Vision() {
  return (
    <section
      id="vision"
      className="relative py-28 sm:py-40 px-5 sm:px-8 border-t border-[#30271B] bg-[#080807] overflow-hidden"
    >
      {/* Background Portrait Layer */}
      <div className="absolute inset-0 pointer-events-none select-none" aria-hidden="true">
        <img
          src={PERSONAL_IDENTITY.visionPortraitPath}
          alt=""
          className="w-full h-full object-cover object-[center_18%] opacity-70 sm:opacity-75"
        />
        {/* Balanced obsidian vignette keeping the portrait clearly visible while preserving text legibility */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 45%, rgba(8, 8, 7, 0.44) 0%, rgba(8, 8, 7, 0.72) 68%, rgba(8, 8, 7, 0.92) 100%)',
          }}
        />
        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#080807]/90 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#080807]/95 to-transparent" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 max-w-4xl mx-auto text-center space-y-8 sm:space-y-10 drop-shadow-[0_2px_18px_rgba(0,0,0,0.85)]"
      >
        <div className="inline-flex items-center justify-center gap-3 text-xs tracking-[0.24em] uppercase">
          <span className="font-medium text-[#D4AF70] tabular-nums">{VISION_SECTION.number}</span>
          <span className="w-6 h-px bg-[#B58A45]/75" aria-hidden="true" />
          <span className="font-medium text-[#E8D4AA]">{VISION_SECTION.label}</span>
        </div>

        <h2 className="font-display font-normal text-5xl sm:text-6xl lg:text-[5rem] text-[#F3EBDD] leading-[1.02] tracking-[-0.02em]">
          {VISION_SECTION.headingPrefix}{' '}
          <span className="italic text-[#D4AF70]">{VISION_SECTION.headingEmphasis}</span>
        </h2>

        <div className="w-16 h-px bg-[#D4AF70]/75 mx-auto" aria-hidden="true" />

        <p className="font-display font-normal text-xl sm:text-2xl lg:text-[1.75rem] text-[#F3EBDD]/95 leading-[1.6] max-w-3xl mx-auto">
          I believe the future belongs to those who remain{' '}
          <span className="text-[#E8D4AA] italic">curious, disciplined, and open to growth.</span>{' '}
          My journey continues to unfold, and I intend to meet every chapter with{' '}
          <span className="text-[#F3EBDD]">purpose, courage, faith, and an open mind.</span>
        </p>
      </motion.div>
    </section>
  );
}
