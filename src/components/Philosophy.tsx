import { motion } from 'motion/react';
import { PHILOSOPHY_SECTION } from '../data';

export default function Philosophy() {
  return (
    <section
      id="philosophy"
      className="py-24 sm:py-32 px-5 sm:px-8 border-t border-[#30271B] bg-[#080807]"
    >
      <div className="max-w-6xl mx-auto">
        <div className="max-w-2xl space-y-4 mb-14 sm:mb-20">
          <div className="flex items-center gap-3 text-xs tracking-[0.22em] uppercase">
            <span className="font-medium text-[#D4AF70] tabular-nums">
              {PHILOSOPHY_SECTION.number}
            </span>
            <span className="w-6 h-px bg-[#B58A45]/60" aria-hidden="true" />
            <span className="font-medium text-[#B58A45]">{PHILOSOPHY_SECTION.label}</span>
          </div>

          <h2 className="font-display font-normal text-4xl sm:text-5xl lg:text-[3.5rem] text-[#F3EBDD] leading-[1.08] tracking-[-0.015em]">
            Principles I <span className="italic text-[#D4AF70]">Live By.</span>
          </h2>
        </div>

        {/* Large Editorial Statement List */}
        <div className="border-t border-[#30271B] divide-y divide-[#30271B]">
          {PHILOSOPHY_SECTION.principles.map((principle, idx) => {
            const isGoldAccent = idx % 2 === 0;
            return (
              <motion.article
                key={principle.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: idx * 0.04, ease: [0.16, 1, 0.3, 1] }}
                className="py-9 sm:py-12 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-12 items-baseline"
              >
                <div className="lg:col-span-1">
                  <span className="text-xs font-medium tracking-[0.2em] text-[#B58A45] tabular-nums">
                    0{idx + 1}
                  </span>
                </div>

                <div className="lg:col-span-6">
                  <h3
                    className={`font-display font-normal text-2xl sm:text-3xl lg:text-[2.4rem] leading-[1.15] tracking-[0.01em] ${
                      isGoldAccent ? 'text-[#D4AF70]' : 'text-[#F3EBDD]'
                    }`}
                  >
                    {principle.title}
                  </h3>
                </div>

                <div className="lg:col-span-5">
                  <p className="text-[15px] sm:text-base text-[#A9A195] leading-[1.78] max-w-md">
                    {principle.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
