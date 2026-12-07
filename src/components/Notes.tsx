import { motion } from 'motion/react';
import { Feather } from 'lucide-react';
import { NOTES_SECTION } from '../data';

export default function Notes() {
  return (
    <section
      id="notes"
      className="py-24 sm:py-28 px-5 sm:px-8 border-t border-[#30271B] bg-[#0D0C0A]"
    >
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-6xl mx-auto"
      >
        <div className="max-w-2xl space-y-4 mb-12 sm:mb-14">
          <div className="flex items-center gap-3 text-xs tracking-[0.22em] uppercase">
            <span className="font-medium text-[#D4AF70] tabular-nums">{NOTES_SECTION.number}</span>
            <span className="w-6 h-px bg-[#B58A45]/60" aria-hidden="true" />
            <span className="font-medium text-[#B58A45]">{NOTES_SECTION.label}</span>
          </div>

          <h2 className="font-display font-normal text-4xl sm:text-5xl text-[#F3EBDD] leading-[1.08] tracking-[-0.015em]">
            Things Worth <span className="italic text-[#D4AF70]">Thinking About.</span>
          </h2>
        </div>

        {NOTES_SECTION.notes.length === 0 ? (
          <div className="bg-[#12110E] border border-[#30271B] rounded-[2px] p-8 sm:p-12 flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <div className="w-12 h-12 rounded-[2px] bg-[#191713] border border-[#30271B] flex items-center justify-center text-[#D4AF70] shrink-0">
              <Feather className="w-5 h-5" />
            </div>
            <div className="space-y-2">
              <h3 className="font-display font-medium text-2xl text-[#F3EBDD]">
                {NOTES_SECTION.emptyTitle}
              </h3>
              <p className="text-sm sm:text-[15px] text-[#A9A195] leading-[1.75] max-w-2xl">
                {NOTES_SECTION.emptyMessage}
              </p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {NOTES_SECTION.notes.map((note) => (
              <article
                key={note.id}
                className="bg-[#12110E] border border-[#30271B] rounded-[2px] p-7 space-y-2.5"
              >
                <span className="text-xs tracking-[0.16em] uppercase text-[#B58A45]">
                  {note.date}
                </span>
                <h3 className="font-display font-medium text-2xl text-[#F3EBDD]">{note.title}</h3>
                <p className="text-sm sm:text-[15px] text-[#A9A195] leading-[1.75]">
                  {note.summary}
                </p>
              </article>
            ))}
          </div>
        )}
      </motion.div>
    </section>
  );
}
