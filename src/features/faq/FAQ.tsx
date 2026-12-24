import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { siteContent } from '../../content/site';

const Caret = ({ open }: { open: boolean }) => (
  <svg
    viewBox="0 0 10 8"
    className={`h-[8px] w-[10px] shrink-0 text-brand-dark transition-transform duration-300 ${
      open ? 'rotate-0' : '-rotate-90'
    }`}
    aria-hidden="true"
  >
    <path d="M0 0 H10 L5 8 Z" fill="currentColor" />
  </svg>
);

export const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="bg-brand-cream pb-[72px] pt-[72px] lg:pb-[87px] lg:pt-[86px]">
      <div className="mx-auto grid w-[calc(100%-48px)] max-w-[1056px] items-start gap-10 lg:grid-cols-[1fr_492px] lg:gap-[117px]">
        {/* Coluna esquerda */}
        <div>
          <p className="text-[12px] font-semibold uppercase leading-[17px] tracking-[0.28em] text-brand">
            Antes de vir
          </p>
          <h2 className="mt-[12px] font-serif text-[40px] font-bold leading-[1.04] tracking-[-0.01em] text-brand-dark sm:text-[56px]">
            Dúvidas
            <br />
            <span className="font-medium italic text-[1.035em] text-brand">frequentes</span>
          </h2>
        </div>

        {/* Acordeão */}
        <div>
          {siteContent.faq.map((item, index) => {
            const isOpen = openIndex === index;
            return (
              <div key={item.question} className="border-b border-brand/35">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  aria-expanded={isOpen}
                  className={`flex w-full items-center gap-[10px] text-left font-sans text-[16px] font-semibold leading-[1.4] text-brand-dark ${
                    isOpen ? 'pb-[9px] pt-[20px]' : 'py-[20px]'
                  }`}
                >
                  <Caret open={isOpen} />
                  <span>{item.question}</span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="answer"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <p className="pb-[20px] text-[16px] leading-[1.65] text-brand-dark">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
