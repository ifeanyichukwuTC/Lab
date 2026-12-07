import { motion } from 'motion/react';
import { JOURNEY_SECTION } from '../data';

export default function Journey() {
  return (
    <section
      id="journey"
      className="py-24 sm:py-32 px-5 sm:px-8 border-t border-[#30271B] bg-[#080807]"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* LEFT COLUMN: Editorial Title & Narrative Lead */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 space-y-5 lg:sticky lg:top-28"
        >
          <div className="flex items-center gap-3 text-xs tracking-[0.22em] uppercase">
            <span className="font-medium text-[#D4AF70] tabular-nums">{JOURNEY_SECTION.number}</span>
            <span className="w-6 h-px bg-[#B58A45]/60" aria-hidden="true" />
            <span className="font-medium text-[#B58A45]">{JOURNEY_SECTION.label}</span>
          </div>

          <h2 className="font-display font-normal text-4xl sm:text-5xl lg:text-[3.35rem] text-[#F3EBDD] leading-[1.08] tracking-[-0.015em]">
            Every Chapter Shapes Who We{' '}
            <span className="italic text-[#D4AF70]">Become.</span>
          </h2>

          <div className="w-12 h-px bg-[#30271B]" aria-hidden="true" />

          <p className="text-[15px] sm:text-base text-[#C0B7A8] leading-[1.78] max-w-md pt-1">
            {JOURNEY_SECTION.lead}
          </p>
        </motion.div>

        {/* RIGHT COLUMN: Editorial Article Chapters with Subtle Vertical Gold Line */}
        <div className="lg:col-span-7 relative pl-7 sm:pl-10">
          {/* Subtle vertical gold storytelling line */}
          <div
            className="absolute left-0 top-2 bottom-2 w-px bg-gradient-to-b from-[#D4AF70] via-[#B58A45]/45 to-transparent"
            aria-hidden="true"
          />

          <div className="space-y-12 sm:space-y-14">
            {JOURNEY_SECTION.chapters.map((chapter, idx) => (
              <motion.article
                key={chapter.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="relative space-y-3"
              >
                <span className="text-[11px] font-medium tracking-[0.22em] text-[#D4AF70] uppercase tabular-nums block">
                  Chapter 0{idx + 1}
                </span>

                <h3 className="font-display font-medium text-2xl sm:text-[1.75rem] text-[#F3EBDD] leading-snug">
                  {chapter.title}
                </h3>

                <p className="text-[15px] sm:text-[16px] text-[#A9A195] leading-[1.82] max-w-xl">
                  {chapter.body}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
