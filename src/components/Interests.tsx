import { motion } from 'motion/react';
import { INTERESTS_SECTION } from '../data';

export default function Interests() {
  return (
    <section
      id="interests"
      className="py-24 sm:py-32 px-5 sm:px-8 border-t border-[#30271B] bg-[#12110E]"
    >
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl space-y-4 mb-14 sm:mb-16">
          <div className="flex items-center gap-3 text-xs tracking-[0.22em] uppercase">
            <span className="font-medium text-[#D4AF70] tabular-nums">
              {INTERESTS_SECTION.number}
            </span>
            <span className="w-6 h-px bg-[#B58A45]/60" aria-hidden="true" />
            <span className="font-medium text-[#B58A45]">{INTERESTS_SECTION.label}</span>
          </div>

          <h2 className="font-display font-normal text-4xl sm:text-5xl lg:text-[3.5rem] text-[#F3EBDD] leading-[1.08] tracking-[-0.015em]">
            An Open Mind. <span className="italic text-[#D4AF70]">Endless Possibilities.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {INTERESTS_SECTION.items.map((item, idx) => (
            <motion.article
              key={item.index}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
              className="bg-[#191713] hover:bg-[#1E1B16] border border-[#30271B] hover:border-[#B58A45]/80 rounded-[2px] p-7 sm:p-8 flex flex-col justify-between gap-6 transition-colors duration-300"
            >
              <div className="flex items-center justify-between">
                <span className="font-display italic text-xl text-[#D4AF70] tabular-nums">
                  {item.index}
                </span>
                <span className="w-8 h-px bg-[#B58A45]/50" aria-hidden="true" />
              </div>

              <div className="space-y-3">
                <h3 className="font-sans font-medium text-xs sm:text-[13px] tracking-[0.16em] text-[#F3EBDD] uppercase">
                  {item.title}
                </h3>
                <div className="w-full h-px bg-[#30271B]" aria-hidden="true" />
                <p className="text-sm sm:text-[15px] text-[#A9A195] leading-[1.72] pt-1">
                  {item.description}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
